// Cloudflare Pages Function — POST /api/personalize
// Returns personalized hero copy (headline, subheadline, CTA, benefits)
// based on visitor context signals.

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

  const { industry, role, companySize, painPoints } = body ?? {};

  // At least one context signal required
  if (!industry && !role && !companySize && !painPoints) {
    return jsonResponse({ error: 'At least one context signal is required (industry, role, companySize, or painPoints).' }, 400);
  }

  const apiKey = context.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  const signals = [
    industry ? `Industry: ${industry}` : '',
    role ? `Visitor role/title: ${role}` : '',
    companySize ? `Company size: ${companySize}` : '',
    Array.isArray(painPoints) && painPoints.length
      ? `Pain points: ${painPoints.slice(0, 5).join(', ')}`
      : '',
  ].filter(Boolean).join('\n');

  const prompt = `You are a conversion copywriter for USD Vision AI, an AI automation agency based in Hyderabad, India, serving SMBs globally.

Given the following visitor context, write highly personalised hero section copy:

${signals}

Return a JSON object with this exact structure:
{
  "headline": "Compelling, specific headline (max 10 words)",
  "subheadline": "One sentence expanding on the headline with a concrete benefit (max 20 words)",
  "cta": "Action-oriented CTA button text (max 5 words)",
  "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"]
}

Make the copy feel like it was written specifically for this visitor. Be concrete about outcomes (time saved, costs cut, revenue grown). Output ONLY valid JSON, no commentary.`;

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
    const rawText: string = aiData.content?.[0]?.text ?? '{}';

    let result: any;
    try {
      const cleaned = rawText.replace(/```(?:json)?/g, '').trim();
      result = JSON.parse(cleaned);
    } catch {
      return jsonResponse({ error: 'AI returned an unexpected response format.' }, 502);
    }

    // Basic shape validation
    if (!result.headline || !result.subheadline || !result.cta || !Array.isArray(result.benefits)) {
      return jsonResponse({ error: 'AI returned incomplete personalisation data.' }, 502);
    }

    return jsonResponse(result);
  } catch (err: any) {
    console.error('personalize error:', err);
    return jsonResponse({ error: 'Failed to personalise content. Please try again.' }, 500);
  }
};
