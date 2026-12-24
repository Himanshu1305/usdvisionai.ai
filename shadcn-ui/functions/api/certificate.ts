import { COURSES, SUPABASE_ANON, SUPABASE_URL, json, sign, verifyAny } from './_cert';

// POST { name, course } with "Authorization: Bearer <Supabase access token>"
// -> { token, id, issued, course, name, recorded }
// Certificates are issued only to signed-in learners with a confirmed email,
// and each one is recorded against the learner's account.
export const onRequestPost = async (context: any): Promise<Response> => {
  const env = context.env || {};
  const secret = env.CERT_SIGNING_SECRET;
  if (!secret) return json({ error: 'Certificates are not enabled yet.' }, 503);
  const supa = env.SUPABASE_URL_OVERRIDE || SUPABASE_URL; // override is for local tests only

  const auth = context.request.headers.get('Authorization') || '';
  if (!/^Bearer\s+[A-Za-z0-9._-]{20,}$/.test(auth)) {
    return json({ error: 'Please log in to get your certificate.', login: true }, 401);
  }
  let user: any = null;
  try {
    const r = await fetch(`${supa}/auth/v1/user`, { headers: { apikey: SUPABASE_ANON, Authorization: auth } });
    if (r.ok) user = await r.json();
  } catch { /* handled below */ }
  if (!user?.id) return json({ error: 'Your session has expired. Please log in again.', login: true }, 401);
  if (user.email && !user.email_confirmed_at && !user.confirmed_at) {
    return json({ error: 'Please confirm your email address first, then try again.' }, 403);
  }

  let b: any;
  try { b = await context.request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }
  const name = String(b?.name || '').replace(/\s+/g, ' ').trim();
  const course = String(b?.course || '');
  if (name.length < 2 || name.length > 80 || /[<>{}\\]/.test(name)) return json({ error: 'Please enter your full name (2–80 characters).' }, 400);
  if (!COURSES[course]) return json({ error: 'Unknown course.' }, 400);

  // 2027 editions: a passed final assessment, scored on the server, is required for every course.
  const FINAL_PAGE: Record<string, string> = {
    F: '/academy/courses/ai-foundations/final/', D: '/academy/courses/ai-deep-dive/final/', B: '/academy/courses/ai-builder/final/',
  };
  if (FINAL_PAGE[course]) {
    const pass = await verifyAny(secret, String(b?.pass || ''));
    const marker = String(user.id).replace(/-/g, '').slice(0, 12);
    if (!pass || pass.k !== 'P' || pass.c !== course || pass.u !== marker) {
      return json({ error: `Pass the ${COURSES[course].split(' —')[0]} final assessment first.`, final: FINAL_PAGE[course] }, 403);
    }
  }

  const d = new Date().toISOString().slice(0, 10);
  const token = await sign(secret, { n: name, c: course, d, u: String(user.id).replace(/-/g, '').slice(0, 12) });
  const id = 'USDV-' + course + '-' + token.split('.')[1].slice(0, 8).toUpperCase();

  // Save to the learner's account (same RPC the page used before), as that learner.
  let recorded = false;
  try {
    const r = await fetch(`${supa}/rest/v1/rpc/record_certificate`, {
      method: 'POST',
      headers: { apikey: SUPABASE_ANON, Authorization: auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_course: course, p_token: token, p_name: name, p_id: id }),
    });
    recorded = r.ok;
  } catch { /* the certificate is still valid; it just isn't listed in My certificates */ }

  return json({ token, id, issued: d, course: COURSES[course], name, recorded });
};
