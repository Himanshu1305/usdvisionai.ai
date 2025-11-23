import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Code2, Workflow, BarChart3, Sparkles, Users, ArrowRight } from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      icon: Code2,
      title: 'AI Software Development',
      description: 'Build intelligent, scalable applications powered by cutting-edge AI and machine learning capabilities.',
      features: ['Custom AI Solutions', 'LLM Integration', 'Model Fine-tuning', 'API Development', 'Cloud Deployment'],
      link: '/solutions/software-development',
      image: '/assets/hero-ai-network_variant_1.jpg',
    },
    {
      icon: Workflow,
      title: 'AI Automation & Workflow Optimization',
      description: 'Automate complex business processes with AI agents and intelligent workflow orchestration.',
      features: ['AI Agents', 'RPA Integration', 'Process Mining', 'Autonomous Operations', 'Workflow Optimization'],
      link: '/solutions/automation',
      image: '/assets/automation-workflow.jpg',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & Business Intelligence',
      description: 'Transform raw data into actionable insights with AI-powered analytics and real-time visualization.',
      features: ['Predictive Analytics', 'Real-time Dashboards', 'Data Pipelines', 'ML Models', 'Custom Reports'],
      link: '/solutions/analytics',
      image: '/assets/analytics-dashboard.jpg',
    },
    {
      icon: Sparkles,
      title: 'AI Content & Media Studio',
      description: 'Generate high-quality content at scale with AI-powered creative production and automation.',
      features: ['AI Video Generation', 'Social Media Content', 'Brand Campaigns', 'Creative Automation', 'Content Strategy'],
      link: '/solutions/content-studio',
      image: '/assets/content-studio.jpg',
    },
    {
      icon: Users,
      title: 'AI Consulting & Strategy',
      description: 'Navigate your AI transformation journey with expert guidance, strategic planning, and best practices.',
      features: ['AI Strategy', 'Architecture Design', 'Governance Framework', 'Training Programs', 'Change Management'],
      link: '/solutions/consulting',
      image: '/assets/consulting-strategy.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            AI Solutions for{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Every Business Need
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI services designed to automate operations, optimize workflows, 
            and unlock the full potential of your data
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto space-y-16">
          {solutions.map((solution, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-6">
                    <solution.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-3xl mb-3">{solution.title}</CardTitle>
                    <CardDescription className="text-lg">{solution.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Key Capabilities:</h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {solution.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <span className="text-blue-600 mr-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link to={solution.link}>
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Not Sure Which Solution Fits Your Needs?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our AI experts to discuss your specific requirements and find the perfect solution.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}