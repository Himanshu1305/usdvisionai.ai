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
import { Workflow, Bot, Zap, GitBranch, Clock, TrendingUp } from 'lucide-react';

export default function AIAutomation() {
  const capabilities = [
    {
      icon: Bot,
      title: 'AI Agents',
      description: 'Deploy autonomous AI agents that handle complex tasks, make decisions, and adapt to changing conditions.',
    },
    {
      icon: Workflow,
      title: 'Process Orchestration',
      description: 'Design and automate end-to-end workflows that span multiple systems and departments.',
    },
    {
      icon: Zap,
      title: 'RPA Integration',
      description: 'Combine traditional RPA with AI capabilities for intelligent automation of repetitive tasks.',
    },
    {
      icon: GitBranch,
      title: 'Process Mining',
      description: 'Analyze existing processes to identify bottlenecks and optimization opportunities.',
    },
    {
      icon: Clock,
      title: '24/7 Operations',
      description: 'Enable round-the-clock automated operations with intelligent monitoring and error handling.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Optimization',
      description: 'Self-learning systems that improve performance over time based on outcomes and feedback.',
    },
  ];

  const benefits = [
    { metric: '70%', label: 'Reduction in Processing Time' },
    { metric: '85%', label: 'Decrease in Manual Errors' },
    { metric: '3x', label: 'Increase in Throughput' },
    { metric: '24/7', label: 'Autonomous Operation' },
  ];

  const useCases = [
    {
      title: 'Invoice Processing Automation',
      description: 'Automatically extract, validate, and process invoices from multiple formats with 99% accuracy.',
      workflow: ['Email Receipt', 'Data Extraction', 'Validation', 'ERP Integration', 'Payment Scheduling'],
    },
    {
      title: 'Customer Onboarding',
      description: 'Streamline KYC verification, document collection, and account setup with AI-powered automation.',
      workflow: ['Document Upload', 'Identity Verification', 'Risk Assessment', 'Account Creation', 'Welcome Email'],
    },
    {
      title: 'Supply Chain Optimization',
      description: 'Automate inventory management, demand forecasting, and supplier coordination.',
      workflow: ['Demand Forecast', 'Inventory Check', 'Auto-Ordering', 'Supplier Notification', 'Tracking'],
    },
  ];

  const faqs = [
    {
      question: 'What types of processes can be automated?',
      answer: 'We can automate virtually any rule-based or data-driven process including invoice processing, customer onboarding, data entry, report generation, email responses, inventory management, and more. The best candidates are repetitive, high-volume tasks that follow consistent patterns.',
    },
    {
      question: 'How long does it take to implement automation?',
      answer: 'Simple automations can be deployed in 2-4 weeks, while complex multi-system workflows typically take 2-3 months. We use an agile approach to deliver quick wins early while building toward comprehensive automation.',
    },
    {
      question: 'Will automation replace our employees?',
      answer: 'Automation augments your workforce rather than replacing it. It handles repetitive tasks, allowing employees to focus on higher-value activities requiring creativity, judgment, and human interaction. Most clients see improved job satisfaction and productivity.',
    },
    {
      question: 'What ROI can we expect?',
      answer: 'Most clients see ROI within 6-12 months. Typical benefits include 60-80% reduction in processing time, 85%+ decrease in errors, and significant cost savings. We provide detailed ROI analysis during the discovery phase.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Automation Services | USD Vision AI"
        description="Deploy intelligent AI automation that runs 24/7. AI agents, process orchestration, RPA integration, and continuous optimisation for businesses in India and globally."
        keywords="AI automation services, AI agents, process orchestration, RPA integration, workflow automation, India AI agency"
      />
      <StructuredData type="Service" data={{
        name: 'AI Automation Services',
        url: 'https://usdvisionai.com/services/ai-automation',
        description: 'Deploy intelligent AI automation that runs 24/7 — AI agents, process orchestration, RPA integration, and workflow optimisation.',
        provider: { '@type': 'Organization', name: 'USD Vision AI LLP', url: 'https://usdvisionai.com' },
        areaServed: 'Worldwide',
        serviceType: 'AI Automation',
      }} />
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usdvisionai.com/services' },
          { '@type': 'ListItem', position: 3, name: 'AI Automation', item: 'https://usdvisionai.com/services/ai-automation' },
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
                    AI Automation & Workflow Optimization
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight font-serif">
                  Automate Operations with{' '}
                  <span className="gradient-text">Intelligent AI Agents</span>
                </h1>
                <p className="text-xl text-gray-200">
                  Deploy autonomous AI workforce that handles complex processes, reduces costs by 70%,
                  and operates 24/7 with self-optimizing capabilities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium">
                      Start Automating
                    </Button>
                  </Link>
                  <Link to="/demo">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961]">
                      See Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={150}>
              <div className="relative">
                <img
                  src="/assets/automation-workflow_variant_1.jpg"
                  alt="AI Automation"
                  className="rounded-2xl shadow-2xl border border-[#c9a961]/20"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">Measurable Impact</h2>
              <p className="text-lg text-gray-200">Real results from automation implementations</p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="luxury-card text-center">
                  <CardContent className="pt-8 pb-6">
                    <div className="text-4xl font-bold text-[#c9a961] mb-2 font-serif">{benefit.metric}</div>
                    <div className="text-sm text-gray-200">{benefit.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Capabilities */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Automation Capabilities</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Comprehensive automation solutions powered by AI and machine learning
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mb-4">
                      <capability.icon className="w-6 h-6 text-[#0f1d33]" />
                    </div>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{capability.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-200">{capability.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Workflow Diagram */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">How It Works</h2>
              <p className="text-xl text-gray-200">End-to-end automation workflow</p>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-5 gap-4">
                {['Process Analysis', 'Workflow Design', 'AI Training', 'Deployment', 'Optimization'].map((step, index) => (
                  <div key={index} className="relative">
                    <Card className="luxury-card text-center h-full">
                      <CardContent className="pt-6 pb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-full flex items-center justify-center text-[#0f1d33] font-bold mx-auto mb-3">
                          {index + 1}
                        </div>
                        <div className="font-semibold text-sm text-white">{step}</div>
                      </CardContent>
                    </Card>
                    {index < 4 && (
                      <div className="hidden md:block absolute top-1/2 -right-2 transform translate-x-1/2 -translate-y-1/2">
                        <div className="text-[#c9a961] text-2xl">→</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Use Cases */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Automation Use Cases</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Real-world applications delivering immediate business value
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-200">{useCase.description}</p>
                    <div className="pt-4 border-t border-[#c9a961]/20">
                      <div className="text-sm font-semibold mb-3 text-[#c9a961]">Workflow Steps:</div>
                      <div className="space-y-2">
                        {useCase.workflow.map((step, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <div className="w-6 h-6 rounded-full bg-[#c9a961]/20 text-[#c9a961] flex items-center justify-center text-xs font-bold mr-2">
                              {idx + 1}
                            </div>
                            <span className="text-gray-200">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* How We Build It */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">How We Build It</h2>
            </div>
            <Card className="luxury-card">
              <CardContent className="p-8">
                <p className="text-gray-200 leading-relaxed">
                  Our automation workflows are built on <strong className="text-white">n8n</strong> and <strong className="text-white">Make</strong> for orchestration, with
                  <strong className="text-white"> LangChain</strong> powering any decision-making agents that need to reason over context.
                  Document extraction pipelines use LLM-based parsing (Anthropic's Claude models or OpenAI's frontier models) for unstructured inputs.
                  We connect to your existing CRM, ERP, or ticketing system via REST APIs or native connectors, and
                  surface audit logs and monitoring through <strong className="text-white">Airtable</strong> or custom dashboards. All credentials
                  are stored in environment-level secrets — never hardcoded.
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
        title="Ready to Automate Your Operations?"
        description="Let's identify your automation opportunities and create a roadmap for intelligent process optimization."
        primaryButtonText="Get Started"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
