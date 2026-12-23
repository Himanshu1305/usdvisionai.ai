import { sbGet, shell, esc, md, fmt } from '../insights/_lib';

export const onRequestGet = async (ctx: any): Promise<Response> => {
  const slug = String(ctx.params.slug || '');
  if (!/^[a-z0-9-]{3,100}$/.test(slug)) return ctx.next();
  const nowIso = new Date().toISOString();
  const rows = await sbGet(`articles?select=*&status=eq.published&published_at=lte.${encodeURIComponent(nowIso)}&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  let a = rows[0];
  // Not in the database yet: use the static copy shipped with the site, if there is one.
  if (!a) {
    try {
      const r = await ctx.env.ASSETS.fetch(new URL(`/assets/insights/${slug}/article.json`, ctx.request.url));
      if (r.ok && (r.headers.get('content-type') || '').includes('json')) a = await r.json();
    } catch {}
  }
  // Neither: fall through to the site app (older built-in blog posts).
  if (!a || !a.title || !a.body_md) return ctx.next();
  // Scheduled: not visible until its publish time.
  if (a.published_at && new Date(a.published_at).getTime() > Date.now()) return ctx.next();
  const url = `https://usdvisionai.com/blog/${slug}`;
  const desc = a.meta_description || a.excerpt || '';
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: desc, datePublished: a.published_at, dateModified: a.updated_at, author: { '@type': 'Organization', name: a.author || 'USD Vision AI Team' }, publisher: { '@type': 'Organization', name: 'USD Vision AI', url: 'https://usdvisionai.com' }, mainEntityOfPage: url });
  const body = `<h1>${esc(a.title)}</h1><p class="meta">By ${esc(a.author || 'USD Vision AI Team')} &middot; Published ${fmt(a.published_at)}${a.updated_at && fmt(a.updated_at) !== fmt(a.published_at) ? ' &middot; Updated ' + fmt(a.updated_at) : ''}</p>${md(a.body_md)}<div class="cta"><strong>Want AI that saves your team real hours?</strong><p>USD Vision AI builds AI automation for businesses. Tell us what takes your team the most time.</p><a class="btn" href="/contact">Book a call</a></div><div class="cta"><strong>Prefer video?</strong><p>Free AI lessons from the USD Vision AI Academy: one concept, one quick check and one small task in each video.</p><a class="btn" href="https://www.youtube.com/@usdvisionaiacademy?sub_confirmation=1" target="_blank" rel="noopener">Watch on YouTube</a> &nbsp;<a href="/academy/">Or start a free course</a></div>`;
  let img = '';
  try {
    const og = `/assets/insights/${slug}/og.png`;
    const r = await ctx.env.ASSETS.fetch(new URL(og, ctx.request.url));
    if (r.ok && (r.headers.get('content-type') || '').startsWith('image/')) img = `https://usdvisionai.com${og}`;
  } catch {}
  return shell(a.meta_title || a.title, desc, url, body, ld, img);
};
