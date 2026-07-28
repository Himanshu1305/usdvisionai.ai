import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
}

const BASE_URL = 'https://usdvisionai.com';
const DEFAULT_IMAGE = `${BASE_URL}/images/og-default.jpg`;

export default function SEO({ title, description, keywords, ogImage, canonical, noIndex }: SEOProps) {
  const location = useLocation();
  // Normalize to a single canonical form: no trailing slash, except the root "/".
  // Cloudflare Pages serves dist/<route>/index.html at both /route and /route/, so we
  // must pick ONE and match it across canonical, og:url, and the sitemap.
  const path = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const pageUrl = canonical || `${BASE_URL}${path}`;
  const image = ogImage || DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={pageUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="USD Vision AI" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:url" content={pageUrl} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
