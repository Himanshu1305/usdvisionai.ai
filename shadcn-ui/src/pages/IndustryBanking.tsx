import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, TrendingUp, Users, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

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
      description: 'Real-time fraud detection that scores transactions as they happen, cutting false positives while processing high volumes daily.',
      impact: 'Up to ~60% fewer false positives',
    },
    {
      icon: TrendingUp,
      title: 'Credit Risk Assessment',
      description: 'ML models that analyze thousands of data points to predict credit risk with 90%+ accuracy, enabling faster loan decisions.',
      impact: 'Up to ~50% faster approvals',
    },
    {
      icon: Users,
      title: 'Personalized Banking',
      description: 'AI-driven customer insights and recommendations that increase engagement and cross-sell opportunities.',
      impact: 'Up to ~3x higher conversion',
    },
    {
      icon: Zap,
      title: 'Process Automation',
      description: 'Automate KYC verification, document processing, and compliance reporting to cut manual effort substantially.',
      impact: 'Up to ~70% less manual effort',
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
      results: ['High query resolution', '24/7 availability', 'Up to ~40% cost savings'],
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

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <Badge className="bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
                  Banking & Financial Services
                </Badge>
                <h1 className="text-5xl font-bold leading-tight font-serif">
                  AI Solutions for{' '}
                  <span className="gradient-text">Modern Banking</span>
                </h1>
                <p className="text-xl text-gray-100">
                  Transform financial services with AI-powered fraud detection, risk assessment,
                  and personalized customer experiences that drive growth and compliance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium text-lg px-8 py-5 rounded-full group">
                      Schedule Consultation
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/case-studies">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 text-lg px-8 py-5 rounded-full">
                      View Case Studies
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={200}>
              <div className="relative">
                <img
                  src="/assets/industry-banking_variant_1.jpg"
                  alt="Banking AI Solutions"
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
            <h2 className="text-4xl font-bold mb-10 text-center font-serif text-[#c9a961]">Industry Challenges</h2>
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
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">AI-Powered Solutions</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Tailored AI solutions addressing the unique needs of financial institutions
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
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Use Cases</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Real-world applications delivering measurable results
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
            <h2 className="text-4xl font-bold mb-4 text-center font-serif text-[#c9a961]">Illustrative Industry Impact</h2>
            <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
              Representative ranges based on typical outcomes across similar projects — not guaranteed results or specific client engagements.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { metric: '90%+', label: 'Fraud Detection Accuracy' },
                { metric: '40–60%', label: 'Cost Reduction' },
                { metric: '30–50%', label: 'Faster Processing' },
                { metric: '80%+', label: 'Customer Satisfaction' },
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
        title="Transform Your Financial Services with AI"
        description="Let's discuss how our AI solutions can enhance security, improve customer experience, and drive growth."
        primaryButtonText="Get Started"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
