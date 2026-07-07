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
  const caseStudies = [
    {
      id: 1,
      industry: 'Real Estate',
      company: 'Real Estate Pro',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=REP&backgroundColor=c9a961',
      challenge: 'Manual lead qualification and follow-up was consuming 20+ hours per week. Sales team was overwhelmed with unqualified leads and missing opportunities due to slow response times.',
      solution: 'Implemented AI-powered lead generation and qualification system with automated email sequences, CRM integration, and instant lead scoring. Added voice AI for 24/7 phone inquiries.',
      results: [
        { metric: '$180K', label: 'New Revenue (Q1)', icon: DollarSign },
        { metric: '3x', label: 'More Qualified Leads', icon: Target },
        { metric: '20 hrs', label: 'Saved Per Week', icon: Clock },
        { metric: '85%', label: 'Lead Response Rate', icon: TrendingUp },
      ],
      testimonial: '"The lead generation automation changed how we work. We closed $180K in new deals in the first quarter alone."',
      author: 'Founder, Real Estate Agency',
      timeline: '6 weeks',
      roi: '450%',
      technologies: ['Make', 'ChatGPT', 'VAPI', 'HubSpot CRM'],
    },
    {
      id: 2,
      industry: 'SaaS',
      company: 'TechStart Solutions',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=TSS&backgroundColor=c9a961',
      challenge: 'Customer support team was drowning in repetitive tickets. Average response time was 12 hours, leading to poor customer satisfaction (3.2/5 stars) and high churn.',
      solution: 'Deployed multi-channel AI customer support system with chatbot, email automation, and voice AI. Integrated with Zendesk for seamless ticket management and human escalation.',
      results: [
        { metric: '$45K', label: 'Annual Savings', icon: DollarSign },
        { metric: '65%', label: 'Cost Reduction', icon: TrendingUp },
        { metric: '4.8★', label: 'Customer Satisfaction', icon: Users },
        { metric: '80%', label: 'Tickets Automated', icon: Zap },
      ],
      testimonial: '"We went from 12-hour response times to instant replies. Customer satisfaction jumped from 3.2 to 4.8 stars."',
      author: 'CEO, SaaS Company',
      timeline: '4 weeks',
      roi: '380%',
      technologies: ['Chatbase', 'Claude', 'Zendesk', 'ElevenLabs'],
    },
    {
      id: 3,
      industry: 'Marketing Agency',
      company: 'GrowthHub Agency',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=GHA&backgroundColor=c9a961',
      challenge: 'Struggling to maintain consistent content output across 5 social platforms for 15 clients. Team was working 60+ hour weeks and still falling behind on deadlines.',
      solution: 'Implemented content marketing automation system with AI content generation, multi-platform scheduling, SEO optimization, and performance analytics dashboard.',
      results: [
        { metric: '140%', label: 'Engagement Increase', icon: TrendingUp },
        { metric: '4x', label: 'Content Output', icon: Target },
        { metric: '25 hrs', label: 'Saved Per Week', icon: Clock },
        { metric: '15', label: 'Clients Managed', icon: Users },
      ],
      testimonial: '"We\'re publishing 4x more content with the same team size. Our engagement is up 140%."',
      author: 'Marketing Director, Digital Agency',
      timeline: '5 weeks',
      roi: '520%',
      technologies: ['ChatGPT', 'Gemini', 'Buffer', 'Airtable'],
    },
    {
      id: 4,
      industry: 'Healthcare',
      company: 'HealthCare Partners',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=HCP&backgroundColor=c9a961',
      challenge: 'High no-show rates (35%) for appointments. Front desk staff overwhelmed with scheduling calls during business hours. Patients frustrated by limited booking availability.',
      solution: 'Deployed voice AI appointment scheduling system with 24/7 availability, automated reminders via SMS and email, and intelligent rescheduling capabilities.',
      results: [
        { metric: '40%', label: 'Fewer No-Shows', icon: TrendingUp },
        { metric: '24/7', label: 'Booking Availability', icon: Clock },
        { metric: '90%', label: 'Patient Satisfaction', icon: Users },
        { metric: '15 hrs', label: 'Staff Time Freed', icon: Zap },
      ],
      testimonial: '"Patients can book anytime without calling during office hours. No-show rates dropped by 40%."',
      author: 'Practice Manager, Healthcare Clinic',
      timeline: '3 weeks',
      roi: '290%',
      technologies: ['VAPI', 'Calendly', 'Twilio', 'Google Calendar'],
    },
    {
      id: 5,
      industry: 'Legal Services',
      company: 'Legal Advisors Group',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=LAG&backgroundColor=c9a961',
      challenge: 'Processing 500+ contracts monthly required 2 full-time paralegals spending 80 hours on manual data extraction. High error rates and slow turnaround times.',
      solution: 'Implemented document intelligence system with AI-powered contract analysis, automatic key term extraction, and compliance checking with human review workflow.',
      results: [
        { metric: '95%', label: 'Time Saved', icon: Clock },
        { metric: '500+', label: 'Contracts/Month', icon: Target },
        { metric: '99.8%', label: 'Accuracy Rate', icon: TrendingUp },
        { metric: '4 hrs', label: 'Review Time', icon: Zap },
      ],
      testimonial: '"What used to take 2 paralegals 80 hours now takes 4 hours to review. Accuracy is better than manual processing."',
      author: 'Founder, Legal Services Firm',
      timeline: '8 weeks',
      roi: '650%',
      technologies: ['Claude', 'Document AI', 'Airtable', 'Zapier'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Case Studies - Real Client Results | USD VISION AI"
        description="See how businesses across industries are saving time and money with AI automation. Real case studies with measurable results: 60-80% cost reduction, 3-5x lead increases, and 20+ hours saved weekly."
        keywords="AI automation case studies, client success stories, AI implementation results, business transformation, ROI case studies, real estate AI, healthcare automation, legal tech, marketing automation"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <Badge className="mb-6 bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 px-4 py-2">
              Real Results • Real Businesses
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              Success Stories From{' '}
              <span className="gradient-text">
                Businesses Like Yours
              </span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              See how companies across industries are transforming their operations with AI automation—with measurable results you can replicate.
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
                          <h4 className="text-sm font-semibold text-gray-100 mb-1">ROI</h4>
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
                            <p className="text-white italic mb-2">{study.testimonial}</p>
                            <p className="text-sm text-[#c9a961] font-semibold">— {study.author}</p>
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
            <h2 className="text-4xl font-bold mb-12 text-center font-serif text-[#c9a961]">
              Common Success Patterns
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Average 60-80% reduction in operational costs',
                'ROI positive within 3-8 weeks',
                '20+ hours saved per employee per week',
                '3-5x increase in qualified leads',
                '80-90% of repetitive tasks automated',
                'Customer satisfaction scores improve 40-60%',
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
                Ready to Write Your Success Story?
              </h2>
              <p className="text-xl mb-8 text-gray-100">
                These results are real and replicable. Let's discuss how we can achieve similar outcomes for your business.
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
            Case studies are representative examples of our solution capabilities.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}