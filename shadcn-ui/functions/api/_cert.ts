// Shared helpers for stateless, HMAC-signed completion certificates.
export const COURSES: Record<string, string> = {
  F: 'AI Foundations — Responsible AI Literacy',
  D: 'AI Deep Dive',
  B: 'AI Builder',
};

const enc = new TextEncoder();

export function b64u(bytes: Uint8Array): string {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function fromB64u(str: string): Uint8Array {
  const p = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(p);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return b64u(new Uint8Array(sig)).slice(0, 27);
}

export async function sign(secret: string, p: { n: string; c: string; d: string; u?: string }): Promise<string> {
  const body = b64u(enc.encode(JSON.stringify(p)));
  return `${body}.${await hmac(secret, body)}`;
}

export async function verify(secret: string, token: string): Promise<{ n: string; c: string; d: string; u?: string } | null> {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig || body.length > 600) return null;
  const expected = await hmac(secret, body);
  if (expected.length !== sig.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  if (diff !== 0) return null;
  try {
    const p = JSON.parse(new TextDecoder().decode(fromB64u(body)));
    return p && p.n && COURSES[p.c] && p.d ? p : null;
  } catch {
    return null;
  }
}

// From this date, certificates are only issued to signed-in learners and carry
// an account marker (u). Older guest certificates stay valid.
export const ACCOUNT_REQUIRED_FROM = '2026-12-21';

export const SUPABASE_URL = 'https://rpumhsyepuieqdgbppmh.supabase.co';
// Public anon key (same one the browser uses); access is limited by RLS.
export const SUPABASE_ANON =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4';

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
