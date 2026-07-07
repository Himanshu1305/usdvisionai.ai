// Cloudflare Pages Function — POST /api/headline
// Generates AI-powered headline options for a given topic using Claude.

// TODO: replace with Cloudflare KV-based rate limiting for persistence across isolates
// https://developers.cloudflare.com/kv/examples/rate-limiting/
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const MAX = 10;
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

  const { topic, industry, count = 5 } = body ?? {};

  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    return jsonResponse({ error: 'topic is required.' }, 400);
  }
  if (typeof count !== 'number' || count < 1 || count > 20) {
    return jsonResponse({ error: 'count must be a number between 1 and 20.' }, 400);
  }

  const apiKey = context.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  const industryCtx = industry ? ` targeting the ${industry} industry` : '';
  const prompt = `Generate ${count} compelling, specific, conversion-focused headlines for the following topic${industryCtx}:

Topic: ${topic.trim()}

Requirements:
- Each headline must be distinct in angle and style
- Mix formats: questions, how-tos, numbered lists, bold statements
- Avoid vague filler words; be specific about benefits or results
- Keep each headline under 12 words
- Output ONLY a JSON array of strings, no commentary

Example format: ["Headline 1", "Headline 2"]`;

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
        max_tokens: 512,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error('Anthropic API error:', aiRes.status, errText);
      return jsonResponse({ error: 'AI service unavailable. Please try again.' }, 502);
    }

    const aiData = await aiRes.json() as any;
    const rawText: string = aiData.content?.[0]?.text ?? '[]';

    let headlines: string[];
    try {
      // Strip any markdown code fences if the model wrapped the JSON
      const cleaned = rawText.replace(/```(?:json)?/g, '').trim();
      headlines = JSON.parse(cleaned);
      if (!Array.isArray(headlines)) throw new Error('not an array');
    } catch {
      // Fallback: split by newline if JSON parse fails
      headlines = rawText
        .split('\n')
        .map((l: string) => l.replace(/^[\d.\-*\s"]+|[",]+$/g, '').trim())
        .filter(Boolean)
        .slice(0, count);
    }

    return jsonResponse({ headlines });
  } catch (err: any) {
    console.error('headline error:', err);
    return jsonResponse({ error: 'Failed to generate headlines. Please try again.' }, 500);
  }
};
