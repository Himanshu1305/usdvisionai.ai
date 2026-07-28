import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Activity, Users, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

export default function IndustryHealthcare() {
  const challenges = [
    'Patient data fragmentation',
    'Diagnostic accuracy and speed',
    'Resource allocation optimization',
    'Regulatory compliance (HIPAA)',
    'Patient care coordination',
    'Administrative burden',
  ];

  const solutions = [
    {
      icon: Activity,
      title: 'AI Diagnostics',
      description: 'Advanced image analysis and pattern recognition for faster, more accurate diagnoses in radiology, pathology, and more.',
      impact: 'Up to ~25% improved accuracy',
    },
    {
      icon: Heart,
      title: 'Patient Care Optimization',
      description: 'Predictive analytics for patient outcomes, readmission risk, and personalized treatment recommendations.',
      impact: 'Up to ~30% better outcomes',
    },
    {
      icon: Users,
      title: 'Resource Management',
      description: 'Optimize staff scheduling, bed allocation, and equipment utilization with AI-powered forecasting.',
      impact: 'Up to ~40% efficiency gain',
    },
    {
      icon: FileText,
      title: 'Clinical Documentation',
      description: 'Automated medical transcription and documentation that substantially reduces administrative time.',
      impact: 'Up to ~60% time savings',
    },
  ];

  const useCases = [
    {
      title: 'Medical Imaging Analysis',
      description: 'AI-powered analysis of X-rays, MRIs, and CT scans to detect abnormalities and assist radiologists.',
      results: ['95% detection accuracy', '50% faster diagnosis', 'Reduced false negatives'],
    },
    {
      title: 'Predictive Patient Monitoring',
      description: 'Real-time monitoring of patient vitals with early warning systems for deterioration or complications.',
      results: ['Early intervention', '25% fewer complications', 'Improved patient safety'],
    },
    {
      title: 'Drug Discovery',
      description: 'Accelerate drug development with AI-powered molecular analysis and clinical trial optimization.',
      results: ['Faster discovery', 'Up to ~40% cost reduction', 'Higher success rates'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Solutions for Healthcare | USD Vision AI"
        description="AI-powered diagnostics, patient scheduling, and care coordination for hospitals and clinics. USD Vision AI helps healthcare providers deliver better outcomes with less admin overhead."
        keywords="AI healthcare solutions, hospital AI, patient scheduling automation, healthcare AI India, clinical AI tools"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <Badge className="bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
                  Healthcare
                </Badge>
                <h1 className="text-5xl font-bold leading-tight font-serif">
                  AI for{' '}
                  <span className="gradient-text">Better Healthcare</span>
                </h1>
                <p className="text-xl text-gray-100">
                  Enhance patient care, improve diagnostic accuracy, and optimize operations with
                  AI solutions designed for healthcare providers and medical institutions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium text-lg px-8 py-5 rounded-full group">
                      Learn More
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
                  src="/assets/industry-healthcare_variant_1.jpg"
                  alt="Healthcare AI Solutions"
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
            <h2 className="text-4xl font-bold mb-10 text-center font-serif text-[#c9a961]">Healthcare Challenges</h2>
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
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">AI Healthcare Solutions</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Advanced AI technologies improving patient outcomes and operational efficiency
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
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Healthcare Use Cases</h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Transforming patient care with AI-powered solutions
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
            <h2 className="text-4xl font-bold mb-4 text-center font-serif text-[#c9a961]">Illustrative Healthcare Impact</h2>
            <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
              Representative ranges based on typical outcomes across similar projects — not guaranteed results or specific client engagements.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { metric: '20–25%', label: 'Better Patient Outcomes' },
                { metric: '50–60%', label: 'Admin Time Reduction' },
                { metric: '90%+', label: 'Diagnostic Accuracy' },
                { metric: '30–40%', label: 'Efficiency Improvement' },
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
        title="Transform Healthcare with AI"
        description="Let's discuss how our AI solutions can improve patient care and operational efficiency in your organization."
        primaryButtonText="Contact Us"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
