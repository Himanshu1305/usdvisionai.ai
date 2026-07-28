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
import { Code2, Cpu, Cloud, Zap, Shield, Layers } from 'lucide-react';

export default function AISoftwareDevelopment() {
  const capabilities = [
    {
      icon: Code2,
      title: 'Custom AI Applications',
      description: 'Build bespoke AI-powered applications tailored to your specific business requirements and workflows.',
    },
    {
      icon: Cpu,
      title: 'LLM Integration',
      description: 'Integrate frontier models from OpenAI, Anthropic, and Google — or fine-tune open-source models on your proprietary data via Hugging Face.',
    },
    {
      icon: Cloud,
      title: 'Cloud-Native Architecture',
      description: 'Deploy scalable, resilient applications on AWS, Azure, or Google Cloud with best practices.',
    },
    {
      icon: Zap,
      title: 'API Development',
      description: 'Create robust, well-documented APIs for seamless integration with existing systems.',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security practices aligned with SOC 2, GDPR, and industry-specific security frameworks.',
    },
    {
      icon: Layers,
      title: 'Model Fine-tuning',
      description: 'Optimize pre-trained models with your proprietary data for superior performance.',
    },
  ];

  const techStack = [
    'Python', 'TensorFlow', 'PyTorch', 'LangChain', 'OpenAI API',
    'Hugging Face', 'FastAPI', 'Docker', 'Kubernetes', 'AWS/Azure/GCP',
  ];

  const useCases = [
    {
      title: 'Intelligent Document Processing',
      description: 'Automate extraction and analysis of data from invoices, contracts, and forms with 99%+ accuracy.',
      impact: '80% reduction in manual processing time',
    },
    {
      title: 'Conversational AI Assistants',
      description: 'Deploy smart chatbots and virtual assistants that understand context and provide accurate responses.',
      impact: '24/7 customer support with 95% resolution rate',
    },
    {
      title: 'Predictive Maintenance Systems',
      description: 'Monitor equipment health and predict failures before they occur using ML algorithms.',
      impact: '40% reduction in downtime costs',
    },
  ];

  const faqs = [
    {
      question: 'How long does it take to develop a custom AI application?',
      answer: 'Development timelines vary based on complexity. A simple AI integration can take 4-6 weeks, while a comprehensive custom solution typically requires 3-6 months. We use agile methodology to deliver incremental value throughout the project.',
    },
    {
      question: 'Can you integrate with our existing systems?',
      answer: 'Yes, we specialize in seamless integration with existing infrastructure. We work with REST APIs, databases, legacy systems, and modern cloud platforms to ensure smooth data flow and minimal disruption.',
    },
    {
      question: 'What kind of support do you provide after deployment?',
      answer: 'We offer comprehensive post-deployment support including monitoring, maintenance, updates, and optimization. Our support packages range from business hours coverage to 24/7 enterprise support with guaranteed SLAs.',
    },
    {
      question: 'How do you ensure data security and privacy?',
      answer: 'We implement industry-standard security practices including encryption at rest and in transit, role-based access control, and regular security audits. Our practices are aligned with GDPR, SOC 2, and other relevant security frameworks.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Software Development | USD Vision AI"
        description="Custom AI applications, LLM integrations, and production-ready AI platforms built by USD Vision AI. Frontier models from OpenAI, Anthropic, and Google — we build AI software that solves real business problems."
        keywords="AI software development, custom AI apps, LLM integration, AI platform development, generative AI development India"
      />
      <StructuredData type="Service" data={{
        name: 'AI Software Development',
        url: 'https://usdvisionai.com/services/ai-software-development',
        description: 'Custom AI applications, LLM integrations, and production-ready AI platforms using frontier models from OpenAI, Anthropic, and Google.',
        provider: { '@type': 'Organization', name: 'USD Vision AI LLP', url: 'https://usdvisionai.com' },
        areaServed: 'Worldwide',
        serviceType: 'AI Software Development',
      }} />
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usdvisionai.com/services' },
          { '@type': 'ListItem', position: 3, name: 'AI Software Development', item: 'https://usdvisionai.com/services/ai-software-development' },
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
                    AI Software Development
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight font-serif">
                  Build Intelligent Applications with{' '}
                  <span className="gradient-text">Production-Grade AI</span>
                </h1>
                <p className="text-xl text-gray-200">
                  Transform your business with custom AI-powered applications that automate processes,
                  enhance decision-making, and deliver exceptional user experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium">
                      Start Your Project
                    </Button>
                  </Link>
                  <Link to="/demo">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961]">
                      View Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={150}>
              <div className="relative">
                <img
                  src="/assets/hero-ai-network_variant_2.jpg"
                  alt="AI Software Development"
                  className="rounded-2xl shadow-2xl border border-[#c9a961]/20"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-center font-serif text-[#c9a961]">The Challenge</h2>
            <p className="text-lg text-gray-200 mb-8">
              Traditional software development struggles to keep pace with the rapid evolution of AI technologies.
              Businesses face challenges in integrating AI capabilities, managing complex ML models, and scaling
              intelligent applications across their organization. Manual processes remain slow and error-prone,
              while competitors leverage AI to gain significant advantages.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { stat: '70%', label: 'of AI projects fail to scale' },
                { stat: '6-12 months', label: 'average time to deploy AI' },
                { stat: '$500K+', label: 'typical AI project cost' },
              ].map((item, index) => (
                <Card key={index} className="luxury-card">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold text-red-400 mb-2 font-serif">{item.stat}</div>
                    <div className="text-sm text-gray-200">{item.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Solution Approach */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Our Solution</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                We deliver production-ready AI applications using proven methodologies, modern tech stacks,
                and best practices that ensure scalability and maintainability.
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

      {/* Tech Stack */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">Technology Stack</h2>
              <p className="text-lg text-gray-200">
                A battle-tested stack for building robust, production-ready AI applications
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {techStack.map((tech) => (
                <div
                  key={tech}
                  className="px-6 py-3 bg-[#0a1628]/60 border border-[#c9a961]/20 rounded-lg hover:border-[#c9a961]/50 transition-colors"
                >
                  <span className="font-medium text-[#c9a961]">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Use Cases */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Use Cases</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Real-world applications delivering measurable business impact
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
                      <div className="text-sm font-semibold text-[#c9a961]">{useCase.impact}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Case Study */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8">
                  <div className="text-sm font-semibold text-[#c9a961] mb-2">ILLUSTRATIVE SCENARIO</div>
                  <h3 className="text-2xl font-bold mb-4 font-serif text-white">Fraud Detection for Financial Services</h3>
                  <p className="text-gray-200 mb-6">
                    A representative build: an AI-powered fraud detection system for a financial-services
                    scenario, scoring high transaction volumes in real time for risk.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-[#c9a961] mb-1">Challenge</div>
                      <p className="text-sm text-gray-200">Manual fraud review causing delays and costly losses</p>
                    </div>
                    <div>
                      <div className="text-sm text-[#c9a961] mb-1">Solution</div>
                      <p className="text-sm text-gray-200">ML-powered real-time fraud detection with a human review step for edge cases</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] p-8 text-[#0f1d33] flex flex-col justify-center">
                  <h4 className="text-lg font-semibold mb-6 font-serif">Results</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-bold">90%+</div>
                      <div className="text-sm opacity-80">Typical Fraud Detection Rate</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">40–60%</div>
                      <div className="text-sm opacity-80">Review Cost Reduction</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">2–3x</div>
                      <div className="text-sm opacity-80">Faster Processing</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <p className="text-center text-xs text-gray-500 mt-6">
              Illustrative scenario based on typical outcomes — not a specific client engagement.
            </p>
          </div>
        </section>
      </FadeInSection>

      {/* How We Build It */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">How We Build It</h2>
            </div>
            <Card className="luxury-card">
              <CardContent className="p-8">
                <p className="text-gray-200 leading-relaxed">
                  We build AI applications in Python using <strong className="text-white">FastAPI</strong> for the backend layer and
                  <strong className="text-white"> LangChain</strong> for LLM orchestration, retrieval-augmented generation (RAG), and
                  multi-step agent chains. LLM calls route to <strong className="text-white">Anthropic's Claude models</strong> (via the Anthropic SDK) or
                  <strong className="text-white"> OpenAI's frontier models</strong> (OpenAI API) depending on the task. Vector stores use <strong className="text-white">Supabase pgvector</strong>
                  or Pinecone for semantic search. Applications are containerised with Docker, deployed to AWS or
                  GCP, and instrumented with structured logging so you can audit every model call in production.
                  We hand over full source code, infrastructure-as-code (Terraform), and runbooks.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* FAQ Section */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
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
        title="Ready to Build Your AI Application?"
        description="Let's discuss your requirements and create a custom solution that drives real business value."
        primaryButtonText="Schedule Consultation"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
