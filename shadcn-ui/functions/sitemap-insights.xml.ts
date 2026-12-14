import { sbGet, esc } from './insights/_lib';

export const onRequestGet = async (): Promise<Response> => {
  const rows = await sbGet('articles?select=slug,updated_at&status=eq.published&order=published_at.desc&limit=500');
  const u = ['<url><loc>https://usdvisionai.com/insights/</loc></url>'].concat(rows.map((a) => `<url><loc>https://usdvisionai.com/insights/${esc(a.slug)}/</loc><lastmod>${String(a.updated_at).slice(0, 10)}</lastmod></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u.join('')}</urlset>`, { headers: { 'content-type': 'application/xml', 'cache-control': 'public, max-age=300' } });
};
