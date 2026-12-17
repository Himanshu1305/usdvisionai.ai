// POST { name, role?, course, message, email?, consent, _honeypot } -> emails the owner for moderation.
// Nothing is published automatically: approved entries are added by hand to public/academy/testimonials.json.
const FROM_ADDRESS = 'USD Vision AI Academy <noreply@usdvisionai.com>';
const TO_ADDRESS = 'usdvisionaiacademy@gmail.com';
const COURSES = ['AI Essentials', 'AI Foundations', 'AI Deep Dive', 'AI Builder', 'AI Judgment labs', 'Other', 'Expert reviewer application'];

const hits = new Map<string, { n: number; reset: number }>();
function allowed(ip: string): boolean {
  const now = Date.now(); const e = hits.get(ip);
  if (!e || now > e.reset) { hits.set(ip, { n: 1, reset: now + 600_000 }); return true; }
  if (e.n >= 3) return false; e.n++; return true;
}
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json' } });
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const onRequestPost = async (context: any): Promise<Response> => {
  const ip = context.request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (!allowed(ip)) return json({ error: 'Too many submissions. Please try again later.' }, 429);
  let b: any;
  try { b = await context.request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }
  if (b?._honeypot) return json({ ok: true });
  const name = String(b?.name || '').replace(/\s+/g, ' ').trim();
  const role = String(b?.role || '').replace(/\s+/g, ' ').trim();
  const course = String(b?.course || '');
  const message = String(b?.message || '').trim();
  const email = String(b?.email || '').trim();
  const isExpert = course === 'Expert reviewer application';
  if (isExpert && !email) return json({ error: 'Please add an email so we can reach you.' }, 400);
  if (name.length < 2 || name.length > 60) return json({ error: 'Please enter your name (2–60 characters).' }, 400);
  if (role.length > 80) return json({ error: 'Role is too long.' }, 400);
  if (!COURSES.includes(course)) return json({ error: 'Please choose what you are reviewing.' }, 400);
  if (message.length < 20 || message.length > 700) return json({ error: 'Please write 20–700 characters.' }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'That email address looks invalid.' }, 400);
  const consent = b?.consent === true;
  const key = context.env?.RESEND_API_KEY;
  if (!key) return json({ error: 'Feedback is not enabled yet.', fallback: true }, 503);
  const html = `<h2>${isExpert ? 'New expert reviewer application' : 'New Academy feedback (needs moderation)'}</h2>
<p><b>Name:</b> ${esc(name)}</p><p><b>Role:</b> ${esc(role) || '-'}</p><p><b>About:</b> ${esc(course)}</p>
<p><b>Email (private):</b> ${esc(email) || '-'}</p>
<p><b>Consent to publish with name and role:</b> ${consent ? 'YES' : 'NO - do not publish'}</p>
<p style="white-space:pre-wrap">${esc(message)}</p>
<hr><p>To publish: add it to shadcn-ui/public/academy/testimonials.json. Nothing is shown on the site until you do.</p>`;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM_ADDRESS, to: TO_ADDRESS, subject: `Academy feedback from ${name}`, html, reply_to: email || undefined }),
    });
    if (!r.ok) {
      let detail = '';
      try { detail = String(((await r.json()) as any)?.message || '').slice(0, 200); } catch {}
      console.error('Resend error', r.status, detail);
      return json({ error: 'Could not send right now.', fallback: true, code: r.status, detail }, 503);
    }
    return json({ ok: true });
  } catch (e: any) { return json({ error: 'Could not send right now.', fallback: true, detail: String(e?.message || '').slice(0, 200) }, 503); }
};
