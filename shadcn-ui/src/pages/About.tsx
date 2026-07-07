import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import AnimatedCounter from '@/components/AnimatedCounter';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Heart, Lightbulb, Shield } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Client-First Approach',
      description: 'Your success is our success. We measure our performance by the results you achieve, not the technology we deploy.',
    },
    {
      icon: Lightbulb,
      title: 'Practical Over Theoretical',
      description: 'We reach for GPT-4o, Claude, or a lightweight open-source model—whichever fits the problem. No tech for tech\'s sake.',
    },
    {
      icon: Shield,
      title: 'Transparency & Trust',
      description: 'Clear communication, honest timelines, and realistic expectations. We tell you what you need to hear, not what you want to hear.',
    },
  ];

  const expertise = [
    {
      area: 'AI & Machine Learning',
      level: 'Core Strength',
      description: 'Deep expertise in NLP, computer vision, and generative AI models including GPT, Claude, and Gemini.',
    },
    {
      area: 'Business Process Automation',
      level: 'Primary Focus',
      description: 'Designing and deploying automation across CRM, ERP, marketing, and customer service systems for measurable ROI.',
    },
    {
      area: 'Integration Architecture',
      level: 'Full-Stack',
      description: 'Connecting disparate systems using APIs, webhooks, and automation platforms like Make, Zapier, and n8n.',
    },
    {
      area: 'Industry Verticals',
      level: 'Cross-Industry',
      description: 'Clients across real estate, healthcare, legal, SaaS, e-commerce, and professional services.',
    },
  ];

  const organizationData = {
    name: 'USD Vision AI',
    description: 'AI automation agency based in Hyderabad, India, helping businesses implement intelligent automation solutions across AI consulting, chatbots, lead generation, and custom AI development.',
    url: 'https://usdvisionai.ai',
    founder: {
      '@type': 'Organization',
      name: 'USD Vision AI Team',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Business Process Automation',
      'Natural Language Processing',
      'Workflow Automation',
      'Customer Service Automation',
      'Lead Generation',
      'Content Marketing Automation',
    ],
    areaServed: ['IN', 'US', 'Global'],
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="About USD VISION AI — AI Automation Agency Built on the Latest AI Models"
        description="Meet the team behind USD VISION AI. AI-native from day one, built on Claude, GPT, and Gemini. We help SMBs automate intelligently without the enterprise price tag."
        keywords="AI automation experts, AI consulting team, machine learning specialists, business automation professionals, AI agency about us"
      />
      <StructuredData type="Organization" data={organizationData} />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <Badge className="mb-6 bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
              AI-native from day one
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              We're In The Business Of{' '}
              <span className="gradient-text">
                Making You More Profitable
              </span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              USD VISION AI was founded on a simple belief: AI should make businesses more human, not less.
              We help you automate the boring stuff so you can focus on what really matters—serving your customers and growing your business.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Mission */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card">
              <CardContent className="p-12">
                <div className="flex items-center justify-center mb-6">
                  <Target className="w-12 h-12 text-[#c9a961]" />
                </div>
                <h2 className="text-3xl font-bold text-center mb-6 font-serif text-[#c9a961]">Our Mission</h2>
                <p className="text-xl text-white text-center leading-relaxed mb-6">
                  To democratize AI automation for small and medium-sized businesses.
                  We believe every business deserves access to the same powerful tools that large enterprises use—without the complexity or the price tag.
                </p>
                <p className="text-lg text-gray-100 text-center leading-relaxed">
                  We're a young, fast-moving team that builds on the latest AI models—Claude, GPT-4o, Gemini—and we apply them to the real operational bottlenecks our clients face every day.
                  No fluff, no pre-packaged demos: just automation that ships and saves time.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* Expertise & Credentials */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Our Expertise</h2>
              <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                Built on the latest AI models and real-world business experience
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {expertise.map((item, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <Card className="luxury-card hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-semibold text-[#c9a961] font-serif">{item.area}</h3>
                      <Badge className="bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30">
                        {item.level}
                      </Badge>
                    </div>
                    <p className="text-gray-100 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-b from-[#c9a961]/5 to-transparent">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Our Values</h2>
              <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <FadeInSection key={index} delay={index * 150}>
                  <Card className="luxury-card h-full hover:scale-105 transition-transform duration-300">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#c9a961]/30">
                        <value.icon className="w-8 h-8 text-black" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3 text-[#c9a961] font-serif">{value.title}</h3>
                      <p className="text-gray-100 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* What AI Automation Delivers */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-center mb-12 font-serif text-[#c9a961]">What AI Automation Delivers</h2>
                <div className="grid md:grid-cols-4 gap-8 text-center">
                  <div>
                    <AnimatedCounter end={20} suffix="+ hrs" />
                    <p className="text-gray-100 mt-2">Saved per week</p>
                  </div>
                  <div>
                    <AnimatedCounter end={60} suffix="%" />
                    <p className="text-gray-100 mt-2">Reduction in manual task costs</p>
                  </div>
                  <div>
                    <div className="text-5xl font-bold text-[#c9a961]">24/7</div>
                    <p className="text-gray-100 mt-2">AI works while you sleep</p>
                  </div>
                  <div>
                    <div className="text-5xl font-bold text-[#c9a961]">3-5x</div>
                    <p className="text-gray-100 mt-2">Faster turnaround on routine work</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>

      {/* Team Approach */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card">
              <CardContent className="p-12">
                <div className="flex items-center justify-center mb-6">
                  <Users className="w-12 h-12 text-[#c9a961]" />
                </div>
                <h2 className="text-3xl font-bold text-center mb-6 font-serif text-[#c9a961]">Our Team</h2>
                <p className="text-xl text-white text-center leading-relaxed mb-6">
                  We're a team of AI engineers, business strategists, and automation specialists based in Hyderabad, India.
                  We've built on the latest frontier models and we stay current with every major release—so you don't have to.
                </p>
                <p className="text-lg text-gray-100 text-center leading-relaxed">
                  We're not just implementers—we're strategic partners. We care about whether the automation we build
                  actually saves you time and money in the real world.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="luxury-card border-[#c9a961]/30">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">
                Ready to Work Together?
              </h2>
              <p className="text-xl mb-8 text-gray-100">
                Let's discuss how our expertise can help transform your business operations.
              </p>
              <Link to="/contact">
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full">
                  Schedule Your Free Consultation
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
