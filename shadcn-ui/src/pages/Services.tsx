import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bot, Workflow, Mail, MessageSquare, Calendar, FileText, Database, Sparkles, Brain, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Bot,
      title: 'Intelligent AI Chatbots',
      description: 'Transform customer interactions with AI assistants that understand context, answer questions, and handle inquiries 24/7—so your team can focus on complex issues.',
      features: ['24/7 customer engagement', 'Multi-language support', 'CRM integration', 'Natural conversations', 'Lead qualification'],
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Eliminate bottlenecks and manual handoffs. We build intelligent workflows that move data, trigger actions, and keep your operations running smoothly.',
      features: ['End-to-end automation', 'Cross-platform integration', 'Error handling & alerts', 'Custom triggers', 'Process optimization'],
    },
    {
      icon: Mail,
      title: 'Email Intelligence',
      description: 'Let AI manage your inbox—categorize messages, draft responses in your voice, and ensure nothing important slips through the cracks.',
      features: ['Smart categorization', 'Auto-draft responses', 'Priority detection', 'Follow-up automation', 'Sentiment analysis'],
    },
    {
      icon: Brain,
      title: 'AI Training & Enablement',
      description: 'Empower your team to leverage AI confidently. We provide hands-on training with tools like ChatGPT, Perplexity, Make, n8n, and more—no tech background required.',
      features: ['Hands-on workshops', 'Tool-specific training', 'Best practices', 'Ongoing support', 'Custom playbooks'],
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Automate appointment booking, calendar management, and reminders. Free your team from the back-and-forth of scheduling.',
      features: ['Automated booking', 'Calendar sync', 'Smart reminders', 'Availability management', 'Multi-timezone support'],
    },
    {
      icon: MessageSquare,
      title: 'Social Media Automation',
      description: 'Maintain consistent social presence without the daily grind. AI-powered content scheduling, engagement tracking, and response automation.',
      features: ['Content scheduling', 'Auto-posting', 'Engagement analytics', 'Response automation', 'Multi-platform support'],
    },
    {
      icon: FileText,
      title: 'Document Intelligence',
      description: 'Extract data from invoices, contracts, and forms automatically. Transform unstructured documents into actionable data.',
      features: ['Data extraction', 'Document classification', 'Template generation', 'Version control', 'Compliance tracking'],
    },
    {
      icon: Database,
      title: 'Data Transformation',
      description: 'Turn raw data into insights. We build pipelines that clean, transform, and analyze your data—delivering actionable intelligence.',
      features: ['Data cleaning', 'ETL pipelines', 'Real-time analytics', 'Custom dashboards', 'Predictive insights'],
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: 'Every business is unique. We design and build bespoke AI systems tailored to your specific processes, challenges, and goals.',
      features: ['Custom development', 'API integration', 'Scalable architecture', 'Ongoing optimization', 'Dedicated support'],
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="AI Automation Services - USD VISION AI"
        description="Transform your operations with intelligent AI solutions. From chatbots to workflow automation, we build systems that save time, reduce costs, and unlock growth."
        keywords="AI automation services, AI chatbots, workflow automation, email automation, AI training, custom AI solutions, business process automation"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
            Transform Your Operations With{' '}
            <span className="gradient-text">
              AI-Driven Solutions
            </span>
          </h1>
          <p className="text-xl text-gray-400">
            We build intelligent systems that save time, reduce costs, and unlock growth—so you can focus on what matters most.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="luxury-card">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-[#c9a961]/20">
                    <service.icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-[#c9a961] font-serif">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-400">
                        <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">Why Choose USD VISION AI?</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold text-[#c9a961] mb-2">60%</div>
              <p className="text-gray-400">Average cost reduction</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#c9a961] mb-2">20+</div>
              <p className="text-gray-400">Hours saved per week</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#c9a961] mb-2">24/7</div>
              <p className="text-gray-400">Automated operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="luxury-card border-[#c9a961]/30">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">
                Let's Make You More Profitable
              </h2>
              <p className="text-xl mb-8 text-gray-400">
                We're in the business of transforming yours. Schedule a consultation to explore what's possible.
              </p>
              <Link to="/contact">
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full">
                  Start Your Transformation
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