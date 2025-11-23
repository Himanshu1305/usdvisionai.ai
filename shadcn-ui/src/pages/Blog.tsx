import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function Blog() {
  const articles = [
    {
      title: 'Getting Started with AI: A Practical Guide for Businesses',
      excerpt: 'Learn how to identify AI opportunities, build a strategy, and implement your first AI project successfully.',
      category: 'AI Strategy',
      date: '2024-01-15',
      readTime: '8 min read',
      author: 'Sarah Johnson',
    },
    {
      title: 'The ROI of AI Automation: Real Numbers from Real Companies',
      excerpt: 'Detailed analysis of cost savings, efficiency gains, and revenue impact from AI automation implementations.',
      category: 'Case Studies',
      date: '2024-01-10',
      readTime: '12 min read',
      author: 'Michael Chen',
    },
    {
      title: 'Predictive Maintenance: How AI Prevents Equipment Failures',
      excerpt: 'Explore how machine learning models predict equipment failures weeks in advance, saving millions in downtime.',
      category: 'Manufacturing',
      date: '2024-01-05',
      readTime: '10 min read',
      author: 'Robert Williams',
    },
    {
      title: 'Building Ethical AI: Governance and Best Practices',
      excerpt: 'Essential guidelines for implementing AI responsibly with proper governance, security, and ethical considerations.',
      category: 'AI Governance',
      date: '2023-12-28',
      readTime: '15 min read',
      author: 'Emily Davis',
    },
    {
      title: 'LLM Integration: From Concept to Production',
      excerpt: 'Step-by-step guide to integrating large language models into your applications with real-world examples.',
      category: 'Technical',
      date: '2023-12-20',
      readTime: '18 min read',
      author: 'David Brown',
    },
    {
      title: 'AI in Healthcare: Transforming Patient Care',
      excerpt: 'How AI is revolutionizing diagnostics, treatment planning, and operational efficiency in healthcare.',
      category: 'Healthcare',
      date: '2023-12-15',
      readTime: '11 min read',
      author: 'Dr. Lisa Martinez',
    },
  ];

  const glossary = [
    { term: 'Machine Learning', definition: 'A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.' },
    { term: 'Large Language Model (LLM)', definition: 'AI models trained on vast amounts of text data to understand and generate human-like text.' },
    { term: 'Predictive Analytics', definition: 'Using historical data and ML algorithms to forecast future outcomes and trends.' },
    { term: 'Computer Vision', definition: 'AI technology that enables computers to derive meaningful information from visual inputs.' },
    { term: 'Natural Language Processing (NLP)', definition: 'AI capability to understand, interpret, and generate human language.' },
    { term: 'Neural Network', definition: 'Computing systems inspired by biological neural networks that learn to perform tasks by considering examples.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            AI Insights &{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Resources
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest AI trends, best practices, and industry insights
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-4">
            <Badge className="bg-blue-600">Featured Article</Badge>
          </div>
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid md:grid-cols-2">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-12 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🤖</div>
                  <div className="text-2xl font-bold text-gray-800">AI Strategy Guide</div>
                </div>
              </div>
              <div className="p-8">
                <Badge className="mb-3">{articles[0].category}</Badge>
                <h2 className="text-2xl font-bold mb-3">{articles[0].title}</h2>
                <p className="text-gray-600 mb-4">{articles[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {articles[0].date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {articles[0].readTime}
                  </div>
                </div>
                <button className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Read Article <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <Badge className="mb-2 w-fit">{article.category}</Badge>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <button className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Glossary */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-4 text-center">AI Glossary</h2>
          <p className="text-center text-gray-600 mb-12">
            Essential AI terms and definitions to help you navigate the technology
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {glossary.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.term}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.definition}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-blue-100 mb-8">
            Subscribe to our newsletter for the latest AI insights, case studies, and industry trends.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}