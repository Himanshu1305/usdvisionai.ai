import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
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
    { metric: '$2M+', label: 'Average Annual Savings' },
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
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  AI Automation & Workflow Optimization
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                Automate Operations with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Intelligent AI Agents
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Deploy autonomous AI workforce that handles complex processes, reduces costs by 70%, 
                and operates 24/7 with self-optimizing capabilities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Start Automating
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button size="lg" variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50">
                    See Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/automation-workflow_variant_1.jpg"
                alt="AI Automation"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Measurable Impact</h2>
            <p className="text-lg text-gray-600">Real results from automation implementations</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-purple-600 mb-2">{benefit.metric}</div>
                  <div className="text-sm text-gray-600">{benefit.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Automation Capabilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive automation solutions powered by AI and machine learning
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <capability.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl">{capability.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{capability.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Diagram */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">End-to-end automation workflow</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-5 gap-4">
              {['Process Analysis', 'Workflow Design', 'AI Training', 'Deployment', 'Optimization'].map((step, index) => (
                <div key={index} className="relative">
                  <Card className="text-center h-full">
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-3">
                        {index + 1}
                      </div>
                      <div className="font-semibold text-sm">{step}</div>
                    </CardContent>
                  </Card>
                  {index < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 transform translate-x-1/2 -translate-y-1/2">
                      <div className="text-purple-600 text-2xl">→</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Automation Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world applications delivering immediate business value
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
                    <div className="text-sm font-semibold mb-3">Workflow Steps:</div>
                    <div className="space-y-2">
                      {useCase.workflow.map((step, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold mr-2">
                            {idx + 1}
                          </div>
                          <span className="text-gray-600">{step}</span>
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

      {/* Case Study */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 bg-white">
                <div className="text-sm font-semibold text-purple-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">RetailMax Automation</h3>
                <p className="text-gray-600 mb-6">
                  Automated inventory management and order processing for a national retail chain, 
                  handling 50,000+ daily transactions across 200+ locations.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Manual inventory tracking causing stockouts and overstock issues</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">AI-powered demand forecasting with automated replenishment</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-8 text-white flex flex-col justify-center">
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

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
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
        title="Ready to Automate Your Operations?"
        description="Let's identify your automation opportunities and create a roadmap for intelligent process optimization."
        primaryButtonText="Get Started"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}