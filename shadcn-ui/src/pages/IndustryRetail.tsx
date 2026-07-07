import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, TrendingUp, Users, Package } from 'lucide-react';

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
      description: 'AI-powered demand forecasting and automated replenishment that reduces stockouts by 80% and overstock by 35%.',
      impact: '35% inventory reduction',
    },
    {
      icon: ShoppingCart,
      title: 'Personalized Recommendations',
      description: 'ML algorithms that analyze customer behavior to deliver personalized product recommendations, increasing conversion by 3x.',
      impact: '3x higher conversion',
    },
    {
      icon: TrendingUp,
      title: 'Dynamic Pricing',
      description: 'Real-time price optimization based on demand, competition, and inventory levels to maximize revenue and margins.',
      impact: '15% revenue increase',
    },
    {
      icon: Users,
      title: 'Customer Analytics',
      description: 'Predict customer lifetime value, churn risk, and segment audiences for targeted marketing campaigns.',
      impact: '40% better retention',
    },
  ];

  const useCases = [
    {
      title: 'Demand Forecasting',
      description: 'Predict product demand with 89% accuracy using historical data, seasonality, trends, and external factors.',
      results: ['89% forecast accuracy', '35% inventory reduction', '$4.2M annual savings'],
    },
    {
      title: 'Visual Search',
      description: 'Enable customers to search products using images, improving discovery and reducing search friction.',
      results: ['60% faster product discovery', '2x engagement', '25% higher conversion'],
    },
    {
      title: 'Chatbot Support',
      description: 'AI-powered customer service handling inquiries, orders, and returns 24/7 with human-like interactions.',
      results: ['85% query resolution', '24/7 availability', '50% cost reduction'],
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

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  Retail & eCommerce
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                AI-Powered{' '}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Retail Innovation
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Optimize inventory, personalize shopping experiences, and boost sales with 
                AI-driven insights and automation tailored for modern retail.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    Get Started
                  </Button>
                </Link>
                <Link to="/case-studies">
                  <Button size="lg" variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50">
                    View Success Stories
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/industry-retail_variant_1.jpg"
                alt="Retail AI Solutions"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Retail Challenges</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {challenges.map((challenge, index) => (
              <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-sm">!</span>
                </div>
                <span className="text-gray-700">{challenge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">AI Solutions for Retail</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform every aspect of your retail operations with intelligent automation
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center mb-4">
                    <solution.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{solution.description}</p>
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold text-purple-600">{solution.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Retail Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven applications driving growth and efficiency
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{useCase.description}</p>
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold mb-3">Key Results:</div>
                    <ul className="space-y-2">
                      {useCase.results.map((result, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <span className="text-purple-600 mr-2">✓</span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Success Story</h2>
          </div>
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 bg-white">
                <div className="text-sm font-semibold text-purple-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">RetailMax</h3>
                <p className="text-gray-600 mb-6">
                  Deployed AI-powered inventory management and demand forecasting for a national 
                  retail chain with 200+ locations and 50,000+ daily transactions.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Manual inventory tracking causing frequent stockouts and overstock situations</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">AI demand forecasting with automated replenishment and dynamic pricing</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-8 text-white flex flex-col justify-center">
                <h4 className="text-lg font-semibold mb-6">Results</h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">35%</div>
                    <div className="text-sm text-purple-100">Inventory Reduction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">89%</div>
                    <div className="text-sm text-purple-100">Forecast Accuracy</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">$4.2M</div>
                    <div className="text-sm text-purple-100">Annual Savings</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industry Impact</h2>
            <p className="text-lg text-gray-600">Average results across our retail clients</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { metric: '35%', label: 'Inventory Reduction' },
              { metric: '3x', label: 'Higher Conversion' },
              { metric: '89%', label: 'Forecast Accuracy' },
              { metric: '40%', label: 'Better Retention' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-purple-600 mb-2">{item.metric}</div>
                  <div className="text-sm text-gray-600">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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