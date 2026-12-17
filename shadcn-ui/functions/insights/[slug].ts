// Articles moved to /blog/<slug>. Keep old links working.
export const onRequestGet = async (ctx: any): Promise<Response> => {
  const slug = String(ctx.params.slug || '').replace(/[^a-z0-9-]/g, '');
  return Response.redirect(`https://usdvisionai.com/blog/${slug}`, 301);
};
