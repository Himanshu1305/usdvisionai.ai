// The article list now lives at /blog.
export const onRequestGet = async (): Promise<Response> => Response.redirect('https://usdvisionai.com/blog', 301);
