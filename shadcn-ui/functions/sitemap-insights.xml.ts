import { sbGet, esc } from './insights/_lib';

export const onRequestGet = async (ctx: any): Promise<Response> => {
  const rows = await sbGet(`articles?select=slug,updated_at&status=eq.published&published_at=lte.${encodeURIComponent(new Date().toISOString())}&order=published_at.desc&limit=500`);
  const u = [].concat(rows.map((a: any) => `<url><loc>https://usdvisionai.com/blog/${esc(a.slug)}</loc><lastmod>${String(a.updated_at).slice(0, 10)}</lastmod></url>`));
  // Content shipped with the site joins the sitemap on its scheduled publish date.
  try {
    const r = await ctx.env.ASSETS.fetch(new URL('/assets/insights/scheduled.json', ctx.request.url));
    const all = r.ok ? await r.json() : [];
    const have = new Set(rows.map((a: any) => a.slug));
    for (const a of Array.isArray(all) ? all : []) {
      if (new Date(a.published_at).getTime() > Date.now()) continue;
      const loc = a.path ? `https://usdvisionai.com${a.path}` : a.slug && !have.has(a.slug) ? `https://usdvisionai.com/blog/${a.slug}` : '';
      if (loc) u.push(`<url><loc>${esc(loc)}</loc><lastmod>${String(a.published_at).slice(0, 10)}</lastmod></url>`);
    }
  } catch { /* the database list still goes out */ }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u.join('')}</urlset>`, { headers: { 'content-type': 'application/xml', 'cache-control': 'public, max-age=300' } });
};
