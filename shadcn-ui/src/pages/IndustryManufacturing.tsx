import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Factory, Wrench, TrendingUp, Shield, CheckCircle2, ArrowRight } from 'lucide-react';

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
      description: 'Monitor equipment health in real-time and predict failures before they occur, cutting unplanned downtime.',
      impact: 'Up to ~40% less downtime',
    },
    {
      icon: Shield,
      title: 'Quality Control AI',
      description: 'Computer vision systems that detect defects with 99%+ accuracy, ensuring consistent product quality.',
      impact: 'Up to ~99% defect detection',
    },
    {
      icon: Factory,
      title: 'Smart Factory Automation',
      description: 'Optimize production processes with AI-driven scheduling, resource allocation, and workflow management.',
      impact: 'Up to ~30% productivity boost',
    },
    {
      icon: TrendingUp,
      title: 'Demand Planning',
      description: 'AI-powered forecasting that optimizes inventory levels and production schedules based on market demand.',
      impact: 'Up to ~25% inventory reduction',
    },
  ];

  const useCases = [
    {
      title: 'Predictive Maintenance',
      description: 'IoT sensors and ML models predict equipment failures 2-4 weeks in advance, enabling proactive maintenance.',
      results: ['Up to ~40% downtime reduction', 'Up to ~30% maintenance cost savings', '2-4 week advance warning'],
    },
    {
      title: 'Visual Inspection',
      description: 'AI-powered computer vision inspects products at high speed with greater accuracy than human inspectors.',
      results: ['99.5% accuracy', '10x faster inspection', 'Zero defect escapes'],
    },
    {
      title: 'Energy Optimization',
      description: 'ML algorithms optimize energy consumption across facilities, reducing costs and environmental impact.',
      results: ['Up to ~20% energy savings', 'Lower carbon footprint', 'Real-time monitoring'],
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

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <Badge className="bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
                  Manufacturing
                </Badge>
                <h1 className="text-5xl font-bold leading-tight font-serif">
                  Build the{' '}
                  <span className="gradient-text">Smart Factory</span>
                </h1>
                <p className="text-xl text-gray-100">
                  Transform manufacturing operations with AI-powered predictive maintenance,
                  quality control, and production optimization for Industry 4.0.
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
                      View Case Studies
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={200}>
              <div className="relative">
                <img
                  src="/assets/industry-manufacturing_variant_1.jpg"
                  alt="Manufacturing AI Solutions"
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
            <h2 className="text-4xl font-bold mb-10 text-center font-serif text-[#c9a961]">Manufacturing Challenges</h2>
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
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">AI Manufacturing Solutions</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Industry 4.0 technologies optimizing every aspect of production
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
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Manufacturing Use Cases</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Proven applications delivering operational excellence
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
            <h2 className="text-4xl font-bold mb-4 text-center font-serif text-[#c9a961]">Illustrative Manufacturing Impact</h2>
            <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
              Representative ranges based on typical outcomes across similar projects — not guaranteed results or specific client engagements.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { metric: '30–40%', label: 'Less Downtime' },
                { metric: '99%+', label: 'Quality Detection' },
                { metric: '20–30%', label: 'Productivity Increase' },
                { metric: '20–25%', label: 'Inventory Reduction' },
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
        title="Ready for Industry 4.0 Transformation?"
        description="Let's discuss how AI can optimize your manufacturing operations and drive competitive advantage."
        primaryButtonText="Schedule Consultation"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
