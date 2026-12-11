// TODO: re-wire Contact.tsx form to this endpoint once RESEND_API_KEY is set in
// Cloudflare Pages → Settings → Environment variables. Until then the form uses
// a mailto: fallback. See Contact.tsx handleSubmit for the switchover comment.
import { Resend } from 'resend';

// TODO: switch from to noreply@usdvisionai.com once domain is verified in Resend
const FROM_ADDRESS = 'USD Vision AI <noreply@usdvisionai.com>';
const TO_ADDRESS = 'contact@usdvisionai.com';

// TODO: replace with Cloudflare KV-based rate limiting for persistence across isolates
// https://developers.cloudflare.com/kv/examples/rate-limiting/
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const MAX = 3;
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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

  const { name, email, company, message, _honeypot } = body ?? {};

  // Honeypot — bots fill hidden fields, humans don't
  if (_honeypot) {
    return jsonResponse({ ok: true });
  }

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return jsonResponse({ error: 'Name is required.' }, 400);
  }
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: 'A valid email address is required.' }, 400);
  }
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return jsonResponse({ error: 'Message is required.' }, 400);
  }

  const apiKey = context.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: TO_ADDRESS,
      subject: `New enquiry from ${name.trim()} — USD Vision AI`,
      replyTo: email.trim(),
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
        <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
        ${company ? `<p><strong>Company:</strong> ${escapeHtml(company.trim())}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(message.trim())}</p>
      `,
    });

    return jsonResponse({ ok: true });
  } catch (err: any) {
    console.error('Resend error:', err);
    return jsonResponse({ error: 'Failed to send message. Please try again.' }, 500);
  }
};
