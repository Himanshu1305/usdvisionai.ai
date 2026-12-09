import { COURSES, json, sign } from './_cert';

// POST { name, course } -> { token, id, issued }
export const onRequestPost = async (context: any): Promise<Response> => {
  const secret = context.env?.CERT_SIGNING_SECRET;
  if (!secret) return json({ error: 'Certificates are not enabled yet.' }, 503);
  let b: any;
  try { b = await context.request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }
  const name = String(b?.name || '').replace(/\s+/g, ' ').trim();
  const course = String(b?.course || '');
  if (name.length < 2 || name.length > 80 || /[<>{}\\]/.test(name)) return json({ error: 'Please enter your full name (2–80 characters).' }, 400);
  if (!COURSES[course]) return json({ error: 'Unknown course.' }, 400);
  const d = new Date().toISOString().slice(0, 10);
  const token = await sign(secret, { n: name, c: course, d });
  return json({ token, id: 'USDV-' + course + '-' + token.split('.')[1].slice(0, 8).toUpperCase(), issued: d, course: COURSES[course], name });
};
