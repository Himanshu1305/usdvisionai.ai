import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bot, Workflow, Database, Sparkles, Mail, Calendar, FileText, MessageSquare, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Bot,
      title: 'AI Chatbots & Assistants',
      description: 'Intelligent chatbots that handle customer inquiries, bookings, and support 24/7.',
      features: ['24/7 customer support', 'Multi-language support', 'CRM integration', 'Natural conversations'],
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Automate repetitive tasks and business processes with AI-powered workflows.',
      features: ['Process automation', 'Task scheduling', 'Data synchronization', 'Error handling'],
    },
    {
      icon: Mail,
      title: 'Email Automation',
      description: 'AI agents that manage your inbox, draft responses, and handle email workflows.',
      features: ['Email classification', 'Auto-responses', 'Follow-up automation', 'Priority detection'],
    },
    {
      icon: Database,
      title: 'Data Processing',
      description: 'Extract, transform, and analyze data automatically with AI-powered tools.',
      features: ['Document extraction', 'Data validation', 'Report generation', 'Analytics'],
    },
    {
      icon: Calendar,
      title: 'Scheduling & Booking',
      description: 'Automated scheduling systems that handle appointments and bookings.',
      features: ['Calendar management', 'Booking automation', 'Reminder systems', 'Availability sync'],
    },
    {
      icon: MessageSquare,
      title: 'Social Media Management',
      description: 'AI-powered social media posting, engagement, and content generation.',
      features: ['Content scheduling', 'Auto-posting', 'Engagement tracking', 'Response automation'],
    },
    {
      icon: FileText,
      title: 'Document Automation',
      description: 'Automate document creation, processing, and management with AI.',
      features: ['Template generation', 'Data extraction', 'Document classification', 'Version control'],
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: 'Tailored AI solutions designed specifically for your unique business needs.',
      features: ['Custom development', 'API integration', 'Training & support', 'Ongoing optimization'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive AI automation solutions to streamline your business operations
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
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

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-50">
            Let's discuss which automation solutions are right for your business
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
              Schedule a Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}