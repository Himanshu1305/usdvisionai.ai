import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, TrendingUp, Users, Package, CheckCircle2, ArrowRight } from 'lucide-react';

export default function IndustryRetail() {
  const challenges = [
    'Inventory management and stockouts',
    'Demand forecasting accuracy',
    'Personalized customer experiences',
    'Supply chain optimization',
    'Price optimization',
    'Customer churn prevention',
  ];

  const solutions = [
    {
      icon: Package,
      title: 'Smart Inventory Management',
      description: 'AI-powered demand forecasting and automated replenishment that cuts both stockouts and overstock.',
      impact: 'Up to ~35% inventory reduction',
    },
    {
      icon: ShoppingCart,
      title: 'Personalized Recommendations',
      description: 'ML algorithms that analyze customer behavior to deliver personalized product recommendations that lift conversion.',
      impact: 'Up to ~3x higher conversion',
    },
    {
      icon: TrendingUp,
      title: 'Dynamic Pricing',
      description: 'Real-time price optimization based on demand, competition, and inventory levels to maximize revenue and margins.',
      impact: 'Up to ~15% revenue increase',
    },
    {
      icon: Users,
      title: 'Customer Analytics',
      description: 'Predict customer lifetime value, churn risk, and segment audiences for targeted marketing campaigns.',
      impact: 'Up to ~40% better retention',
    },
  ];

  const useCases = [
    {
      title: 'Demand Forecasting',
      description: 'Predict product demand with 89% accuracy using historical data, seasonality, trends, and external factors.',
      results: ['Up to ~89% forecast accuracy', 'Up to ~35% inventory reduction', 'Lower inventory carrying cost'],
    },
    {
      title: 'Visual Search',
      description: 'Enable customers to search products using images, improving discovery and reducing search friction.',
      results: ['60% faster product discovery', '2x engagement', '25% higher conversion'],
    },
    {
      title: 'Chatbot Support',
      description: 'AI-powered customer service handling inquiries, orders, and returns 24/7 with human-like interactions.',
      results: ['High query resolution', '24/7 availability', 'Up to ~50% cost reduction'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Solutions for Retail | USD Vision AI"
        description="AI-driven personalisation, inventory optimisation, and demand forecasting for retail businesses. USD Vision AI helps retailers grow revenue while cutting operational costs."
        keywords="AI retail solutions, retail personalisation AI, inventory automation, demand forecasting AI, retail AI India"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <Badge className="bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
                  Retail & eCommerce
                </Badge>
                <h1 className="text-5xl font-bold leading-tight font-serif">
                  AI-Powered{' '}
                  <span className="gradient-text">Retail Innovation</span>
                </h1>
                <p className="text-xl text-gray-100">
                  Optimize inventory, personalize shopping experiences, and boost sales with
                  AI-driven insights and automation tailored for modern retail.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium text-lg px-8 py-5 rounded-full group">
                      Get Started
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/case-studies">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 text-lg px-8 py-5 rounded-full">
                      View Success Stories
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={200}>
              <div className="relative">
                <img
                  src="/assets/industry-retail_variant_1.jpg"
                  alt="Retail AI Solutions"
                  className="rounded-2xl shadow-2xl"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold mb-10 text-center font-serif text-[#c9a961]">Retail Challenges</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {challenges.map((challenge, index) => (
                <div key={index} className="flex items-center bg-[#c9a961]/5 border border-[#c9a961]/20 p-4 rounded-xl">
                  <div className="w-8 h-8 bg-[#c9a961]/20 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#c9a961]" />
                  </div>
                  <span className="text-gray-100">{challenge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Solutions */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <FadeInSection>
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">AI Solutions for Retail</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Transform every aspect of your retail operations with intelligent automation
              </p>
            </div>
          </FadeInSection>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <Card className="luxury-card hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8 space-y-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center shadow-lg shadow-[#c9a961]/30">
                      <solution.icon className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#c9a961] font-serif">{solution.title}</h3>
                    <p className="text-gray-100">{solution.description}</p>
                    <div className="pt-3 border-t border-[#c9a961]/20">
                      <span className="text-sm font-semibold text-[#c9a961]">{solution.impact}</span>
                    </div>
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Retail Use Cases</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Proven applications driving growth and efficiency
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <FadeInSection key={index} delay={index * 100}>
                  <Card className="luxury-card h-full">
                    <CardContent className="p-7 space-y-4">
                      <h3 className="text-xl font-semibold text-[#c9a961] font-serif">{useCase.title}</h3>
                      <p className="text-gray-100">{useCase.description}</p>
                      <div className="pt-3 border-t border-[#c9a961]/20">
                        <p className="text-sm font-semibold text-[#c9a961] mb-3">Key Results:</p>
                        <ul className="space-y-2">
                          {useCase.results.map((result, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-100">
                              <CheckCircle2 className="w-4 h-4 text-[#c9a961] mr-2 flex-shrink-0" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Metrics */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <h2 className="text-4xl font-bold mb-4 text-center font-serif text-[#c9a961]">Illustrative Retail Impact</h2>
            <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
              Representative ranges based on typical outcomes across similar projects — not guaranteed results or specific client engagements.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { metric: '20–35%', label: 'Inventory Reduction' },
                { metric: 'Up to ~3x', label: 'Higher Conversion' },
                { metric: '85%+', label: 'Forecast Accuracy' },
                { metric: '30–40%', label: 'Better Retention' },
              ].map((item, index) => (
                <FadeInSection key={index} delay={index * 80}>
                  <Card className="luxury-card text-center">
                    <CardContent className="pt-8 pb-7">
                      <div className="text-4xl font-bold text-[#c9a961] mb-2">{item.metric}</div>
                      <div className="text-sm text-gray-100">{item.label}</div>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      <CTASection
        title="Ready to Transform Your Retail Business?"
        description="Let's discuss how AI can optimize your operations and create exceptional customer experiences."
        primaryButtonText="Schedule Demo"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
