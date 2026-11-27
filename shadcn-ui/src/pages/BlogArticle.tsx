import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import TableOfContents from '@/components/TableOfContents';
import LogoIcon from '@/components/LogoIcon';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Calendar, Share2, Linkedin, Twitter, Facebook, ArrowLeft } from 'lucide-react';
import { blogArticles } from '@/data/blogArticles';

function parseContent(content: string): string {
  const lines = content.split('\n');
  const html: string[] = [];
  let inList = false;
  let inOrderedList = false;
  let listItems: string[] = [];

  const flushList = () => {
    if (inList && listItems.length > 0) {
      html.push(`<ul class="my-5 ml-6 space-y-2">${listItems.map(item =>
        `<li class="text-gray-300 leading-relaxed pl-2 relative before:content-[''] before:absolute before:left-[-1rem] before:top-[0.6rem] before:w-2 before:h-2 before:bg-[#c9a961] before:rounded-full">${item}</li>`
      ).join('')}</ul>`);
      listItems = [];
      inList = false;
    }
    if (inOrderedList && listItems.length > 0) {
      html.push(`<ol class="my-5 ml-6 space-y-2 list-decimal">${listItems.map(item =>
        `<li class="text-gray-300 leading-relaxed pl-2">${item}</li>`
      ).join('')}</ol>`);
      listItems = [];
      inOrderedList = false;
    }
  };

  const processInline = (text: string): string => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em class="text-gray-200 italic">$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, linkText, url) => {
        const isExternal = url.startsWith('http');
        return `<a href="${url}" class="text-[#c9a961] underline underline-offset-2 hover:text-[#e0c070] transition-colors"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''}>${linkText}</a>`;
      });
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed) {
      flushList();
      continue;
    }

    if (trimmed.startsWith('## ')) {
      flushList();
      html.push(`<h2 class="text-2xl font-bold text-white font-serif mt-10 mb-4 pb-2 border-b border-[#c9a961]/20">${processInline(trimmed.slice(3))}</h2>`);
      continue;
    }

    if (trimmed.startsWith('### ')) {
      flushList();
      html.push(`<h3 class="text-xl font-semibold text-[#c9a961] mt-8 mb-3">${processInline(trimmed.slice(4))}</h3>`);
      continue;
    }

    if (trimmed.startsWith('#### ')) {
      flushList();
      html.push(`<h4 class="text-lg font-semibold text-white mt-6 mb-2">${processInline(trimmed.slice(5))}</h4>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      flushList();
      html.push(`<blockquote class="border-l-4 border-[#c9a961] pl-4 my-6 italic text-gray-300">${processInline(trimmed.slice(2))}</blockquote>`);
      continue;
    }

    if (trimmed.startsWith('---')) {
      flushList();
      html.push(`<hr class="my-8 border-[#c9a961]/20" />`);
      continue;
    }

    const unorderedMatch = trimmed.match(/^[-*]\s+(.+)/);
    if (unorderedMatch) {
      if (inOrderedList) flushList();
      inList = true;
      listItems.push(processInline(unorderedMatch[1]));
      continue;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.+)/);
    if (orderedMatch) {
      if (inList) flushList();
      inOrderedList = true;
      listItems.push(processInline(orderedMatch[1]));
      continue;
    }

    flushList();
    html.push(`<p class="text-gray-300 leading-relaxed mb-5 text-base">${processInline(trimmed)}</p>`);
  }

  flushList();
  return html.join('\n');
}

export default function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find((a) => a.slug === slug);

  useEffect(() => {
    if (!article) return;

    const addHeadingIds = () => {
      const contentElement = document.querySelector('.article-content');
      if (!contentElement) return;

      const headings = contentElement.querySelectorAll('h2, h3');
      headings.forEach((heading) => {
        const text = heading.textContent || '';
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        heading.id = id;
      });
    };

    setTimeout(addHeadingIds, 100);
  }, [article]);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const relatedArticles = blogArticles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.tags.some((tag) => article.tags.includes(tag))))
    .slice(0, 3);

  const articleStructuredData = {
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    url: `https://usdvisionai.com/blog/${article.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://usdvisionai.com/blog/${article.slug}`,
    },
    author: {
      '@type': 'Organization',
      name: article.author.name,
      description: article.author.bio,
      url: 'https://usdvisionai.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'USD Vision AI',
      url: 'https://usdvisionai.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://usdvisionai.com/images/photo1768499917.jpg',
        width: 512,
        height: 512,
      },
    },
    keywords: article.seo.keywords.join(', '),
    articleSection: article.category,
    inLanguage: 'en-IN',
  };

  const shareUrl = `https://usdvisionai.com/blog/${article.slug}`;
  const shareText = article.title;

  const handleShare = (platform: string) => {
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    };
    window.open(urls[platform as keyof typeof urls], '_blank', 'width=600,height=400');
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title={article.seo.metaTitle}
        description={article.seo.metaDescription}
        keywords={article.seo.keywords.join(', ')}
        ogImage={article.featuredImage}
      />
      <StructuredData type="BlogPosting" data={articleStructuredData} />
      {article.faq && article.faq.length > 0 && (
        <StructuredData type="FAQPage" data={{
          mainEntity: article.faq.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        }} />
      )}
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://usdvisionai.com/blog' },
          { '@type': 'ListItem', position: 3, name: article.title, item: `https://usdvisionai.com/blog/${article.slug}` },
        ],
      }} />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <Link to="/blog" className="inline-flex items-center gap-2 text-[#c9a961] hover:text-[#9d7e3a] mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            <Badge className="mb-4 bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30">
              {article.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif text-white leading-tight">
              {article.title}
            </h1>
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">{article.excerpt}</p>

            {/* Meta Info — date and reading time only */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readingTime} min read</span>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm text-gray-400 flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share:
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('twitter')}
                className="border-[#c9a961]/30 text-gray-100 hover:bg-[#c9a961]/10"
              >
                <Twitter className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('linkedin')}
                className="border-[#c9a961]/30 text-gray-100 hover:bg-[#c9a961]/10"
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('facebook')}
                className="border-[#c9a961]/30 text-gray-100 hover:bg-[#c9a961]/10"
              >
                <Facebook className="w-4 h-4" />
              </Button>
            </div>
          </FadeInSection>

          {/* Featured Image */}
          <FadeInSection delay={100}>
            <div
              className="w-full h-96 bg-cover bg-center rounded-xl mb-12 shadow-2xl"
              style={{ backgroundImage: `url(${article.featuredImage})` }}
            />
          </FadeInSection>
        </div>
      </section>

      {/* Article Content with TOC */}
      <section className="pb-12 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            {/* Main Content */}
            <FadeInSection>
              <Card className="luxury-card">
                <CardContent className="p-8 md:p-12">
                  <div
                    className="article-content max-w-3xl mx-auto"
                    dangerouslySetInnerHTML={{ __html: parseContent(article.content) }}
                  />
                </CardContent>
              </Card>
            </FadeInSection>

            {/* Table of Contents - Desktop Only */}
            <div className="hidden lg:block">
              <FadeInSection delay={100}>
                <TableOfContents content={article.content} />
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {article.faq && article.faq.length > 0 && (
        <section className="pb-12 px-6">
          <div className="container mx-auto max-w-4xl">
            <FadeInSection>
              <Card className="luxury-card border-[#c9a961]/30">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-3xl font-bold mb-8 text-[#c9a961] font-serif">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    {article.faq.map(({ question, answer }, i) => (
                      <div key={i} className="border-b border-[#c9a961]/20 pb-6 last:border-0 last:pb-0">
                        <h3 className="text-lg font-semibold text-white mb-3">{question}</h3>
                        <p className="text-gray-100 leading-relaxed">{answer}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeInSection>
          </div>
        </section>
      )}

      {/* Author Bio */}
      <section className="pb-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-8">
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="flex-shrink-0 w-20 h-20 rounded-full border-2 border-[#c9a961]/30 bg-black/40 flex items-center justify-center overflow-hidden">
                    <LogoIcon size={48} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2 text-[#c9a961] font-serif">
                      About {article.author.name}
                    </h3>
                    <p className="text-gray-100 leading-relaxed">{article.author.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="pb-24 px-6">
          <div className="container mx-auto max-w-6xl">
            <FadeInSection>
              <h2 className="text-3xl font-bold mb-8 text-[#c9a961] font-serif">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedArticles.map((related, index) => (
                  <FadeInSection key={related.id} delay={index * 50}>
                    <Link to={`/blog/${related.slug}`}>
                      <Card className="luxury-card hover:scale-105 transition-transform duration-300 h-full">
                        <div
                          className="h-48 bg-cover bg-center rounded-t-xl"
                          style={{ backgroundImage: `url(${related.featuredImage})` }}
                        />
                        <CardContent className="p-6">
                          <Badge className="mb-3 w-fit bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30 text-xs">
                            {related.category}
                          </Badge>
                          <h3 className="text-lg font-semibold mb-2 text-[#c9a961] font-serif line-clamp-2">
                            {related.title}
                          </h3>
                          <p className="text-gray-100 text-sm line-clamp-3">{related.excerpt}</p>
                          <div className="flex items-center gap-2 mt-4 text-xs text-gray-400">
                            <Clock className="w-3 h-3" />
                            <span>{related.readingTime} min read</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </FadeInSection>
                ))}
              </div>
            </FadeInSection>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
