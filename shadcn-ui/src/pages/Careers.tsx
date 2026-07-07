import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Code2, Megaphone, Handshake } from 'lucide-react';

export default function Careers() {
  const areas = [
    {
      icon: Code2,
      title: 'AI Engineering',
      badge: 'Technical',
      description: 'You thrive at the intersection of LLMs, APIs, and real-world systems. You love turning a gnarly workflow into an elegant automation and can reason about what the model is actually doing under the hood.',
    },
    {
      icon: Megaphone,
      title: 'Content & Growth',
      badge: 'Creative',
      description: 'You understand how AI changes what good content looks like. You can write, think in distribution, and move fast—equally comfortable crafting a LinkedIn post and an SEO strategy.',
    },
    {
      icon: Handshake,
      title: 'Client Solutions',
      badge: 'Strategic',
      description: 'You translate messy business problems into clear automation briefs and can communicate technical tradeoffs in plain English. You care about outcomes, not just deliverables.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Careers at USD Vision AI | Build the future of AI with us"
        description="We're a young, fast-moving AI automation agency in Hyderabad. We hire exceptional people when we find them. If you'd want to build something great, write to us."
        keywords="USD Vision AI careers, AI jobs Hyderabad, AI engineer jobs India, machine learning jobs Hyderabad, AI automation careers"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <FadeInSection>
            <Badge className="mb-6 bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
              <MapPin className="w-3 h-3 inline mr-1" />
              Hyderabad, India / Remote
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              Build the future of{' '}
              <span className="gradient-text">AI with us</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed">
              We're a young, fast-moving AI company. We don't hire for slots—we hire exceptional people
              when we find them. If you're the kind of person who sees a broken workflow and immediately
              wants to automate it, keep reading.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* About working here */}
      <FadeInSection>
        <section className="py-16 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-3xl">
            <Card className="luxury-card">
              <CardContent className="p-10">
                <h2 className="text-2xl font-bold mb-4 font-serif text-[#c9a961]">Who we are</h2>
                <p className="text-gray-100 text-lg leading-relaxed mb-4">
                  USD Vision AI is an AI automation company based in Hyderabad, designing and deploying
                  intelligent systems for businesses globally. We build on frontier models — Claude,
                  GPT-4o, and Gemini — and modern automation platforms including n8n, Make, and Airtable
                  to eliminate manual work at its root. Our production systems handle document processing,
                  conversational interfaces, workflow orchestration, and data pipelines — built to last, not to demo.
                </p>
                <p className="text-gray-100 text-lg leading-relaxed">
                  The team is deliberately small and senior. Decisions move fast, ownership is real, and
                  every engagement ships to production. There are no approval layers or six-month roadmaps —
                  if you identify a better approach, you implement it. We measure outcomes: hours recovered,
                  error rates reduced, revenue influenced. If that is how you want to work, we want to hear from you.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* Areas */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Areas we hire in</h2>
              <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                We don't have rigid job descriptions—we look for people who are exceptional at something
                and hungry to do more with AI.
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <FadeInSection key={index} delay={index * 150}>
                <Card className="luxury-card h-full hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-[#c9a961]/30">
                      <area.icon className="w-7 h-7 text-black" />
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="text-xl font-semibold text-[#c9a961] font-serif">{area.title}</h3>
                      <Badge className="bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30 text-xs">
                        {area.badge}
                      </Badge>
                    </div>
                    <p className="text-gray-100 leading-relaxed">{area.description}</p>
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-2xl">
            <Card className="luxury-card border-[#c9a961]/40">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl font-bold mb-5 font-serif text-[#c9a961]">
                  Think you'd be a fit?
                </h2>
                <p className="text-lg text-gray-100 mb-6 leading-relaxed">
                  We don't have a formal application form. Write to us at{' '}
                  <a
                    href="mailto:contact@usdvisionai.ai"
                    className="text-[#c9a961] hover:underline font-semibold"
                  >
                    contact@usdvisionai.ai
                  </a>{' '}
                  and tell us what you'd want to build. Show us something you've made—a project,
                  an automation, a piece of writing, anything that shows how you think.
                </p>
                <a href="mailto:contact@usdvisionai.ai">
                  <span className="inline-block px-8 py-4 bg-gradient-to-r from-[#c9a961] to-[#9d7e3a] text-black font-semibold rounded-full hover:shadow-lg hover:shadow-[#c9a961]/20 transition-all duration-300">
                    Write to us →
                  </span>
                </a>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </div>
  );
}
