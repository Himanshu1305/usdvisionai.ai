import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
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
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  AI Software Development
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                Build Intelligent Applications with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Production-Grade AI
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Transform your business with custom AI-powered applications that automate processes, 
                enhance decision-making, and deliver exceptional user experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Start Your Project
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                    View Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/hero-ai-network_variant_2.jpg"
                alt="AI Software Development"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 text-center">The Challenge</h2>
          <p className="text-lg text-gray-600 mb-8">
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
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">{item.stat}</div>
                  <div className="text-sm text-gray-600">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Approach */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Solution</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We deliver production-ready AI applications using proven methodologies, modern tech stacks, 
              and best practices that ensure scalability and maintainability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <capability.icon className="w-6 h-6 text-blue-600" />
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

      {/* Tech Stack */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
            <p className="text-lg text-gray-600">
              A battle-tested stack for building robust, production-ready AI applications
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="font-medium text-gray-700">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world applications delivering measurable business impact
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
                    <div className="text-sm font-semibold text-blue-600">{useCase.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-4xl">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 bg-white">
                <div className="text-sm font-semibold text-blue-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">FinTech AI Platform</h3>
                <p className="text-gray-600 mb-6">
                  Developed an AI-powered fraud detection system for a leading financial institution, 
                  processing 1M+ transactions daily with real-time risk assessment.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Manual fraud review causing delays and $2M annual losses</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">ML-powered real-time fraud detection with 94% accuracy</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white flex flex-col justify-center">
                <h4 className="text-lg font-semibold mb-6">Results</h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">94%</div>
                    <div className="text-sm text-blue-100">Fraud Detection Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">60%</div>
                    <div className="text-sm text-blue-100">Cost Reduction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">2.5x</div>
                    <div className="text-sm text-blue-100">Faster Processing</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* How We Build It */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">How We Build It</h2>
          </div>
          <Card>
            <CardContent className="p-8">
              <p className="text-gray-600 leading-relaxed">
                We build AI applications in Python using <strong>FastAPI</strong> for the backend layer and
                <strong> LangChain</strong> for LLM orchestration, retrieval-augmented generation (RAG), and
                multi-step agent chains. LLM calls route to <strong>Anthropic's Claude models</strong> (via the Anthropic SDK) or
                <strong>OpenAI's frontier models</strong> (OpenAI API) depending on the task. Vector stores use <strong>Supabase pgvector</strong>
                or Pinecone for semantic search. Applications are containerised with Docker, deployed to AWS or
                GCP, and instrumented with structured logging so you can audit every model call in production.
                We hand over full source code, infrastructure-as-code (Terraform), and runbooks.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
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
        title="Ready to Build Your AI Application?"
        description="Let's discuss your requirements and create a custom solution that drives real business value."
        primaryButtonText="Schedule Consultation"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}