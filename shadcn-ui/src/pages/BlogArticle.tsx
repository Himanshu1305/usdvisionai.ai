import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import TableOfContents from '@/components/TableOfContents';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Clock, Calendar, Share2, Linkedin, Twitter, Facebook, ArrowLeft } from 'lucide-react';
import { blogArticles } from '@/data/blogArticles';

export default function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find((a) => a.slug === slug);

  useEffect(() => {
    if (!article) return;

    // Add IDs to headings for TOC navigation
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

    // Run after content is rendered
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
    author: {
      '@type': 'Organization',
      name: article.author.name,
      description: article.author.bio,
    },
    publisher: {
      '@type': 'Organization',
      name: 'USD VISION AI',
    },
    keywords: article.seo.keywords.join(', '),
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

  // Convert markdown-style content to HTML with proper heading tags and links
  const formatContent = (content: string) => {
    return content
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(.+)$/gm, '<p>$1</p>')
      .replace(/<p><h2>/g, '<h2>')
      .replace(/<\/h2><\/p>/g, '</h2>')
      .replace(/<p><h3>/g, '<h3>')
      .replace(/<\/h3><\/p>/g, '</h3>')
      .replace(/<p><\/p>/g, '');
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

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-8">
              <div className="flex items-center gap-3">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-12 h-12 rounded-full border-2 border-[#c9a961]/30"
                />
                <div>
                  <div className="text-white font-semibold">{article.author.name}</div>
                  <div className="text-xs">{article.author.bio}</div>
                </div>
              </div>
              <Separator orientation="vertical" className="h-12 bg-[#c9a961]/20" />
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
                    className="article-content prose prose-invert prose-lg max-w-none
                      prose-headings:font-serif prose-headings:text-[#c9a961]
                      prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:scroll-mt-24
                      prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:scroll-mt-24
                      prose-p:text-gray-100 prose-p:leading-relaxed prose-p:mb-6
                      prose-strong:text-white prose-strong:font-semibold
                      prose-ul:text-gray-100 prose-ul:my-6
                      prose-li:my-2
                      prose-a:text-[#c9a961] prose-a:no-underline hover:prose-a:text-[#9d7e3a]"
                    dangerouslySetInnerHTML={{ __html: formatContent(article.content) }}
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
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-24 h-24 rounded-full border-2 border-[#c9a961]/30"
                  />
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