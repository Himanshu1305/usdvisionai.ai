import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Users, Lightbulb, Shield, BookOpen, Target, TrendingUp } from 'lucide-react';

export default function AIConsulting() {
  const services = [
    {
      icon: Lightbulb,
      title: 'AI Strategy & Roadmap',
      description: 'Develop comprehensive AI strategies aligned with your business objectives and market opportunities.',
    },
    {
      icon: Target,
      title: 'Architecture Design',
      description: 'Design scalable, secure AI architectures that integrate seamlessly with your existing infrastructure.',
    },
    {
      icon: Shield,
      title: 'Governance & Security',
      description: 'Establish AI governance frameworks, ethical guidelines, and security protocols for responsible AI use.',
    },
    {
      icon: BookOpen,
      title: 'Training & Workshops',
      description: 'Upskill your team with hands-on training programs covering AI fundamentals to advanced implementation.',
    },
    {
      icon: Users,
      title: 'Change Management',
      description: 'Guide organizational transformation with change management strategies for successful AI adoption.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Optimization',
      description: 'Continuously assess and optimize AI systems for maximum ROI and business impact.',
    },
  ];

  const approach = [
    {
      phase: 'Assessment',
      description: 'Evaluate current state, identify opportunities, and define success metrics.',
      duration: '2-4 weeks',
    },
    {
      phase: 'Strategy',
      description: 'Develop AI roadmap, prioritize use cases, and create implementation plan.',
      duration: '4-6 weeks',
    },
    {
      phase: 'Implementation',
      description: 'Execute pilot projects, validate approach, and refine based on results.',
      duration: '8-12 weeks',
    },
    {
      phase: 'Scale',
      description: 'Roll out across organization, establish governance, and measure impact.',
      duration: 'Ongoing',
    },
  ];

  const deliverables = [
    'AI Strategy Document',
    'Technology Roadmap',
    'Architecture Blueprints',
    'Governance Framework',
    'Implementation Plan',
    'Training Materials',
    'ROI Analysis',
    'Risk Assessment',
  ];

  const faqs = [
    {
      question: 'How do you assess our AI readiness?',
      answer: 'We conduct a comprehensive assessment covering data infrastructure, technical capabilities, organizational culture, existing processes, and strategic goals. This includes stakeholder interviews, system audits, and gap analysis to identify opportunities and challenges.',
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'We have deep expertise across financial services, healthcare, retail, manufacturing, and technology sectors. Our consultants bring industry-specific knowledge combined with AI expertise to deliver tailored solutions that address your unique challenges.',
    },
    {
      question: 'How long does a typical consulting engagement last?',
      answer: 'Engagements vary based on scope. A strategic assessment takes 4-8 weeks, full strategy development 3-4 months, and implementation support can extend 6-12 months. We offer flexible engagement models from project-based to ongoing advisory.',
    },
    {
      question: 'Do you provide hands-on implementation support?',
      answer: 'Yes, we offer end-to-end support from strategy through implementation. Our team can work alongside your developers, manage vendor relationships, and provide technical guidance throughout the deployment process.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Consulting Services | USD Vision AI"
        description="Expert AI strategy, architecture design, and technology selection for your business. USD Vision AI's consultants guide you from AI roadmap to live deployment — Hyderabad, India."
        keywords="AI consulting, AI strategy, AI roadmap, AI architecture, AI advisory India, AI consultants Hyderabad"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  AI Consulting & Strategy
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                Navigate Your AI Journey with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Expert Guidance
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Transform your organization with strategic AI consulting that aligns technology 
                investments with business goals and delivers measurable results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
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
                src="/assets/consulting-strategy_variant_1.jpg"
                alt="AI Consulting"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Consulting Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive advisory services to guide your AI transformation
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Approach</h2>
            <p className="text-xl text-gray-600">Proven methodology for successful AI transformation</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {approach.map((phase, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-semibold">{phase.phase}</h3>
                          <span className="text-sm text-gray-500">{phase.duration}</span>
                        </div>
                        <p className="text-gray-600">{phase.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What You'll Receive</h2>
            <p className="text-lg text-gray-600">Comprehensive deliverables to guide your AI journey</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {deliverables.map((item, index) => (
              <div key={index} className="flex items-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Consulting?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Industry Expertise',
                description: 'Deep domain knowledge across multiple industries combined with cutting-edge AI expertise.',
              },
              {
                title: 'Proven Track Record',
                description: '100+ successful AI transformations with measurable ROI and business impact.',
              },
              {
                title: 'Vendor Neutral',
                description: 'Unbiased recommendations focused on your needs, not vendor partnerships.',
              },
              {
                title: 'End-to-End Support',
                description: 'From strategy through implementation and beyond, we\'re with you every step.',
              },
            ].map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 bg-white">
                <div className="text-sm font-semibold text-blue-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">Enterprise AI Transformation</h3>
                <p className="text-gray-600 mb-6">
                  Guided a Fortune 500 company through comprehensive AI transformation, 
                  developing strategy, governance framework, and implementation roadmap.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Fragmented AI initiatives with no clear strategy or governance</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">Comprehensive AI strategy with governance framework and pilot programs</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white flex flex-col justify-center">
                <h4 className="text-lg font-semibold mb-6">Results</h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">$15M</div>
                    <div className="text-sm text-blue-100">Annual Cost Savings</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">12</div>
                    <div className="text-sm text-blue-100">AI Projects Launched</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">85%</div>
                    <div className="text-sm text-blue-100">Employee AI Adoption</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-white">
                <AccordionTrigger className="text-left font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Start Your AI Transformation?"
        description="Let's discuss your goals and create a strategic roadmap for successful AI adoption."
        primaryButtonText="Book Consultation"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}