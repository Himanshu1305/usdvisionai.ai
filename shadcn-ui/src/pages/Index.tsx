import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, TrendingUp, Clock, Sparkles, CheckCircle2, Brain } from 'lucide-react';

export default function Index() {
  const services = [
    {
      icon: Zap,
      title: 'AI Automation',
      description: 'Transform repetitive workflows into intelligent systems that run on autopilot—freeing your team to focus on what truly matters.',
    },
    {
      icon: TrendingUp,
      title: 'Business Transformation',
      description: 'Leverage AI to unlock new revenue streams, reduce costs by up to 60%, and scale without the overhead.',
    },
    {
      icon: Brain,
      title: 'AI Training & Enablement',
      description: 'Empower your team with hands-on AI training so they can confidently use tools like ChatGPT, Perplexity, and automation platforms.',
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: 'Purpose-built AI systems designed around your unique processes—not generic templates that force you to adapt.',
    },
  ];

  const benefits = [
    'Reclaim 20+ hours per week for strategic work',
    'Cut operational costs by 40-60%',
    'Scale revenue without scaling headcount',
    'Eliminate human error in routine tasks',
    'Respond to customers 24/7 automatically',
    'Make data-driven decisions in real-time',
  ];

  const tools = [
    'OpenAI', 'Claude', 'Perplexity', 'Make', 'n8n', 'Zapier', 
    'Airtable', 'Retell AI', 'Replicate', 'ChatGPT'
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
                Your Time Is The One Thing You Can't Buy
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Transform Your Business
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                With AI Automation
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're in the business of making you more profitable in your business. 
              Let AI handle the mundane so you can focus on growth, innovation, and what you do best.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                  Transform Your Business
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                  Explore Solutions
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              We Help Businesses Save Time and Scale Faster
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At USD VISION AI, we help small and medium-sized businesses work more efficiently 
              by using smart AI automation. Our goal is simple—take everyday tasks off your plate 
              so you can focus on growing your business.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Transform Your Business</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              AI-driven solutions that deliver measurable results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Proven Process</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From discovery to deployment—we guide you every step of the way
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discover',
                description: 'We analyze your workflows to identify high-impact automation opportunities that deliver immediate ROI.',
              },
              {
                step: '02',
                title: 'Design',
                description: 'We architect custom AI solutions tailored to your processes—not generic templates.',
              },
              {
                step: '03',
                title: 'Deploy',
                description: 'We implement and integrate AI systems seamlessly into your existing tech stack.',
              },
              {
                step: '04',
                title: 'Empower',
                description: 'We train your team so they can confidently leverage AI tools in their daily work.',
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-200 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The Value We Deliver</h2>
            <p className="text-xl text-gray-600">
              Real transformation that impacts your bottom line
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm border-2 border-gray-100 hover:border-blue-200 transition-all">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-lg text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools We Use */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-4">Powered By Industry-Leading Tools</h2>
          <p className="text-gray-600 mb-12">
            We leverage the best AI platforms to build your custom solutions
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <span 
                key={index} 
                className="px-6 py-3 bg-white rounded-full text-gray-700 font-medium border-2 border-gray-200 hover:border-blue-300 transition-all"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-2">
            <CardContent className="p-12 text-center">
              <Clock className="w-16 h-16 text-blue-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">
                Your Time Is Your Most Valuable Asset
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Stop spending hours on tasks that AI can handle in seconds. 
                Let's make your business run smoother, faster, and smarter.
              </p>
              <div className="text-sm text-gray-500">
                No tech background needed—we guide you through everything and make it simple.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 text-blue-50">
            We're in the business of making you more profitable. Let's start the conversation.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
              Start Your Transformation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}