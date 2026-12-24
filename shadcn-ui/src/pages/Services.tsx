import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bot, Workflow, Mail, MessageSquare, Calendar, FileText, Database, Sparkles, Brain, ArrowRight, Phone, Globe, Code, Target, PenTool, Headphones, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: 'AI Automation',
      description: 'Deploy intelligent AI agents and automation systems that handle complex tasks, make decisions, and run 24/7 without supervision. From process orchestration to RPA integration—we build automation that actually thinks.',
      features: [
        'Autonomous AI agents for complex decision-making',
        'End-to-end workflow orchestration',
        'RPA + AI combined for maximum coverage',
        'Process mining to find bottlenecks',
        '70% reduction in processing time',
        '24/7 autonomous operations with error handling',
      ],
      link: '/services/ai-automation',
    },
    {
      icon: Target,
      title: 'AI Readiness Review',
      description: 'More AI pilots than evidence? We review every AI initiative against what it has actually shown, what a mistake would cost and how fast you could undo it. Vendor-neutral, fixed fee, with a 90-day plan your board can act on.',
      features: ['Every AI initiative mapped: Bet, Build, Bound or Avoid', 'Ranked risks, each with a fix and an owner', 'Evidence checklist for projects you fund or renew', 'Two-page board summary and 90-day plan', 'Free 30-minute scoping call'],
      link: '/services/ai-readiness-review',
    },
    {
      icon: Brain,
      title: 'AI Consulting & Strategy',
      description: 'Not sure where to start with AI? We sit down with you, look at your business, and figure out exactly where AI can make the biggest impact. No fluff, no overselling—just honest advice on what will actually move the needle for you.',
      features: ['Free initial assessment', 'Custom AI roadmap for your business', 'Technology stack recommendations', 'ROI projections and timeline', 'Ongoing strategic guidance'],
      link: '/services/ai-consulting',
    },
    {
      icon: Code,
      title: 'AI Software Development',
      description: 'Custom AI-powered applications built from the ground up for your business. We integrate frontier LLMs, build scalable cloud-native APIs, and deliver production-ready software with enterprise-grade security and compliance.',
      features: [
        'Custom AI application development',
        'LLM integration (OpenAI, Anthropic, Google)',
        'Cloud-native architecture (AWS / Azure / GCP)',
        'Robust, well-documented API development',
        'Model fine-tuning on your proprietary data',
        'SOC 2, GDPR, and compliance-ready builds',
      ],
      link: '/services/ai-software-development',
    },
    {
      icon: Bot,
      title: 'Intelligent AI Chatbots & Voice AI',
      description: 'Your customers have questions at 2 AM. Your team is asleep. But your AI assistant? It\'s wide awake—answering questions via chat or phone, booking appointments, and qualifying leads while you rest. We build conversational AI that actually understands what people are asking, whether they type it or say it.',
      features: [
        'Works 24/7 via chat and phone (never calls in sick)',
        'AI-powered phone answering and call routing',
        'Voice assistants with natural conversation flow',
        'Automated appointment booking via voice',
        'Call transcription and sentiment analysis',
        'Speaks multiple languages fluently',
        'Connects to your CRM automatically',
        'Sounds human, not robotic',
        'Pre-qualifies leads before they hit your inbox',
        'Integration with VAPI, Retell AI, and ElevenLabs',
      ],
    },
    {
      icon: Target,
      title: 'Lead Generation & Sales Automation',
      description: 'Stop chasing cold leads and let AI find the hot ones for you. We build systems that automatically research prospects, score leads based on their behavior, send personalized outreach, and keep your pipeline full—while you focus on closing deals, not hunting for them.',
      features: [
        'Automated prospect research and enrichment',
        'AI-powered lead scoring and qualification',
        'Personalized email sequences that sound human',
        'LinkedIn outreach automation',
        'CRM integration and pipeline management',
        'Follow-up sequences that never forget',
        'A/B testing for optimal conversion',
        'Real-time lead notifications',
        'Sales analytics and forecasting',
        'Integration with Make, Zapier, and your CRM',
      ],
    },
    {
      icon: Headphones,
      title: 'Customer Support Automation',
      description: 'Your support team is drowning in tickets. Same questions over and over. We build AI systems that handle 80% of common inquiries instantly—via chat, email, or phone—so your human team can focus on the complex stuff that actually needs a person.',
      features: [
        'Multi-channel support (chat, email, phone, social)',
        'Instant answers to common questions 24/7',
        'Smart ticket routing to the right person',
        'Automatic ticket categorization and prioritization',
        'Sentiment analysis to catch frustrated customers',
        'Knowledge base that learns from every interaction',
        'Escalation to humans when needed',
        'Support analytics and performance tracking',
        'Integration with Zendesk, Intercom, Freshdesk',
        'Reduces support costs by 60-80%',
      ],
    },
    {
      icon: PenTool,
      title: 'Content Marketing Automation',
      description: 'Content marketing takes forever. Writing blogs, creating social posts, optimizing for SEO—it\'s a full-time job. We use AI to generate high-quality content, schedule posts across platforms, and track what\'s working. You get consistent content without the constant grind.',
      features: [
        'AI-generated blog posts and articles',
        'Social media content creation and scheduling',
        'SEO optimization and keyword research',
        'Email newsletter creation and automation',
        'Video script writing and storyboarding',
        'Ad copy generation and A/B testing',
        'Content calendar management',
        'Performance analytics and insights',
        'Brand voice consistency across all content',
        'Integration with ChatGPT, Claude, and content platforms',
      ],
      link: '/services/ai-content-studio',
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'You know that thing where Sarah has to download a file, copy data into a spreadsheet, then email it to three people, who each do their own manual steps? Yeah, we make all of that happen automatically. One trigger, everything flows. No more bottlenecks, no more "waiting on Sarah."',
      features: ['Connect all your tools together', 'Works across different platforms', 'Catches errors before they become problems', 'Triggers actions based on what happens', 'Gets faster as your business grows'],
    },
    {
      icon: Mail,
      title: 'Email Intelligence',
      description: 'Your inbox is a mess. Important stuff gets buried under newsletters and spam. AI can sort through it all, flag what actually matters, and even draft replies that sound like you wrote them. It\'s like having an assistant who knows exactly how you communicate.',
      features: ['Automatically sorts incoming emails', 'Writes replies in your voice', 'Flags urgent messages instantly', 'Follows up when you forget', 'Detects if someone\'s upset or happy'],
    },
    {
      icon: Globe,
      title: 'AI-Powered Website & Landing Page Creation',
      description: 'Need a website or landing page fast? We use AI tools to design, build, and optimize stunning websites in days—not months. From simple landing pages to complex e-commerce sites, we handle everything: design, content, SEO, and conversion optimization.',
      features: [
        'Custom website design using AI tools',
        'Landing page creation and A/B testing',
        'SEO automation and content generation',
        'Mobile-responsive design',
        'E-commerce setup and optimization',
        'Fast turnaround (days, not months)',
        'Integration with your marketing tools',
        'Conversion rate optimization',
        'Ongoing maintenance and updates',
      ],
    },
    {
      icon: Code,
      title: 'AI Training & Enablement',
      description: 'Your team keeps hearing about ChatGPT and AI tools but doesn\'t know where to start. We show them exactly how to use these tools in their actual daily work—not some generic tutorial. By the end, they\'ll wonder how they ever worked without AI.',
      features: ['Hands-on practice, not boring slides', 'Learn the exact tools you\'ll use', 'Real examples from your industry', 'We stick around to answer questions', 'Custom guides for your team'],
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Stop playing email ping-pong trying to find a meeting time. AI handles the back-and-forth, checks everyone\'s availability, books the room, sends reminders, and even reschedules when someone cancels. Your calendar just... works.',
      features: ['Books meetings automatically', 'Syncs with everyone\'s calendars', 'Sends reminders so people show up', 'Manages your availability rules', 'Handles different time zones'],
    },
    {
      icon: MessageSquare,
      title: 'Social Media Automation',
      description: 'You want to post consistently on social media, but who has time to log in every day? AI schedules your posts, tracks what\'s working, responds to comments, and keeps your brand visible—even when you\'re focused on running your business.',
      features: ['Schedules posts across platforms', 'Auto-posts at the best times', 'Tracks engagement and growth', 'Responds to common questions', 'Works on Instagram, LinkedIn, Twitter, Facebook'],
    },
    {
      icon: FileText,
      title: 'Document Intelligence',
      description: 'Got a pile of invoices, contracts, or forms that someone has to manually type into your system? AI reads them, pulls out the important data, and drops it exactly where it needs to go. No more data entry drudgery.',
      features: ['Extracts data from any document', 'Knows what type of document it is', 'Creates templates automatically', 'Keeps track of versions', 'Ensures compliance requirements are met'],
    },
    {
      icon: Database,
      title: 'Data Transformation',
      description: 'Your data is scattered across five different systems, formatted differently, and nobody can make sense of it. We clean it up, connect it all, and turn it into dashboards that actually tell you what\'s happening in your business. Real insights, not just pretty charts.',
      features: ['Cleans messy data automatically', 'Connects all your data sources', 'Updates in real-time', 'Creates custom dashboards', 'Predicts trends before they happen'],
      link: '/services/data-analytics',
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: 'Sometimes you need something that doesn\'t fit in a box. Maybe it\'s a unique process your industry has, or a specific problem nobody else solves. We build AI systems from scratch that fit exactly how your business works—not the other way around.',
      features: ['Built specifically for you', 'Connects to any system you use', 'Grows with your business', 'Continuously improves over time', 'Dedicated support from our team'],
    },
  ];

  // Service structured data for SEO
  const serviceStructuredData = services.map(service => ({
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: 'USD VISION AI',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.title,
      itemListElement: service.features.map((feature, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feature,
        },
      })),
    },
  }));

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Automation Services - USD VISION AI"
        description="Transform your operations with intelligent AI solutions. From AI consulting to chatbots, voice AI, lead generation, customer support, content marketing, and workflow automation—we build systems that save time, reduce costs, and drive growth."
        keywords="AI consulting, AI automation services, AI chatbots, voice AI, call automation, lead generation automation, customer support automation, content marketing automation, workflow automation, email automation, AI training, custom AI solutions, business process automation, AI website builder"
      />
      {serviceStructuredData.map((data, index) => (
        <StructuredData key={index} type="Service" data={data} />
      ))}
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-10 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              Transform Your Operations With{' '}
              <span className="gradient-text">
                AI-Driven Solutions
              </span>
            </h1>
            <p className="text-xl text-gray-100">
              We build intelligent systems that save time, reduce costs, and drive growth—so you can focus on what matters most.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-12 md:pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <FadeInSection key={index} delay={index * 50}>
                <Card className="luxury-card hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-[#c9a961]/20">
                      <service.icon className="w-7 h-7 text-black" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3 text-[#c9a961] font-serif">{service.title}</h3>
                    <p className="text-gray-100 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-100">
                          <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    {service.link && (
                      <div className="mt-6 pt-4 border-t border-[#c9a961]/20">
                        <Link to={service.link} className="inline-flex items-center text-sm text-[#c9a961] font-medium hover:underline">
                          Explore this service
                          <ArrowRight className="ml-1 w-4 h-4" />
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <FadeInSection>
        <section className="py-12 md:py-16 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">Why Choose USD VISION AI?</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold text-[#c9a961] mb-2">60%</div>
                <p className="text-gray-100">Average cost reduction</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#c9a961] mb-2">20+</div>
                <p className="text-gray-100">Hours saved per week</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#c9a961] mb-2">24/7</div>
                <p className="text-gray-100">Automated operations</p>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* CTA */}
      <section className="py-12 md:py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="luxury-card border-[#c9a961]/30">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">
                Let's Make You More Profitable
              </h2>
              <p className="text-xl mb-8 text-gray-100">
                We're in the business of transforming yours. Schedule a consultation to explore what's possible.
              </p>
              <Link to="/contact">
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full">
                  Start Your Transformation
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