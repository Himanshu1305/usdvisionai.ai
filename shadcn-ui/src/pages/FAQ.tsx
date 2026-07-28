import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const faqCategories = [
    {
      category: 'India — Pricing & Context',
      questions: [
        {
          question: 'How much does AI automation cost for a small business in India?',
          answer: 'Most small business projects in India start between ₹1–3 lakh for a focused automation (chatbot, lead qualification, or email workflow). Larger multi-process implementations typically run ₹5–15 lakh. Pricing depends on scope, number of integrations, and ongoing support required — we never charge for features you won\'t use. During a free consultation we\'ll scope your specific situation and give you a realistic number with clear ROI projections before you commit to anything.',
        },
        {
          question: 'How long does an AI automation project take from start to results?',
          answer: 'You can typically see your first automated workflow live in 3–4 weeks. Most projects follow a four-step process: Discover (1 week), Design (1–2 weeks), Deploy (1–3 weeks), and Empower (1–2 weeks). We structure every project so you see early wins — a working chatbot or automated email sequence — before we move on to more complex integrations. We don\'t disappear after launch; we stay through the first month to fine-tune based on real usage.',
        },
        {
          question: 'Do I need technical staff to use AI automation?',
          answer: 'No technical staff required. We build systems your existing team can operate after a single training session — no code, no IT department needed. We handle all setup, integration, and configuration ourselves. Most teams are confidently using their new AI systems within a few days of the handover training. If anything breaks or your needs change, we\'re reachable via WhatsApp, email, or video call — no waiting for a ticket queue.',
        },
        {
          question: 'Is my business data safe with AI automation?',
          answer: 'Yes — your data stays private. The AI models we deploy — commercial APIs from providers like OpenAI and Anthropic, or self-hosted open-source models — are used on business/API tiers configured so your business data is not used to train those models. All data in transit is encrypted with SSL/TLS. We implement role-based access controls so only authorised users can see sensitive information, and we can sign NDAs and data processing agreements before any work begins. For regulated industries (healthcare, finance), we can deploy fully on-premises or in your private cloud.',
        },
      ],
    },
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'What is AI automation and how can it help my business?',
          answer: "AI automation uses artificial intelligence to handle repetitive tasks that normally require human effort. Think of it as having a tireless assistant that can answer customer questions 24/7, sort through emails, schedule appointments, generate content, and process data—all without taking breaks or making mistakes. For most businesses, this means saving 20+ hours per week, cutting costs by 40-60%, and being able to serve customers around the clock. It's not about replacing your team; it's about freeing them up to focus on the work that actually grows your business.",
        },
        {
          question: 'How long does it take to implement AI automation?',
          answer: "Most of our projects go live within 3-8 weeks, depending on complexity. We follow a proven four-step process: Discover (1 week), Design (1-2 weeks), Deploy (1-3 weeks), and Empower (1-2 weeks). Simple solutions like chatbots or email automation can be ready in 3-4 weeks. More complex systems involving multiple integrations might take 6-8 weeks. The key is we don't disappear after launch—we stick around to make sure everything works smoothly and your team knows how to use it.",
        },
        {
          question: 'Do I need technical knowledge to use AI automation?',
          answer: "Absolutely not. That's the whole point—we build systems that are simple to use, even if you've never touched a line of code. We handle all the technical setup, integration, and configuration. Then we train your team with hands-on, practical sessions using real examples from your business. Most people are up and running confidently within a few days. If something goes wrong or you have questions, we're just a message away. No tech background needed—if you can use email and a web browser, you can use our AI systems.",
        },
        {
          question: 'What if AI makes mistakes or gives wrong information?',
          answer: "Good question—this is something we take seriously. We build in multiple safeguards: First, we train the AI specifically on your business data and processes, so it knows your context. Second, we set up human review workflows for critical decisions (like financial transactions or legal matters). Third, we continuously monitor performance and fine-tune based on real interactions. Fourth, we design escalation paths so complex issues automatically go to your team. The AI handles the 80% of routine, predictable tasks extremely well. The 20% that needs human judgment gets routed to the right person. And we track accuracy metrics so you always know how the system is performing.",
        },
      ],
    },
    {
      category: 'Costs & ROI',
      questions: [
        {
          question: 'How much does AI automation cost?',
          answer: "Custom pricing based on scope — contact us for a quote. Every project is different, and we price based on what will actually make a difference for your specific situation, not a one-size-fits-all package. Most clients see positive ROI within 6–12 weeks, and we'll walk you through realistic projections during your free consultation so you know exactly what to expect before committing to anything.",
        },
        {
          question: 'What kind of ROI can I expect?',
          answer: "ROI varies by project scope and the processes being automated, but most clients reach payback well within their first year. The return typically comes from three places: direct cost savings (less manual labor), revenue growth (faster response times, more leads handled), and freed capacity (your team works on what grows the business). As an illustration of what's typically achievable, automating lead qualification often reclaims 15–20 hours per week per person, and automating routine customer support can cut those support costs by roughly 40–60%. Rather than promise a headline number, we'll walk you through realistic projections for your specific situation during a free consultation.",
        },
        {
          question: 'Are there any hidden costs I should know about?',
          answer: "We believe in transparency, so here's the full picture: Initial setup includes strategy, design, development, integration, and training. Monthly costs cover hosting, AI model usage (like ChatGPT or Claude API calls), maintenance, updates, and support. Some third-party tools we integrate with (like your CRM or email platform) may have their own fees, but we'll tell you about those upfront. There are no surprise charges. If we recommend adding a feature or scaling up, we discuss costs before doing any work. Most clients find the total cost is still 60-80% less than hiring additional staff to do the same work manually.",
        },
        {
          question: 'Do you offer payment plans or financing?',
          answer: "Yes, we understand cash flow matters. For larger projects, we offer milestone-based payments spread across the implementation timeline. For example, 30% to start discovery and design, 40% when we begin development, and 30% at launch. We also offer monthly retainer packages where the setup cost is spread over 6-12 months along with ongoing support. Our goal is to make AI automation accessible without straining your budget. During your free consultation, we'll discuss options that work for your financial situation.",
        },
      ],
    },
    {
      category: 'Implementation & Integration',
      questions: [
        {
          question: 'Will AI automation work with my existing tools and software?',
          answer: "Almost certainly yes. We specialize in connecting AI to the tools you already use—whether that's your CRM (HubSpot, Salesforce, Zoho), email platform (Gmail, Outlook), project management (Asana, Monday), e-commerce (Shopify, WooCommerce), or anything else. We use integration platforms like Make, Zapier, and n8n that connect to thousands of apps. If you're using something custom or proprietary, we can build direct API integrations. The whole point is to enhance your existing workflow, not force you to change everything. During discovery, we map out all your current tools and design the automation to fit seamlessly into how you already work.",
        },
        {
          question: 'What happens to my data? Is it secure?',
          answer: "Your data security is our top priority. Here's how we protect it: All data transmission is encrypted (SSL/TLS). Our practices are aligned with SOC 2 and ISO 27001 security frameworks. The AI models we use (commercial APIs from providers like OpenAI and Anthropic) are configured so they don't train on your data—your information stays private. We implement role-based access controls so only authorized people can access sensitive information. Regular security audits and updates keep systems protected. We can sign NDAs and data processing agreements. For highly sensitive data (like healthcare or financial), we can deploy on-premises or in your private cloud. We're happy to walk through our security measures in detail during your consultation.",
        },
        {
          question: 'Can I start small and scale up later?',
          answer: "Absolutely—in fact, we recommend it. Most clients start with one high-impact use case (like a chatbot for customer support or lead qualification automation) to prove value quickly. Once you see results, we expand to other areas. This approach has several benefits: lower initial investment, faster time to value, easier change management for your team, and you learn what works before scaling. All our systems are built to scale, so when you're ready to add more features or handle higher volume, it's straightforward. Think of it like building blocks—start with the foundation, then add pieces as you grow.",
        },
        {
          question: 'What if I want to make changes after launch?',
          answer: "Changes are expected and encouraged—your business evolves, and your AI should too. All our packages include a post-launch optimization period where we fine-tune based on real-world usage. After that, you have options: monthly retainer for ongoing updates and improvements, pay-as-you-go for specific changes, or we can train your team to make simple updates themselves. Most clients choose a monthly support package because AI systems perform best when continuously optimized based on new data and feedback. We track performance metrics and proactively suggest improvements to keep your ROI growing over time.",
        },
      ],
    },
    {
      category: 'Specific Solutions',
      questions: [
        {
          question: 'Can AI really handle customer support as well as humans?',
          answer: "For 70-80% of customer inquiries, yes—and often better. AI excels at handling common questions (hours, pricing, how-to guides, order status) instantly, 24/7, in multiple languages. It never gets tired, frustrated, or forgets information. Where humans are still essential is complex problem-solving, emotional situations, and judgment calls. That's why we build hybrid systems: AI handles the routine stuff instantly, and escalates anything complex to your human team with full context. The result? Your customers get faster responses, your support team handles fewer repetitive tickets, and satisfaction scores go up. In practice, moving routine inquiries from multi-hour waits to instant AI responses tends to lift satisfaction scores, because customers no longer wait hours for simple answers.",
        },
        {
          question: 'How does AI lead generation work?',
          answer: "AI lead generation automates the entire top-of-funnel process. Here's how: AI researches potential customers based on your ideal customer profile (industry, company size, location, etc.). It enriches leads with contact information, company details, and relevant insights. It scores leads based on fit and behavior (who's visiting your website, engaging with content, etc.). It sends personalized outreach via email or LinkedIn that sounds human, not robotic. It follows up automatically based on responses (or lack thereof). It qualifies leads with conversational questions before they reach your sales team. The result? Your sales team gets a steady stream of warm, qualified leads without spending hours on research and cold outreach. In practice, teams that automate research and outreach this way often see several times more qualified leads reaching sales, without adding hours of manual prospecting.",
        },
        {
          question: 'What is content marketing automation and how does it help?',
          answer: "Content marketing automation uses AI to create, schedule, and optimize content across all your channels—blogs, social media, emails, ads, and more. Here's what it does: generates blog posts and articles based on your topics and brand voice, creates social media posts optimized for each platform (LinkedIn, Instagram, Twitter, Facebook), writes email newsletters with personalized content, designs ad copy and tests variations, optimizes everything for SEO with keyword research, schedules posts at optimal times for engagement, and tracks performance to improve future content. In practice, this lets a small team produce several times more content and serve more clients without adding headcount.",
        },
        {
          question: 'Can AI help with voice calls and phone support?',
          answer: "Yes, and it's one of our most popular services. AI voice assistants can answer calls 24/7, handle appointment scheduling, qualify leads over the phone, provide information and answer FAQs, route calls to the right department, take messages with perfect accuracy, and even conduct follow-up calls. They sound natural and conversational—not robotic. We use advanced voice AI platforms like VAPI, Retell AI, and ElevenLabs. In practice, letting patients book, reschedule, or cancel appointments anytime by phone — without waiting for office hours — tends to reduce no-show rates and frees front-desk staff to focus on in-person patient care instead of being glued to the phone.",
        },
      ],
    },
    {
      category: 'Training & Support',
      questions: [
        {
          question: 'Do you provide training for my team?',
          answer: "Yes, training is a core part of every project. We don't just hand you a system and disappear—we make sure your team knows how to use it confidently. Our training includes hands-on sessions with your actual data and workflows (not generic examples), step-by-step guides customized for your business, recorded videos you can reference anytime, ongoing Q&A sessions during the first month, and dedicated support channels (email, chat, or phone). We tailor the training to different roles—what your customer service team needs to know is different from what your manager needs. Most teams are comfortable using the system within a few days, and we're always available if questions come up later.",
        },
        {
          question: 'What kind of ongoing support do you offer?',
          answer: "We offer several support tiers depending on your needs. All clients get email support with response within 24 hours, access to our knowledge base and video tutorials, and monthly performance reports showing how the AI is performing. Most clients choose a monthly retainer that includes priority support (same-day response), proactive monitoring and optimization, regular check-ins to discuss improvements, updates and new features as they become available, and troubleshooting and bug fixes. For enterprise clients, we offer dedicated account management with weekly strategy calls. The key is we don't disappear after launch—AI systems perform best when continuously optimized, and we're here to make sure you keep getting better results over time.",
        },
        {
          question: 'What if something breaks or stops working?',
          answer: "First, we build redundancy and monitoring into every system so issues are rare. But if something does go wrong, here's what happens: automated monitoring alerts us immediately (often before you notice), we have escalation protocols based on severity (critical issues get immediate attention), we maintain backups so no data is lost, we have rollback procedures to restore previous working versions if needed, and we communicate clearly about what happened and how we're fixing it. For clients on monthly support plans, we typically resolve issues within hours. We also conduct regular maintenance to prevent problems before they occur. Our goal is 99.9% uptime, and we track this metric transparently.",
        },
      ],
    },
  ];

  // Generate FAQ structured data for SEO
  const faqStructuredData = {
    mainEntity: faqCategories.flatMap(category =>
      category.questions.map(q => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: q.answer,
        },
      }))
    ),
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Frequently Asked Questions - AI Automation | USD VISION AI"
        description="Get answers to common questions about AI automation, implementation, costs, ROI, security, and support. Learn how AI can transform your business operations and save 20+ hours per week."
        keywords="AI automation FAQ, AI implementation questions, AI automation costs, AI ROI, AI security, AI support, business automation questions, AI chatbot FAQ, workflow automation help"
      />
      <StructuredData type="FAQPage" data={faqStructuredData} />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <div className="inline-flex items-center gap-2 bg-[#c9a961]/10 border border-[#c9a961]/30 px-4 py-2 rounded-full mb-6">
              <HelpCircle className="w-4 h-4 text-[#c9a961]" />
              <span className="text-sm text-[#c9a961] font-semibold">Your Questions Answered</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              <span className="gradient-text">
                Frequently Asked Questions
              </span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Everything you need to know about AI automation, implementation, costs, and how we can help transform your business.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-4xl space-y-12">
          {faqCategories.map((category, categoryIndex) => (
            <FadeInSection key={categoryIndex} delay={categoryIndex * 100}>
              <Card className="luxury-card">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6 text-[#c9a961] font-serif">
                    {category.category}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((item, index) => (
                      <AccordionItem
                        key={index}
                        value={`item-${categoryIndex}-${index}`}
                        className="border border-[#c9a961]/20 rounded-lg px-6 bg-transparent/30"
                      >
                        <AccordionTrigger className="text-left hover:text-[#c9a961] transition-colors py-4">
                          <span className="text-lg font-semibold text-white pr-4">
                            {item.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-100 leading-relaxed pb-4 pt-2">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <FadeInSection>
        <section className="py-24 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-12 text-center">
                <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">
                  Still Have Questions?
                </h2>
                <p className="text-xl mb-8 text-gray-100">
                  We're here to help. Schedule a free consultation and we'll answer all your questions about how AI automation can transform your business.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full">
                    Schedule Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </div>
  );
}