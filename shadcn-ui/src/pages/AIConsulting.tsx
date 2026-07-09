import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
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
      <StructuredData type="Service" data={{
        name: 'AI Consulting Services',
        url: 'https://usdvisionai.com/services/ai-consulting',
        description: 'Expert AI strategy, architecture design, and technology selection — from AI roadmap to live deployment.',
        provider: { '@type': 'Organization', name: 'USD Vision AI LLP', url: 'https://usdvisionai.com' },
        areaServed: 'Worldwide',
        serviceType: 'AI Consulting',
      }} />
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usdvisionai.com/services' },
          { '@type': 'ListItem', position: 3, name: 'AI Consulting', item: 'https://usdvisionai.com/services/ai-consulting' },
        ],
      }} />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-[#c9a961]/10 text-[#c9a961] border border-[#c9a961]/30 rounded-full text-sm font-medium">
                    AI Consulting & Strategy
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight font-serif">
                  Navigate Your AI Journey with{' '}
                  <span className="gradient-text">Expert Guidance</span>
                </h1>
                <p className="text-xl text-gray-200">
                  Transform your organization with strategic AI consulting that aligns technology
                  investments with business goals and delivers measurable results.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium">
                      Schedule Consultation
                    </Button>
                  </Link>
                  <Link to="/case-studies">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961]">
                      View Case Studies
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={150}>
              <div className="relative">
                <img
                  src="/assets/consulting-strategy_variant_1.jpg"
                  alt="AI Consulting"
                  className="rounded-2xl shadow-2xl border border-[#c9a961]/20"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Services */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Consulting Services</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Comprehensive advisory services to guide your AI transformation
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-[#0f1d33]" />
                    </div>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-200">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Approach */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Our Approach</h2>
              <p className="text-xl text-gray-200">Proven methodology for successful AI transformation</p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {approach.map((phase, index) => (
                  <Card key={index} className="luxury-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center text-[#0f1d33] font-bold text-xl flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-xl font-semibold font-serif text-white">{phase.phase}</h3>
                            <span className="text-sm text-[#c9a961]">{phase.duration}</span>
                          </div>
                          <p className="text-gray-200">{phase.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Deliverables */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">What You'll Receive</h2>
              <p className="text-lg text-gray-200">Comprehensive deliverables to guide your AI journey</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {deliverables.map((item, index) => (
                <div key={index} className="flex items-center bg-[#0a1628]/60 border border-[#c9a961]/20 p-4 rounded-lg hover:border-[#c9a961]/40 transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-[#0f1d33] text-sm font-bold">✓</span>
                  </div>
                  <span className="font-medium text-sm text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Value Proposition */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">Why Choose Our Consulting?</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Industry Expertise',
                  description: 'Deep domain knowledge across multiple industries combined with hands-on AI implementation expertise.',
                },
                {
                  title: 'Outcome Focused',
                  description: 'We measure success by your results—time saved, costs reduced, revenue generated—not by lines of code shipped.',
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
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-lg font-serif text-[#c9a961]">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-200">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* How We Approach Consulting */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">How We Approach Consulting</h2>
            </div>
            <Card className="luxury-card">
              <CardContent className="p-8">
                <p className="text-gray-200 leading-relaxed">
                  Our consulting engagements start with a structured process audit — we map your existing
                  workflows, data flows, and tooling before recommending anything. Technology selection is
                  always use-case driven: we evaluate <strong className="text-white">Anthropic's Claude</strong>, <strong className="text-white">OpenAI's frontier models</strong>, and open-source alternatives
                  based on latency, cost, and data-sensitivity requirements. We design integration architecture
                  around tools you already own — <strong className="text-white">n8n</strong>, <strong className="text-white">Make</strong>, <strong className="text-white">Supabase</strong>, or direct APIs — and
                  document every decision so your team owns the implementation, not just the vendor.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* FAQ */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-center font-serif text-[#c9a961]">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-[#c9a961]/20 rounded-lg px-6 bg-[#0a1628]/40">
                  <AccordionTrigger className="text-left font-semibold text-white hover:text-[#c9a961]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-200">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </FadeInSection>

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
