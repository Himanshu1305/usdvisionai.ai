// Cloudflare Pages Function — POST /api/audit
// Audits a business website URL for AI automation opportunities.
// Includes SSRF protection to prevent fetching internal/private resources.

// TODO: replace with Cloudflare KV-based rate limiting for persistence across isolates
// https://developers.cloudflare.com/kv/examples/rate-limiting/
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const MAX = 5;
  const WINDOW_MS = 60_000;
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX) return false;
  entry.count++;
  return true;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/**
 * SSRF protection: returns true if the URL should be blocked.
 * Blocks private/loopback IPs, non-http(s) schemes, and non-standard ports.
 */
function isSsrfUrl(urlStr: string): boolean {
  let url: URL;
  try {
    url = new URL(urlStr);
  } catch {
    return true; // unparseable = block
  }

  // Only allow http and https
  if (!['http:', 'https:'].includes(url.protocol)) return true;

  const host = url.hostname.toLowerCase();

  // Block localhost variants
  if (host === 'localhost' || host === 'ip6-localhost') return true;

  // Block IPv6 loopback / unspecified
  if (host === '::1' || host === '[::1]' || host === '[::]') return true;

  // Block Cloudflare metadata endpoint (169.254.169.254)
  if (host === '169.254.169.254') return true;

  // Block literal private IPv4 ranges
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (
      a === 0 ||                                      // 0.0.0.0/8
      a === 10 ||                                     // 10.0.0.0/8
      a === 127 ||                                    // 127.0.0.0/8 (loopback)
      a === 169 ||                                    // 169.254.0.0/16 (link-local)
      (a === 100 && b >= 64 && b <= 127) ||           // 100.64.0.0/10 (CGNAT)
      (a === 172 && b >= 16 && b <= 31) ||            // 172.16.0.0/12
      (a === 192 && b === 168)                        // 192.168.0.0/16
    ) return true;
  }

  // Only allow standard web ports (empty = default, or explicit 80/443)
  const port = url.port;
  if (port && !['80', '443'].includes(port)) return true;

  return false;
}

/** Strip HTML tags and condense whitespace for plain-text analysis. */
function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const onRequestPost = async (context: any): Promise<Response> => {
  const ip = context.request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (!checkRateLimit(ip)) {
    return jsonResponse({ error: 'Too many requests. Please wait a moment and try again.' }, 429);
  }

  let body: any;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ error: 'Invalid request body.' }, 400);
  }

  const { url: rawUrl, businessName, industry } = body ?? {};

  if (!rawUrl || typeof rawUrl !== 'string' || rawUrl.trim().length === 0) {
    return jsonResponse({ error: 'url is required.' }, 400);
  }

  const urlStr = rawUrl.trim().startsWith('http') ? rawUrl.trim() : `https://${rawUrl.trim()}`;

  if (isSsrfUrl(urlStr)) {
    return jsonResponse({ error: 'The provided URL is not allowed.' }, 400);
  }

  const apiKey = context.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  // Fetch the target website with a 10-second timeout
  let pageText = '';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    const pageRes = await fetch(urlStr, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Cache-Control': 'no-cache',
      },
      redirect: 'follow',
    });
    clearTimeout(timer);

    if (!pageRes.ok) {
      const s = pageRes.status;
      let friendlyError: string;
      if (s === 403 || s === 401 || s === 407 || s === 530) {
        friendlyError = 'This site is blocking automated analysis — try another URL, or contact us for a manual audit.';
      } else if (s === 404) {
        friendlyError = 'That URL returned a "page not found" error. Double-check the address and try again.';
      } else if (s === 429) {
        friendlyError = 'This site is rate-limiting requests — try again in a minute, or contact us for a manual audit.';
      } else if (s >= 500) {
        friendlyError = 'The target website is currently unavailable. Try again later, or contact us for a manual audit.';
      } else {
        friendlyError = "We couldn't reach that URL. Check the address is correct and the site is publicly accessible.";
      }
      return jsonResponse({ error: friendlyError }, 422);
    }

    const contentType = pageRes.headers.get('content-type') ?? '';
    if (!contentType.includes('text/html')) {
      return jsonResponse({ error: 'URL did not return an HTML page.' }, 422);
    }

    const html = await pageRes.text();
    // Limit to first 8 KB of plain text to stay within token budget
    pageText = stripHtml(html).slice(0, 8_000);
  } catch (err: any) {
    if (err.name === 'AbortError') {
      return jsonResponse({ error: 'The target URL took too long to respond.' }, 422);
    }
    console.error('fetch error:', err);
    return jsonResponse({ error: 'Failed to fetch the provided URL.' }, 422);
  }

  const context2 = [
    businessName ? `Business name: ${businessName}` : '',
    industry ? `Industry: ${industry}` : '',
    `Website content (excerpt):\n${pageText}`,
  ].filter(Boolean).join('\n');

  const prompt = `You are an AI automation consultant. Analyse the following business information and identify the top automation opportunities.

${context2}

Return a JSON object with this exact structure:
{
  "summary": "2-3 sentence overview of the business and its biggest automation opportunity",
  "opportunities": [
    {
      "title": "Short opportunity name",
      "description": "What to automate and how",
      "impact": "High | Medium | Low",
      "effort": "High | Medium | Low"
    }
  ]
}

Identify 4-6 specific, actionable opportunities. Prioritise by ROI. Output ONLY valid JSON, no commentary.`;

  try {
    const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error('Anthropic API error:', aiRes.status, errText);
      return jsonResponse({ error: 'AI service unavailable. Please try again.' }, 502);
    }

    const aiData = await aiRes.json() as any;
    const rawText: string = aiData.content?.[0]?.text ?? '{}';

    let result: any;
    try {
      const cleaned = rawText.replace(/```(?:json)?/g, '').trim();
      result = JSON.parse(cleaned);
    } catch {
      return jsonResponse({ error: 'AI returned an unexpected response format.' }, 502);
    }

    return jsonResponse(result);
  } catch (err: any) {
    console.error('audit error:', err);
    return jsonResponse({ error: 'Failed to complete the audit. Please try again.' }, 500);
  }
};
