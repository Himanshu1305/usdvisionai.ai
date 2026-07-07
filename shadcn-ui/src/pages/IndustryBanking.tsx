import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, TrendingUp, Users, Zap } from 'lucide-react';

export default function IndustryBanking() {
  const challenges = [
    'Fraud detection and prevention',
    'Regulatory compliance and reporting',
    'Customer experience personalization',
    'Risk assessment and management',
    'Legacy system modernization',
    'Real-time transaction processing',
  ];

  const solutions = [
    {
      icon: Shield,
      title: 'AI-Powered Fraud Detection',
      description: 'Real-time fraud detection with 94% accuracy, reducing false positives by 60% and processing millions of transactions daily.',
      impact: '$2M+ annual savings',
    },
    {
      icon: TrendingUp,
      title: 'Credit Risk Assessment',
      description: 'ML models that analyze thousands of data points to predict credit risk with 90%+ accuracy, enabling faster loan decisions.',
      impact: '50% faster approvals',
    },
    {
      icon: Users,
      title: 'Personalized Banking',
      description: 'AI-driven customer insights and recommendations that increase engagement and cross-sell opportunities.',
      impact: '3x higher conversion',
    },
    {
      icon: Zap,
      title: 'Process Automation',
      description: 'Automate KYC verification, document processing, and compliance reporting, reducing manual effort by 70%.',
      impact: '70% cost reduction',
    },
  ];

  const useCases = [
    {
      title: 'Anti-Money Laundering (AML)',
      description: 'AI-powered transaction monitoring that identifies suspicious patterns and reduces false positives.',
      results: ['95% detection rate', '60% fewer false positives', 'Real-time alerts'],
    },
    {
      title: 'Customer Onboarding',
      description: 'Automated KYC verification and document processing that completes onboarding in minutes instead of days.',
      results: ['90% faster onboarding', '99% accuracy', 'Enhanced compliance'],
    },
    {
      title: 'Chatbot & Virtual Assistant',
      description: '24/7 AI assistant handling customer inquiries, account management, and transaction support.',
      results: ['80% query resolution', '24/7 availability', '40% cost savings'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Solutions for Banking & Finance | USD Vision AI"
        description="Fraud detection, compliance automation, and personalised banking experiences powered by AI. USD Vision AI delivers production-ready AI solutions for banks and financial services."
        keywords="AI banking solutions, fintech AI, fraud detection AI, banking automation, AI compliance finance, AI financial services India"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  Banking & Financial Services
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                AI Solutions for{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Modern Banking
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Transform financial services with AI-powered fraud detection, risk assessment, 
                and personalized customer experiences that drive growth and compliance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                    Schedule Consultation
                  </Button>
                </Link>
                <Link to="/case-studies">
                  <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                    View Case Studies
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/industry-banking_variant_1.jpg"
                alt="Banking AI Solutions"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Industry Challenges</h2>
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
            <h2 className="text-4xl font-bold mb-4">AI-Powered Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored AI solutions addressing the unique needs of financial institutions
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center mb-4">
                    <solution.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{solution.description}</p>
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold text-blue-600">{solution.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world applications delivering measurable results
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
                          <span className="text-blue-600 mr-2">✓</span>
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
                <div className="text-sm font-semibold text-blue-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">Global Bank Corp</h3>
                <p className="text-gray-600 mb-6">
                  Implemented AI-powered fraud detection system processing 1M+ daily transactions 
                  across 50+ countries with real-time risk assessment.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Manual fraud detection causing $2M annual losses and poor customer experience</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">ML-powered real-time fraud detection with predictive analytics</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-8 text-white flex flex-col justify-center">
                <h4 className="text-lg font-semibold mb-6">Results</h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">94%</div>
                    <div className="text-sm text-blue-100">Fraud Detection Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">60%</div>
                    <div className="text-sm text-blue-100">Reduction in False Positives</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">$2M+</div>
                    <div className="text-sm text-blue-100">Annual Savings</div>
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
            <p className="text-lg text-gray-600">Average results across our banking clients</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { metric: '94%', label: 'Fraud Detection Accuracy' },
              { metric: '60%', label: 'Cost Reduction' },
              { metric: '50%', label: 'Faster Processing' },
              { metric: '85%', label: 'Customer Satisfaction' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{item.metric}</div>
                  <div className="text-sm text-gray-600">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Transform Your Financial Services with AI"
        description="Let's discuss how our AI solutions can enhance security, improve customer experience, and drive growth."
        primaryButtonText="Get Started"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}