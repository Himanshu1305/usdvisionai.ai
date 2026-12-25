import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Clock, ArrowRight, TrendingUp, Mail, CheckCircle } from 'lucide-react';
import { blogArticles, blogCategories } from '@/data/blogArticles';
import { toast } from 'sonner';

const SB_URL = 'https://rpumhsyepuieqdgbppmh.supabase.co';
// Public anon key: row-level security only exposes published articles.
const SB_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4';

type Insight = { slug: string; title: string; excerpt: string; category: string; published_at: string };

export default function Blog() {
  const [insights, setInsights] = useState<Insight[]>([]);
  useEffect(() => {
    fetch(`${SB_URL}/rest/v1/articles?select=slug,title,excerpt,category,published_at&status=eq.published&published_at=lte.${encodeURIComponent(new Date().toISOString())}&order=published_at.desc&limit=6`, {
      headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` },
    })
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [])
      .then(async (rows) => {
        // Articles shipped with the site appear on their scheduled publish date.
        let staticRows: Insight[] = [];
        try {
          const r = await fetch('/assets/insights/scheduled.json');
          const all = r.ok ? await r.json() : [];
          const now = Date.now();
          staticRows = (Array.isArray(all) ? all : []).filter((a: any) => a.slug && a.title && new Date(a.published_at).getTime() <= now);
        } catch { /* ignore */ }
        const seen = new Set<string>();
        const merged = [...(Array.isArray(rows) ? rows : []), ...staticRows]
          .filter((a) => (seen.has(a.slug) ? false : (seen.add(a.slug), true)))
          .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
          .slice(0, 6);
        setInsights(merged);
      });
  }, []);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const filteredArticles = blogArticles.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = blogArticles[0];

  const blogStructuredData = {
    '@type': 'Blog',
    name: 'USD VISION AI Blog',
    description: 'Insights, case studies, and practical guides on AI automation, business transformation, and intelligent systems.',
    publisher: {
      '@type': 'Organization',
      name: 'USD VISION AI',
    },
    blogPost: blogArticles.map((article) => ({
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      author: {
        '@type': 'Person',
        name: article.author.name,
      },
      datePublished: article.publishedAt,
      image: article.featuredImage,
    })),
  };

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Simulate newsletter signup (in production, this would call an API)
    setIsSubscribed(true);
    toast.success('Successfully subscribed! Check your email for confirmation.');
    setEmail('');

    // Reset after 5 seconds
    setTimeout(() => {
      setIsSubscribed(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Automation Blog - Insights & Case Studies | USD VISION AI"
        description="Expert insights on AI automation, real case studies, and practical guides to transform your business with intelligent systems. Learn from industry leaders."
        keywords="AI automation blog, AI case studies, business automation insights, AI implementation guides, customer service automation, AI strategy"
      />
      <StructuredData type="Blog" data={blogStructuredData} />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <FadeInSection>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30">
                <TrendingUp className="w-3 h-3 mr-1" />
                Latest Insights
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
                AI Automation <span className="gradient-text">Insights</span>
              </h1>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Real stories, practical guides, and expert insights on transforming businesses with AI automation.
              </p>
            </div>
          </FadeInSection>

          {/* Search and Filter */}
          <FadeInSection delay={100}>
            <div className="flex flex-col md:flex-row gap-4 mb-12">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-black/50 border-[#c9a961]/30 text-white placeholder:text-gray-400"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {blogCategories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? 'btn-premium'
                        : 'border-[#c9a961]/30 text-gray-100 hover:bg-[#c9a961]/10'
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Latest in-depth articles (from /insights) */}
      {insights.length > 0 && (
        <section className="pb-12 px-6" id="latest-insights">
          <div className="container mx-auto max-w-6xl">
            <FadeInSection>
              <h2 className="text-3xl font-bold mb-2 font-serif">Latest in-depth articles</h2>
              <p className="text-gray-300 mb-6">Research-led analysis for engineers, architects and IT leaders.</p>
              <div className="grid md:grid-cols-2 gap-6">
                {insights.map((a, i) => (
                  <a key={a.slug} href={`/blog/${a.slug}`} className="block group">
                    <Card className={`h-full bg-black/40 border-[#c9a961]/30 hover:border-[#c9a961] transition-colors ${i === 0 ? 'md:col-span-2' : ''}`}>
                      <CardContent className="p-6">
                        <Badge className="mb-3 bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30">{i === 0 ? 'New' : a.category}</Badge>
                        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#c9a961] transition-colors">{a.title}</h3>
                        <p className="text-gray-300 mb-4">{a.excerpt}</p>
                        <span className="text-sm text-gray-400">
                          USD Vision AI Team &middot; {new Date(a.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                        <span className="ml-3 inline-flex items-center text-[#c9a961] font-semibold">Read article <ArrowRight className="w-4 h-4 ml-1" /></span>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </FadeInSection>
          </div>
        </section>
      )}

      {/* Featured Article */}
      <section className="pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <FadeInSection>
            <Link to={`/blog/${featuredArticle.slug}`}>
              <Card className="luxury-card hover:scale-[1.02] transition-transform duration-300 overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div
                    className="h-64 md:h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${featuredArticle.featuredImage})` }}
                  />
                  <CardContent className="p-8 flex flex-col justify-center">
                    <Badge className="mb-4 w-fit bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30">
                      Featured Article
                    </Badge>
                    <h2 className="text-3xl font-bold mb-4 text-[#c9a961] font-serif">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-gray-100 mb-6 leading-relaxed">{featuredArticle.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                      <div className="flex items-center gap-2">
                        <img
                          src={featuredArticle.author.avatar}
                          alt={featuredArticle.author.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span>{featuredArticle.author.name}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{featuredArticle.readingTime} min read</span>
                      </div>
                    </div>
                    <Button className="btn-premium w-fit">
                      Read Full Article
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </FadeInSection>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.slice(1).map((article, index) => (
              <FadeInSection key={article.id} delay={index * 50}>
                <Link to={`/blog/${article.slug}`}>
                  <Card className="luxury-card hover:scale-105 transition-transform duration-300 h-full flex flex-col">
                    <div
                      className="h-48 bg-cover bg-center rounded-t-xl"
                      style={{ backgroundImage: `url(${article.featuredImage})` }}
                    />
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <Badge className="mb-3 w-fit bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30 text-xs">
                        {article.category}
                      </Badge>
                      <h3 className="text-xl font-semibold mb-3 text-[#c9a961] font-serif line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-100 mb-4 leading-relaxed text-sm line-clamp-3 flex-1">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-[#c9a961]/20">
                        <div className="flex items-center gap-2">
                          <img
                            src={article.author.avatar}
                            alt={article.author.name}
                            className="w-6 h-6 rounded-full"
                          />
                          <span>{article.author.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{article.readingTime} min</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </FadeInSection>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-12 text-center">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#c9a961]/20 flex items-center justify-center">
                    <Mail className="w-8 h-8 text-[#c9a961]" />
                  </div>
                </div>
                <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">
                  Stay Ahead of the Curve
                </h2>
                <p className="text-xl mb-8 text-gray-100">
                  Get weekly insights on AI automation, case studies, and practical tips delivered to your inbox.
                </p>
                
                {!isSubscribed ? (
                  <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-black/50 border-[#c9a961]/30 text-white placeholder:text-gray-400"
                    />
                    <Button type="submit" className="btn-premium whitespace-nowrap">
                      Subscribe Now
                    </Button>
                  </form>
                ) : (
                  <div className="flex items-center justify-center gap-3 text-[#c9a961] text-lg">
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-semibold">Successfully subscribed!</span>
                  </div>
                )}
                
                <p className="text-sm text-gray-400 mt-4">
                  No spam. Unsubscribe anytime. We respect your privacy.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </div>
  );
}