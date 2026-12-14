import { sbGet, shell, esc, fmt } from './_lib';

export const onRequestGet = async (): Promise<Response> => {
  const rows = await sbGet('articles?select=slug,title,excerpt,published_at,category&status=eq.published&order=published_at.desc&limit=100');
  const list = rows.length
    ? rows.map((a) => `<article style="margin:0 0 26px"><h2 style="margin:0"><a href="/insights/${esc(a.slug)}/">${esc(a.title)}</a></h2><p class="meta">${esc(a.category || 'AI')} &middot; ${fmt(a.published_at)}</p><p>${esc(a.excerpt || '')}</p></article>`).join('')
    : '<p>New articles are coming soon.</p>';
  return shell('Insights on AI in business | USD Vision AI', 'Practical, sourced articles on where AI works, where it fails, and what to expect next, from the USD Vision AI Team.', 'https://usdvisionai.com/insights/', `<h1>Insights</h1><p>Practical, sourced writing on where AI works, where it fails, and what to expect next.</p>${list}`);
};
