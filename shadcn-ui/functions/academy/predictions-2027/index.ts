// The predictions page ships with a noindex tag. From launch (31 Dec 2026, 09:00 IST) the tag is removed,
// so search engines can index the page without another deploy.
const LAUNCH = Date.parse('2026-12-31T03:30:00Z');
export const onRequest = async (ctx: any): Promise<Response> => {
  const res = await ctx.next();
  if (Date.now() < LAUNCH || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  return new HTMLRewriter().on('meta[name="robots"]', { element(e: any) { e.remove(); } }).transform(res);
};
