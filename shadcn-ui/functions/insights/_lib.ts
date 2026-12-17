import { marked } from 'marked';

export const SB = 'https://rpumhsyepuieqdgbppmh.supabase.co';
// Public anon key (read-only by row-level security: published articles only).
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4';

export async function sbGet(path: string): Promise<any[]> {
  const r = await fetch(`${SB}/rest/v1/${path}`, { headers: { apikey: ANON, Authorization: `Bearer ${ANON}` } });
  if (!r.ok) return [];
  return (await r.json()) as any[];
}

export const esc = (s: string) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
export const md = (s: string) => marked.parse(s, { async: false }) as string;
export const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function shell(title: string, desc: string, canonical: string, body: string, ld = '', image = ''): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canonical}"><link rel="icon" href="/favicon.svg">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="article">${image ? `<meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="627"><meta name="twitter:image" content="${image}">` : ''}<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">
${ld ? `<script type="application/ld+json">${ld.replace(/</g, '\\u003c')}</script>` : ''}
<style>:root{--ink:#10233f;--teal:#0a6a8b;--bg:#f4f8fd}body{margin:0;font:17px/1.7 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--ink);background:#fff}.w{max-width:740px;margin:0 auto;padding:28px 18px 70px}a{color:var(--teal)}h1{font-size:clamp(1.8rem,4.5vw,2.5rem);line-height:1.2}h2{margin-top:1.8em}.meta{color:#556;font-size:.92rem}.cta{background:var(--bg);border:1px solid #c7d8ef;border-radius:14px;padding:18px;margin:36px 0}.btn{display:inline-block;background:var(--teal);color:#fff;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:600}li{margin:.3em 0}table{border-collapse:collapse;width:100%;font-size:.88rem;line-height:1.5;margin:1.2em 0;display:block;overflow-x:auto}th,td{border:1px solid #d6e2f1;padding:8px 10px;text-align:left;vertical-align:top}th{background:var(--bg)}figure{margin:1.8em 0}figure img{width:100%;height:auto;border-radius:12px;display:block}figcaption{font-size:.85rem;color:#556;margin-top:8px}.standfirst{font-size:1.12rem;color:#33496b}.takeaways{background:var(--bg);border-left:4px solid #c9a961;border-radius:10px;padding:14px 18px;margin:1.4em 0}.takeaways ul{margin:.4em 0 0;padding-left:1.2em}blockquote{margin:1.2em 0;padding:10px 16px;border-left:4px solid #c9a961;background:#fbf7ec;border-radius:8px}blockquote p{margin:0}ul.contains-task-list,li.task-list-item{list-style:none}li input[type=checkbox]{margin-right:8px}@media(prefers-color-scheme:dark){th,td{border-color:#2c3f60}th{background:#16233a}figcaption,.standfirst{color:#9fb0c8}.takeaways{background:#16233a}blockquote{background:#1c2638}}@media(prefers-color-scheme:dark){body{background:#0e1726;color:#e6eef8}.cta{background:#16233a;border-color:#2c3f60}a{color:#7cc4e0}.meta{color:#9fb0c8}}</style></head><body><div class="w"><p><a href="/">USD Vision AI</a> &middot; <a href="/insights">Insights</a> &middot; <a href="/academy/">Academy</a></p>${body}</div></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60, s-maxage=300' } });
}
