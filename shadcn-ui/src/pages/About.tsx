import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Lightbulb, Users } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Results Over Buzzwords',
      description: 'We measure success by the time you save and the profit you gain—not by how many AI models we mention.',
    },
    {
      icon: Lightbulb,
      title: 'Practical Innovation',
      description: 'We use cutting-edge AI, but only when it solves real problems. No technology for technology\'s sake.',
    },
    {
      icon: Users,
      title: 'Partnership Mindset',
      description: 'Your success is our success. We work alongside you, not just for you—guiding, training, and optimizing.',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="About Us - USD VISION AI"
        description="We're in the business of making you more profitable. Learn about our mission to transform businesses through intelligent AI automation and practical innovation."
        keywords="about USD VISION AI, AI automation company, business transformation, AI consulting team"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
            We're In The Business Of Making You{' '}
            <span className="gradient-text">
              More Profitable
            </span>
          </h1>
          <p className="text-xl text-gray-400">
            A focused team dedicated to transforming businesses through intelligent automation
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="pb-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
            <p>
              USD VISION AI was born from a simple realization: businesses waste countless hours on tasks 
              that AI can handle better, faster, and more accurately.
            </p>
            <p>
              We help small and medium-sized businesses save time and work more efficiently by using smart 
              automation tools. Our goal is simple—to take everyday tasks off your plate so you can focus 
              on growing your business.
            </p>
            <p>
              We're not a massive agency with layers of account managers. We're a lean, focused team that 
              specializes in AI automation—and we're really good at it. We build easy-to-use solutions that 
              handle things like emails, invoices, and customer messages automatically.
            </p>
            <p>
              <strong className="text-[#c9a961]">No tech background needed</strong>—we guide you through everything and make it simple. 
              We also train your team so they can start using AI tools with confidence in their daily work.
            </p>
            <p>
              Whether you're just starting with automation or ready to take it further, we're here to help. 
              Let's make your business run smoother, faster, and smarter.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-center mb-12 font-serif text-[#c9a961]">What Drives Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="luxury-card">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#c9a961]/20">
                    <value.icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-[#c9a961] font-serif">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="luxury-card border-[#c9a961]/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-6 text-center font-serif text-[#c9a961]">Our Philosophy</h2>
              <div className="space-y-4 text-lg text-gray-400">
                <p>
                  <strong className="text-[#c9a961]">Your time is the one thing you can't buy.</strong> That's why we're obsessed with 
                  giving it back to you. Every automation we build, every AI system we deploy, is designed 
                  to free you from the mundane so you can focus on what truly moves the needle.
                </p>
                <p>
                  We don't believe in complicated tech speak or over-promising. We believe in clear 
                  communication, measurable results, and building systems that actually work in the real world.
                </p>
                <p>
                  <strong className="text-[#c9a961]">We're in the business of making you more profitable in your business.</strong> That's 
                  our north star. If it doesn't contribute to that goal, we don't do it.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Let's have a conversation about how AI can unlock your next level of growth
          </p>
          <a href="/contact">
            <button className="btn-premium px-8 py-4 rounded-full font-semibold text-lg">
              Start the Conversation
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}