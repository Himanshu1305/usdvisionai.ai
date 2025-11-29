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
      description: 'Turn those repetitive workflows into smart systems that just run themselves. Your team gets to focus on the work that actually moves the needle.',
    },
    {
      icon: TrendingUp,
      title: 'Business Transformation',
      description: "Use AI to open up new ways to make money, slash your costs (we're talking 40-60% here), and grow without hiring an army.",
    },
    {
      icon: Brain,
      title: 'AI Training & Enablement',
      description: 'Get your team up to speed with AI tools like ChatGPT and Perplexity. Real training that sticks, not just another boring webinar.',
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: "Built specifically for how you work—not some cookie-cutter template that makes you change everything to fit it.",
    },
  ];

  const benefits = [
    'Get back 20+ hours every week to work on what matters',
    'Slash your operating costs by 40-60%',
    'Grow your revenue without growing your payroll',
    'Stop worrying about human mistakes in routine work',
    'Answer customer questions around the clock',
    'Make smarter decisions backed by real data',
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
                Your Time Is The One Thing You Cannot Buy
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
              We are in the business of making you more profitable. 
              Let AI take care of the boring stuff while you focus on growing your business and doing what you love.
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
              At USD VISION AI, we work with small and medium-sized businesses to make things run smoother using smart AI automation. 
              Simple goal: take the everyday grind off your hands so you can focus on what really grows your business.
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
              Real solutions that deliver results you can actually measure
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
              From first chat to launch—we are with you the whole way
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discover',
                description: "We dig into your workflows to find the automation wins that'll make the biggest difference right away.",
              },
              {
                step: '02',
                title: 'Design',
                description: "We build AI solutions that fit your business—not some off-the-shelf thing you have to work around.",
              },
              {
                step: '03',
                title: 'Deploy',
                description: 'We get everything up and running with your current tools. No drama, no downtime.',
              },
              {
                step: '04',
                title: 'Empower',
                description: 'We show your team how to use these AI tools with confidence. Real training, not just a manual.',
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
              Real changes that show up on your bottom line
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
            We use the best AI platforms out there to build your solutions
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
                Stop wasting hours on stuff AI can knock out in seconds. 
                Let us get your business running smoother, faster, and smarter.
              </p>
              <div className="text-sm text-gray-500">
                No tech background needed—we walk you through everything and keep it simple.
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
            We are in the business of making you more profitable. Let us talk.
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