import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Lightbulb, Users } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Focus on Results',
      description: 'We measure success by the time and money we save our clients, not by buzzwords.',
    },
    {
      icon: Lightbulb,
      title: 'Practical Innovation',
      description: 'We use cutting-edge AI technology, but only when it solves real business problems.',
    },
    {
      icon: Users,
      title: 'Partnership Approach',
      description: 'We work closely with you to understand your needs and build solutions that fit.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-xl text-gray-600">
            We're a small team focused on helping businesses automate with AI
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="pb-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              USD VISION AI started with a simple observation: businesses waste countless hours on 
              repetitive tasks that could be automated with AI.
            </p>
            <p>
              We're not a massive agency with hundreds of employees. We're a focused team that 
              specializes in AI automation—and we're really good at it.
            </p>
            <p>
              Our approach is straightforward: we listen to your challenges, design custom AI solutions, 
              and implement them in a way that actually works for your business.
            </p>
            <p>
              No corporate jargon. No inflated promises. Just practical AI automation that saves you 
              time and money.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-center mb-12">What We Believe</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-6">Want to Work Together?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's have a conversation about how AI can help your business
          </p>
          <a href="/contact">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg">
              Get In Touch
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}