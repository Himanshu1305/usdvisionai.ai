import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, Clock, DollarSign, Users, Target, Zap, CheckCircle2 } from 'lucide-react';

export default function CaseStudies() {
  // NOTE: These are illustrative scenarios that show how our solutions typically play out
  // across industries — representative archetypes and typical ranges, NOT specific client
  // engagements. Figures are illustrative and framed as ranges, not guaranteed outcomes.
  const caseStudies = [
    {
      id: 1,
      industry: 'Real Estate',
      company: 'Regional Real Estate Agency',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=RE&backgroundColor=c9a961',
      challenge: 'Manual lead qualification and follow-up was consuming 20+ hours per week. The sales team was overwhelmed with unqualified leads and missing opportunities due to slow response times.',
      solution: 'AI-powered lead generation and qualification with automated email sequences, CRM integration, and instant lead scoring — plus voice AI for 24/7 phone inquiries.',
      results: [
        { metric: '3–5x', label: 'More Qualified Leads', icon: Target },
        { metric: '15–20 hrs', label: 'Saved Per Week', icon: Clock },
        { metric: 'Under 1 min', label: 'Lead Response Time', icon: TrendingUp },
        { metric: '24/7', label: 'Inquiry Coverage', icon: Zap },
      ],
      testimonial: 'In a scenario like this, automating lead qualification and adding instant, round-the-clock follow-up typically reclaims 15–20 hours a week and cuts response times to under a minute — which tends to increase the share of leads that turn into real conversations.',
      author: 'Illustrative scenario based on typical outcomes — not a specific client engagement.',
      timeline: '4–6 weeks',
      roi: 'Typically 3–5x',
      technologies: ['Make', 'ChatGPT', 'VAPI', 'HubSpot CRM'],
    },
    {
      id: 2,
      industry: 'SaaS',
      company: 'B2B SaaS Company',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=SA&backgroundColor=c9a961',
      challenge: 'The support team was drowning in repetitive tickets, with multi-hour response times leading to poor customer satisfaction and higher churn.',
      solution: 'Multi-channel AI customer support with chatbot, email automation, and voice AI, integrated with the help desk for seamless ticket management and human escalation.',
      results: [
        { metric: '60–70%', label: 'Tickets Automated', icon: Zap },
        { metric: '40–60%', label: 'Lower Support Cost', icon: DollarSign },
        { metric: 'Instant', label: 'First Response', icon: TrendingUp },
        { metric: 'Higher', label: 'Satisfaction Scores', icon: Users },
      ],
      testimonial: 'For a support-heavy SaaS team, a multi-channel AI assistant can typically resolve 60–70% of routine tickets instantly and cut support costs by roughly 40–60%, while faster responses tend to lift customer-satisfaction scores.',
      author: 'Illustrative scenario based on typical outcomes — not a specific client engagement.',
      timeline: '3–5 weeks',
      roi: 'Typically 3–4x',
      technologies: ['Chatbase', 'Claude', 'Zendesk', 'ElevenLabs'],
    },
    {
      id: 3,
      industry: 'Marketing Agency',
      company: 'Digital Marketing Agency',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=MA&backgroundColor=c9a961',
      challenge: 'Struggling to maintain consistent content output across several social platforms for a growing client roster, with the team working long weeks and still falling behind on deadlines.',
      solution: 'Content marketing automation with AI content generation, multi-platform scheduling, SEO optimization, and a performance analytics dashboard.',
      results: [
        { metric: '3–4x', label: 'Content Output', icon: Target },
        { metric: '20–25 hrs', label: 'Saved Per Week', icon: Clock },
        { metric: 'Higher', label: 'Engagement', icon: TrendingUp },
        { metric: 'More', label: 'Clients Served', icon: Users },
      ],
      testimonial: 'Content automation across multiple platforms typically lets a small team produce 3–4x more content and reclaim 20–25 hours a week, which frees capacity to serve more clients without adding headcount.',
      author: 'Illustrative scenario based on typical outcomes — not a specific client engagement.',
      timeline: '4–6 weeks',
      roi: 'Typically 4–5x',
      technologies: ['ChatGPT', 'Gemini', 'Buffer', 'Airtable'],
    },
    {
      id: 4,
      industry: 'Healthcare',
      company: 'Multi-Location Healthcare Clinic',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=HC&backgroundColor=c9a961',
      challenge: 'High appointment no-show rates, with front-desk staff overwhelmed by scheduling calls during business hours and patients frustrated by limited booking availability.',
      solution: 'Voice AI appointment scheduling with 24/7 availability, automated SMS and email reminders, and intelligent rescheduling.',
      results: [
        { metric: '30–40%', label: 'Fewer No-Shows', icon: TrendingUp },
        { metric: '24/7', label: 'Booking Availability', icon: Clock },
        { metric: '10–15 hrs', label: 'Staff Time Freed', icon: Zap },
        { metric: 'Higher', label: 'Patient Satisfaction', icon: Users },
      ],
      testimonial: 'A 24/7 voice-AI scheduling system with automated reminders typically reduces no-shows by 30–40% and frees 10–15 staff hours a week, letting front-desk teams focus on in-person care.',
      author: 'Illustrative scenario based on typical outcomes — not a specific client engagement.',
      timeline: '3–4 weeks',
      roi: 'Typically 3–4x',
      technologies: ['VAPI', 'Calendly', 'Twilio', 'Google Calendar'],
    },
    {
      id: 5,
      industry: 'Legal Services',
      company: 'Mid-Sized Legal Firm',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=LG&backgroundColor=c9a961',
      challenge: 'Processing hundreds of contracts monthly required full-time paralegals spending long hours on manual data extraction, with high error rates and slow turnaround.',
      solution: 'Document intelligence with AI-powered contract analysis, automatic key-term extraction, and compliance checking — with a human review step in the workflow.',
      results: [
        { metric: '80–95%', label: 'Faster Processing', icon: Clock },
        { metric: 'Hundreds', label: 'Contracts / Month', icon: Target },
        { metric: 'High', label: 'Extraction Accuracy', icon: TrendingUp },
        { metric: 'Human', label: 'Review Retained', icon: CheckCircle2 },
      ],
      testimonial: 'Document-intelligence workflows can typically cut contract processing time by 80–95% while keeping a human-in-the-loop review step, so accuracy stays high as volume scales into the hundreds per month.',
      author: 'Illustrative scenario based on typical outcomes — not a specific client engagement.',
      timeline: '6–8 weeks',
      roi: 'Typically 4–6x',
      technologies: ['Claude', 'Document AI', 'Airtable', 'Zapier'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Illustrative Scenarios — AI Automation Outcomes | USD VISION AI"
        description="See how AI automation typically plays out across industries — illustrative scenarios showing representative outcomes and where the value comes from. These are examples of our solution capabilities, not specific client engagements."
        keywords="AI automation examples, AI use cases, AI implementation scenarios, business automation outcomes, AI for real estate, healthcare automation, legal tech, marketing automation"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <Badge className="mb-6 bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
              Illustrative Scenarios • Representative Outcomes
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              How AI Automation Plays Out{' '}
              <span className="gradient-text">
                Across Industries
              </span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Illustrative scenarios showing how our solutions typically work across industries — the challenge, the approach, and the kinds of outcomes you can realistically expect. These are representative examples, not specific client engagements.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Case Studies */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          {caseStudies.map((study, index) => (
            <FadeInSection key={study.id} delay={index * 100}>
              <Card className="luxury-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-5 gap-0">
                    {/* Left Column - Company Info */}
                    <div className="lg:col-span-2 bg-gradient-to-br from-[#c9a961]/10 to-purple-500/10 p-8 border-r border-[#c9a961]/20">
                      <Badge className="mb-4 bg-[#c9a961]/20 text-[#c9a961] border-[#c9a961]/30">
                        {study.industry}
                      </Badge>
                      
                      <div className="flex items-center gap-4 mb-6">
                        <img
                          src={study.logo}
                          alt={study.company}
                          className="w-16 h-16 rounded-xl border-2 border-[#c9a961]/30"
                        />
                        <h3 className="text-2xl font-bold text-[#c9a961] font-serif">
                          {study.company}
                        </h3>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-100 mb-1">Timeline</h4>
                          <p className="text-white font-semibold">{study.timeline}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-100 mb-1">Illustrative ROI</h4>
                          <p className="text-2xl font-bold text-[#c9a961]">{study.roi}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-100 mb-2">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {study.technologies.map((tech, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs border-[#c9a961]/30 text-white">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="lg:col-span-3 p-8">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-semibold text-[#c9a961] mb-2 flex items-center gap-2">
                            <Target className="w-4 h-4" />
                            The Challenge
                          </h4>
                          <p className="text-white leading-relaxed">{study.challenge}</p>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-[#c9a961] mb-2 flex items-center gap-2">
                            <Zap className="w-4 h-4" />
                            Our Solution
                          </h4>
                          <p className="text-white leading-relaxed">{study.solution}</p>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-[#c9a961] mb-4 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            The Results
                          </h4>
                          <div className="grid grid-cols-2 gap-4">
                            {study.results.map((result, idx) => (
                              <div key={idx} className="bg-transparent/50 border border-[#c9a961]/20 rounded-lg p-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <result.icon className="w-4 h-4 text-[#c9a961]" />
                                  <span className="text-xs text-gray-100">{result.label}</span>
                                </div>
                                <div className="text-2xl font-bold text-[#c9a961]">{result.metric}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-6 border-t border-[#c9a961]/20">
                          <div className="bg-[#c9a961]/10 border-l-4 border-[#c9a961] p-4 rounded-r-lg">
                            <h4 className="text-sm font-semibold text-[#c9a961] mb-2">What This Typically Looks Like</h4>
                            <p className="text-white mb-2">{study.testimonial}</p>
                            <p className="text-xs text-gray-400">{study.author}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* Common Success Patterns */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold mb-4 text-center font-serif text-[#c9a961]">
              Patterns We Design Toward
            </h2>
            <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
              Typical ranges we aim for when scoping an automation project. Actual results depend on your processes, data, and starting point.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Target 60–80% reduction in operational cost for automated processes',
                'ROI typically positive within the first few months',
                '15–20+ hours saved per employee per week on automated tasks',
                '3–5x increase in qualified leads for sales automation',
                '80–90% of repetitive, rules-based tasks automated',
                'Meaningful improvement in customer-satisfaction scores',
              ].map((pattern, index) => (
                <div key={index} className="flex items-start gap-3 luxury-card p-4 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-[#c9a961] flex-shrink-0 mt-0.5" />
                  <p className="text-white">{pattern}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="luxury-card border-[#c9a961]/30">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">
                Ready to Explore Your Scenario?
              </h2>
              <p className="text-xl mb-8 text-gray-100">
                Let's discuss what AI automation could realistically achieve for your specific business and processes.
              </p>
              <Link to="/contact">
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full">
                  Schedule Your Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
          <p className="text-center text-xs text-gray-500 mt-6">
            The scenarios above are illustrative examples of our solution capabilities and typical outcome ranges — not specific client engagements.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}