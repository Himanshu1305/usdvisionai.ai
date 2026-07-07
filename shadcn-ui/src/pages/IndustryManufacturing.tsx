import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, Wrench, TrendingUp, Shield } from 'lucide-react';

export default function IndustryManufacturing() {
  const challenges = [
    'Unplanned equipment downtime',
    'Quality control inconsistencies',
    'Supply chain disruptions',
    'Energy consumption optimization',
    'Workforce productivity',
    'Inventory management',
  ];

  const solutions = [
    {
      icon: Wrench,
      title: 'Predictive Maintenance',
      description: 'Monitor equipment health in real-time and predict failures before they occur, reducing downtime by 40%.',
      impact: '40% less downtime',
    },
    {
      icon: Shield,
      title: 'Quality Control AI',
      description: 'Computer vision systems that detect defects with 99%+ accuracy, ensuring consistent product quality.',
      impact: '99% defect detection',
    },
    {
      icon: Factory,
      title: 'Smart Factory Automation',
      description: 'Optimize production processes with AI-driven scheduling, resource allocation, and workflow management.',
      impact: '30% productivity boost',
    },
    {
      icon: TrendingUp,
      title: 'Demand Planning',
      description: 'AI-powered forecasting that optimizes inventory levels and production schedules based on market demand.',
      impact: '25% inventory reduction',
    },
  ];

  const useCases = [
    {
      title: 'Predictive Maintenance',
      description: 'IoT sensors and ML models predict equipment failures 2-4 weeks in advance, enabling proactive maintenance.',
      results: ['40% downtime reduction', '30% maintenance cost savings', '2-4 week advance warning'],
    },
    {
      title: 'Visual Inspection',
      description: 'AI-powered computer vision inspects products at high speed with greater accuracy than human inspectors.',
      results: ['99.5% accuracy', '10x faster inspection', 'Zero defect escapes'],
    },
    {
      title: 'Energy Optimization',
      description: 'ML algorithms optimize energy consumption across facilities, reducing costs and environmental impact.',
      results: ['20% energy savings', 'Lower carbon footprint', 'Real-time monitoring'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Solutions for Manufacturing | USD Vision AI"
        description="Predictive maintenance, quality control AI, and supply chain optimisation for manufacturers. USD Vision AI reduces downtime and defects through intelligent automation."
        keywords="AI manufacturing solutions, predictive maintenance AI, quality control automation, supply chain AI, smart factory India"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                  Manufacturing
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                Build the{' '}
                <span className="bg-gradient-to-r from-slate-600 to-blue-600 bg-clip-text text-transparent">
                  Smart Factory
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Transform manufacturing operations with AI-powered predictive maintenance, 
                quality control, and production optimization for Industry 4.0.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-slate-600 to-blue-600 hover:from-slate-700 hover:to-blue-700">
                    Get Started
                  </Button>
                </Link>
                <Link to="/case-studies">
                  <Button size="lg" variant="outline" className="border-2 border-slate-600 text-slate-600 hover:bg-slate-50">
                    View Case Studies
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/industry-manufacturing_variant_1.jpg"
                alt="Manufacturing AI Solutions"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Manufacturing Challenges</h2>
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
            <h2 className="text-4xl font-bold mb-4">AI Manufacturing Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry 4.0 technologies optimizing every aspect of production
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <solution.icon className="w-6 h-6 text-slate-600" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{solution.description}</p>
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold text-slate-600">{solution.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Manufacturing Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven applications delivering operational excellence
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
                          <span className="text-slate-600 mr-2">✓</span>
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
                <div className="text-sm font-semibold text-slate-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">Global Manufacturing Corp</h3>
                <p className="text-gray-600 mb-6">
                  Deployed AI-powered predictive maintenance across 12 facilities with 500+ machines, 
                  reducing unplanned downtime and maintenance costs significantly.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Frequent equipment failures causing production delays and high maintenance costs</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">IoT sensors with ML models for real-time monitoring and failure prediction</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-600 to-blue-600 p-8 text-white flex flex-col justify-center">
                <h4 className="text-lg font-semibold mb-6">Results</h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">40%</div>
                    <div className="text-sm text-slate-100">Downtime Reduction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">30%</div>
                    <div className="text-sm text-slate-100">Maintenance Cost Savings</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">$5.8M</div>
                    <div className="text-sm text-slate-100">Annual Savings</div>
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
            <h2 className="text-3xl font-bold mb-4">Manufacturing Impact</h2>
            <p className="text-lg text-gray-600">Average results across our manufacturing clients</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { metric: '40%', label: 'Less Downtime' },
              { metric: '99%', label: 'Quality Detection' },
              { metric: '30%', label: 'Productivity Increase' },
              { metric: '25%', label: 'Inventory Reduction' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-slate-600 mb-2">{item.metric}</div>
                  <div className="text-sm text-gray-600">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready for Industry 4.0 Transformation?"
        description="Let's discuss how AI can optimize your manufacturing operations and drive competitive advantage."
        primaryButtonText="Schedule Consultation"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}