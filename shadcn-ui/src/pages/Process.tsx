import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageSquare, Lightbulb, Code, Rocket, Users, ArrowRight } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Initial Consultation',
      description: 'We start with a deep-dive conversation to understand your business, pain points, and goals. Our AI consultants work closely with your team to identify inefficiencies and uncover automation opportunities that deliver immediate ROI.',
      details: [
        'Free 30-minute discovery call',
        'Business process analysis',
        'Pain point identification',
        'Opportunity assessment',
        'Custom roadmap creation',
      ],
      duration: '1-2 days',
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Custom Solution Design',
      description: 'Our dedicated team of AI experts architects a tailored solution designed around your unique processes—not generic templates. We design systems that scale with your business and integrate seamlessly with your existing tech stack.',
      details: [
        'Custom system architecture',
        'Technology stack selection',
        'Integration planning',
        'Scalability design',
        'Security & compliance review',
      ],
      duration: '3-5 days',
    },
    {
      number: '03',
      icon: Code,
      title: 'Development & Testing',
      description: 'We build and rigorously test your AI systems in a controlled environment. Every automation is stress-tested to ensure reliability, accuracy, and performance before deployment.',
      details: [
        'Custom development',
        'Quality assurance testing',
        'Performance optimization',
        'Error handling setup',
        'User acceptance testing',
      ],
      duration: '1-3 weeks',
    },
    {
      number: '04',
      icon: Rocket,
      title: 'Implementation & Deployment',
      description: 'We deploy your AI systems with zero disruption to your operations. Our team handles all technical aspects, ensuring smooth integration and immediate functionality.',
      details: [
        'Seamless deployment',
        'System integration',
        'Data migration (if needed)',
        'Performance monitoring',
        'Launch support',
      ],
      duration: '2-3 days',
    },
    {
      number: '05',
      icon: Users,
      title: 'Training & Enablement',
      description: 'We empower your team to confidently use and manage the new AI systems. Comprehensive training ensures everyone understands how to leverage the tools for maximum impact.',
      details: [
        'Hands-on training sessions',
        'Documentation & guides',
        'Best practices workshop',
        'Q&A support',
        'Ongoing assistance',
      ],
      duration: '1-2 days',
    },
  ];

  const benefits = [
    'No long-term contracts—project-based engagement',
    'Transparent pricing with no hidden fees',
    'Dedicated project manager throughout',
    'Regular progress updates and demos',
    'Post-launch support included',
    '30-day satisfaction guarantee',
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Your Journey to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Transformation
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven, transparent process that takes you from consultation to deployment—with your success as the only metric that matters.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <Card key={index} className="border-2 hover:border-blue-200 transition-all duration-300">
                <CardContent className="p-8 md:p-12">
                  <div className="grid md:grid-cols-[auto,1fr] gap-8">
                    {/* Left: Number & Icon */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                        <span className="text-3xl font-bold text-white">{step.number}</span>
                      </div>
                      <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-blue-600" />
                      </div>
                    </div>

                    {/* Right: Content */}
                    <div>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="text-3xl font-bold mb-2 md:mb-0">{step.title}</h3>
                        <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full w-fit">
                          {step.duration}
                        </span>
                      </div>
                      
                      <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                        {step.description}
                      </p>

                      <div className="bg-gray-50 rounded-xl p-6">
                        <h4 className="font-semibold mb-3 text-gray-900">What's Included:</h4>
                        <ul className="space-y-2">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Overview */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Typical Project Timeline</h2>
          <p className="text-xl text-gray-600 mb-12">
            From first conversation to fully deployed AI systems
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-2">2-4</div>
                <div className="text-gray-600">Weeks Average</div>
                <div className="text-sm text-gray-500 mt-2">For standard projects</div>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-2">4-8</div>
                <div className="text-gray-600">Weeks Complex</div>
                <div className="text-sm text-gray-500 mt-2">For enterprise solutions</div>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600">Support</div>
                <div className="text-sm text-gray-500 mt-2">Post-launch assistance</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Our Process Works */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-center mb-12">Why Our Process Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm border-2 border-gray-100">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12">What Makes Us Different</h2>
          <div className="space-y-6">
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-3">No Tech Background Required</h3>
                <p className="text-gray-600 text-lg">
                  We guide you through everything in plain English. No jargon, no confusion—just clear communication and measurable results.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-3">Built for Your Business, Not Templates</h3>
                <p className="text-gray-600 text-lg">
                  Every solution is custom-designed around your specific processes, challenges, and goals. We don't force you to adapt to generic systems.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-3">Results-Focused Partnership</h3>
                <p className="text-gray-600 text-lg">
                  We measure success by the time you save and the profit you gain—not by how many AI models we deploy. Your ROI is our north star.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0">
            <CardContent className="p-12 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Start Your Transformation?
              </h2>
              <p className="text-xl mb-8 text-blue-50">
                Book a free consultation and let's map out your path to AI-powered growth.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
                  Schedule Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}