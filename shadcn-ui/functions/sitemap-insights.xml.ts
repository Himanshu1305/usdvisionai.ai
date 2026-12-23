import { sbGet, esc } from './insights/_lib';

export const onRequestGet = async (): Promise<Response> => {
  const rows = await sbGet(`articles?select=slug,updated_at&status=eq.published&published_at=lte.${encodeURIComponent(new Date().toISOString())}&order=published_at.desc&limit=500`);
  const u = [].concat(rows.map((a: any) => `<url><loc>https://usdvisionai.com/blog/${esc(a.slug)}</loc><lastmod>${String(a.updated_at).slice(0, 10)}</lastmod></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u.join('')}</urlset>`, { headers: { 'content-type': 'application/xml', 'cache-control': 'public, max-age=300' } });
};
