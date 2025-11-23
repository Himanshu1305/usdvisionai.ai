import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import IndustryCard from '@/components/IndustryCard';
import CaseStudyCard from '@/components/CaseStudyCard';
import ProcessTimeline from '@/components/ProcessTimeline';
import TrustBadges from '@/components/TrustBadges';
import { Code2, Workflow, BarChart3, Sparkles, Users, ArrowRight } from 'lucide-react';

export default function Index() {
  const services = [
    {
      icon: Code2,
      title: 'AI Software Development',
      description: 'Build intelligent applications with cutting-edge AI capabilities and seamless integrations.',
      features: ['Custom AI Solutions', 'LLM Integration', 'Model Fine-tuning', 'API Development'],
      link: '/solutions/software-development',
    },
    {
      icon: Workflow,
      title: 'AI Automation & Workflow',
      description: 'Automate complex processes with AI agents and intelligent workflow orchestration.',
      features: ['AI Agents', 'RPA Integration', 'Process Mining', 'Autonomous Operations'],
      link: '/solutions/automation',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & BI',
      description: 'Transform data into actionable insights with AI-powered analytics and visualization.',
      features: ['Predictive Analytics', 'Real-time Dashboards', 'Data Pipelines', 'ML Models'],
      link: '/solutions/analytics',
    },
    {
      icon: Sparkles,
      title: 'AI Content Studio',
      description: 'Generate high-quality content at scale with AI-powered creative production.',
      features: ['AI Video Generation', 'Social Media Content', 'Brand Campaigns', 'Creative Automation'],
      link: '/solutions/content-studio',
    },
    {
      icon: Users,
      title: 'AI Consulting & Strategy',
      description: 'Navigate your AI transformation with expert guidance and strategic planning.',
      features: ['AI Strategy', 'Architecture Design', 'Governance Framework', 'Training Programs'],
      link: '/solutions/consulting',
    },
  ];

  const industries = [
    {
      title: 'Banking & Financial Services',
      description: 'AI-powered fraud detection, risk assessment, and customer experience optimization.',
      image: '/assets/industry-banking.jpg',
      link: '/industries/banking',
    },
    {
      title: 'Retail & eCommerce',
      description: 'Intelligent inventory management, personalized recommendations, and demand forecasting.',
      image: '/assets/industry-retail.jpg',
      link: '/industries/retail',
    },
    {
      title: 'Healthcare',
      description: 'Advanced diagnostics, patient care optimization, and medical data analysis.',
      image: '/assets/industry-healthcare.jpg',
      link: '/industries/healthcare',
    },
    {
      title: 'Manufacturing',
      description: 'Predictive maintenance, quality control, and smart factory automation.',
      image: '/assets/industry-manufacturing.jpg',
      link: '/industries/manufacturing',
    },
  ];

  const processSteps = [
    {
      title: 'Discovery & Assessment',
      description: 'We analyze your business needs, identify opportunities, and define clear objectives for AI implementation.',
    },
    {
      title: 'Strategy & Planning',
      description: 'Develop a comprehensive roadmap with architecture design, technology selection, and implementation timeline.',
    },
    {
      title: 'Development & Integration',
      description: 'Build and deploy AI solutions using agile methodologies, ensuring seamless integration with existing systems.',
    },
    {
      title: 'Optimization & Scale',
      description: 'Continuously monitor, optimize performance, and scale solutions to maximize ROI and business impact.',
    },
  ];

  const caseStudies = [
    {
      company: 'Global Bank Corp',
      industry: 'Banking',
      challenge: 'Manual fraud detection resulted in $2M annual losses and poor customer experience.',
      solution: 'Implemented AI-powered real-time fraud detection system with predictive analytics.',
      metrics: [
        { value: '94%', label: 'Fraud Detection' },
        { value: '60%', label: 'Cost Reduction' },
        { value: '2.5x', label: 'Faster Processing' },
      ],
    },
    {
      company: 'RetailMax',
      industry: 'Retail',
      challenge: 'Inefficient inventory management leading to stockouts and overstock situations.',
      solution: 'Deployed AI demand forecasting and automated inventory optimization system.',
      metrics: [
        { value: '35%', label: 'Inventory Reduction' },
        { value: '89%', label: 'Forecast Accuracy' },
        { value: '$4.2M', label: 'Annual Savings' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  AI-First Technology Solutions
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Transform Your Business with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Next-Gen AI
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Deploy intelligent automation, build AI-powered applications, and unlock data-driven insights 
                to optimize operations and accelerate growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8">
                    Request a Demo
                    <ArrowRight className="ml-2" />
                  </Button>
                </Link>
                <Link to="/solutions">
                  <Button size="lg" variant="outline" className="text-lg px-8 border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                    Explore Solutions
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">98%</div>
                  <div className="text-sm text-gray-600">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">24/7</div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-300">
              <img
                src="/assets/hero-ai-network.jpg"
                alt="AI Technology"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="text-sm text-gray-600 mb-1">AI Efficiency Boost</div>
                <div className="text-3xl font-bold text-blue-600">10x Faster</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Services Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our AI Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI services designed to automate, optimize, and scale your business operations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose USD VISION AI?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine deep AI expertise with industry knowledge to deliver transformative results
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'AI-First Approach',
                description: 'Every solution built with AI at its core, ensuring cutting-edge capabilities and future-ready architecture.',
              },
              {
                title: 'Proven Expertise',
                description: '500+ successful projects across industries, delivering measurable ROI and business transformation.',
              },
              {
                title: 'End-to-End Service',
                description: 'From strategy to deployment and optimization, we handle every aspect of your AI journey.',
              },
              {
                title: 'Scalable Solutions',
                description: 'Built to grow with your business, our solutions scale seamlessly from pilot to enterprise-wide deployment.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored AI solutions for your industry's unique challenges and opportunities
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                <IndustryCard {...industry} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful AI implementation and measurable results
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from real clients across diverse industries
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {caseStudies.map((study, index) => (
              <div key={index} className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                <CaseStudyCard {...study} image="/assets/case-study-success.jpg" />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/case-studies">
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                View All Case Studies
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center text-white space-y-6">
            <h2 className="text-4xl font-bold">Ready to Start Your AI Journey?</h2>
            <p className="text-xl text-blue-100">
              Let's discuss how our AI solutions can transform your business operations and drive measurable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
                  Request a Demo
                </Button>
              </Link>
              <Link to="/demo">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 text-lg px-8">
                  Try Interactive Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}