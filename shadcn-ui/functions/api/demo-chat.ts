// Cloudflare Pages Function — POST /api/demo-chat
// Powers the live AI demo chat on /demo.

const SYSTEM_PROMPT = `You are the AI assistant of USD Vision AI, an AI automation agency in Hyderabad serving clients globally. Answer questions about how AI automation could help the visitor's business. Be specific, practical, and concise (under 150 words). If asked about pricing, say every project is scoped individually and invite them to the contact page. Never make up client names or fake case studies.`;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const MAX = 15;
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
    return jsonResponse({ error: 'Too many requests. Please wait a moment.' }, 429);
  }

  let body: any;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ error: 'Invalid request body.' }, 400);
  }

  const { messages } = body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return jsonResponse({ error: 'messages array is required.' }, 400);
  }

  // Cap at 12 messages to prevent abuse
  if (messages.length > 12) {
    return jsonResponse({ error: 'Conversation limit reached. Start a new chat.' }, 400);
  }

  // Validate message shape
  for (const msg of messages) {
    if (!msg || typeof msg.role !== 'string' || typeof msg.content !== 'string') {
      return jsonResponse({ error: 'Each message must have role and content strings.' }, 400);
    }
    if (!['user', 'assistant'].includes(msg.role)) {
      return jsonResponse({ error: 'Message role must be "user" or "assistant".' }, 400);
    }
  }

  const apiKey = context.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  try {
    const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: messages.map((m: any) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      console.error('Anthropic API error:', aiRes.status, errText);
      return jsonResponse({ error: 'AI service unavailable. Please try again.' }, 502);
    }

    const aiData = await aiRes.json() as any;
    const reply: string = aiData.content?.[0]?.text ?? '';

    return jsonResponse({ reply });
  } catch (err: any) {
    console.error('demo-chat error:', err);
    return jsonResponse({ error: 'Failed to get AI response. Please try again.' }, 500);
  }
};
