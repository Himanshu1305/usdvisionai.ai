import { ACCOUNT_REQUIRED_FROM, COURSES, json, verify } from './_cert';

// GET ?t=<token> -> { valid, name, course, issued, id }
export const onRequestGet = async (context: any): Promise<Response> => {
  const secret = context.env?.CERT_SIGNING_SECRET;
  if (!secret) return json({ valid: false, error: 'Verification is not enabled yet.' }, 503);
  const t = new URL(context.request.url).searchParams.get('t') || '';
  const p = await verify(secret, t);
  if (!p) return json({ valid: false });
  // Since ACCOUNT_REQUIRED_FROM, valid certificates always carry an account marker.
  if (p.d >= ACCOUNT_REQUIRED_FROM && !p.u) return json({ valid: false });
  return json({ valid: true, name: p.n, course: COURSES[p.c], issued: p.d, id: 'USDV-' + p.c + '-' + t.split('.')[1].slice(0, 8).toUpperCase() });
};
