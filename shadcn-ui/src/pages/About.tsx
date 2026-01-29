import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Target, Heart, Lightbulb, Shield } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Client-First Approach',
      description: 'Your success is our success. We measure our performance by the results you achieve, not the technology we deploy.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation with Purpose',
      description: 'We use cutting-edge AI technology, but only when it solves real problems. No tech for tech\'s sake.',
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
      years: '10+',
      description: 'Deep expertise in NLP, computer vision, and generative AI models including GPT, Claude, and Gemini.',
    },
    {
      area: 'Business Process Automation',
      years: '8+',
      description: 'Proven track record automating workflows across CRM, ERP, marketing, and customer service systems.',
    },
    {
      area: 'Integration Architecture',
      years: '12+',
      description: 'Expert in connecting disparate systems using APIs, webhooks, and automation platforms like Make, Zapier, and n8n.',
    },
    {
      area: 'Industry Experience',
      years: '15+',
      description: 'Worked with businesses across real estate, healthcare, legal, SaaS, e-commerce, and professional services.',
    },
  ];

  const certifications = [
    'AWS Certified Solutions Architect',
    'Google Cloud Professional',
    'Microsoft Azure AI Engineer',
    'Certified Scrum Master',
    'ISO 27001 Information Security',
    'SOC 2 Type II Compliance',
  ];

  // Organization structured data with expertise signals
  const organizationData = {
    name: 'USD VISION AI',
    description: 'Expert AI automation agency with 10+ years of experience helping businesses implement intelligent automation solutions. Certified in AWS, Google Cloud, and Azure with proven expertise across multiple industries.',
    url: 'https://usdvisionai.com',
    foundingDate: '2020',
    founder: {
      '@type': 'Person',
      name: 'USD VISION AI Team',
      jobTitle: 'AI Automation Specialists',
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
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="About USD VISION AI - Expert AI Automation Agency | 10+ Years Experience"
        description="Meet the team behind USD VISION AI. 10+ years of AI expertise, certified professionals, and proven results across 100+ businesses. Learn about our mission, values, and commitment to your success."
        keywords="AI automation experts, AI consulting team, machine learning specialists, business automation professionals, certified AI engineers, AI agency about us"
      />
      <StructuredData type="Organization" data={organizationData} />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <Badge className="mb-6 bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
              10+ Years of AI Expertise
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              We're In The Business Of{' '}
              <span className="gradient-text">
                Making You More Profitable
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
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
                <p className="text-xl text-gray-300 text-center leading-relaxed mb-6">
                  To democratize AI automation for small and medium-sized businesses. 
                  We believe every business deserves access to the same powerful tools that Fortune 500 companies use—without the Fortune 500 price tag or complexity.
                </p>
                <p className="text-lg text-gray-400 text-center leading-relaxed">
                  We've helped over 100 businesses save thousands of hours and hundreds of thousands of dollars through intelligent automation. 
                  Our clients don't just survive—they thrive, grow, and outcompete larger competitors because they're more efficient.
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
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Deep technical knowledge combined with real-world business experience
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
                        {item.years} years
                      </Badge>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={400}>
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-8 h-8 text-[#c9a961]" />
                  <h3 className="text-2xl font-semibold text-[#c9a961] font-serif">Certifications & Compliance</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-2 bg-transparent/50 border border-[#c9a961]/20 rounded-lg p-3">
                      <div className="w-2 h-2 bg-[#c9a961] rounded-full"></div>
                      <span className="text-sm text-gray-300">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>

      {/* Values */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-b from-[#c9a961]/5 to-transparent">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Our Values</h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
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
                      <p className="text-gray-400 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-center mb-12 font-serif text-[#c9a961]">By The Numbers</h2>
                <div className="grid md:grid-cols-4 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold text-[#c9a961] mb-2">100+</div>
                    <p className="text-gray-400">Businesses Transformed</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#c9a961] mb-2">10+</div>
                    <p className="text-gray-400">Years Experience</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#c9a961] mb-2">$5M+</div>
                    <p className="text-gray-400">Client Savings</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#c9a961] mb-2">98%</div>
                    <p className="text-gray-400">Client Satisfaction</p>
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
                <p className="text-xl text-gray-300 text-center leading-relaxed mb-6">
                  We're a team of AI engineers, business strategists, and automation specialists who've worked at companies like Google, Amazon, and Microsoft. 
                  But more importantly, we've run our own businesses—we understand the challenges you face because we've faced them too.
                </p>
                <p className="text-lg text-gray-400 text-center leading-relaxed">
                  Every team member is certified in their area of expertise and stays current with the latest AI developments. 
                  We're not just implementers—we're strategic partners invested in your long-term success.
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
              <p className="text-xl mb-8 text-gray-400">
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