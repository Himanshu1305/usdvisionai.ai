import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'Do I need technical knowledge to work with you?',
          a: 'Not at all. We handle all the technical stuff. You just need to know your business and what problems you want to solve. We translate your needs into working AI systems and explain everything in plain English.',
        },
        {
          q: 'How long does it take to see results?',
          a: 'Most clients start seeing time savings within the first week of deployment. For standard projects, you can expect fully operational systems in 2-4 weeks. Complex enterprise solutions typically take 4-8 weeks.',
        },
        {
          q: 'What if I already have some automation in place?',
          a: "Perfect! We can work with your existing systems. We'll assess what you have, identify gaps, and build solutions that integrate seamlessly with your current setup.",
        },
      ],
    },
    {
      category: 'Pricing & Investment',
      questions: [
        {
          q: 'How much does AI automation cost?',
          a: 'Every business is different, so we create custom quotes based on your specific needs. Projects typically range from a few thousand to tens of thousands of dollars. The good news? Most clients see ROI within 3-6 months through time savings and efficiency gains.',
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Yes. We understand that cash flow matters. We offer flexible payment structures including milestone-based payments and monthly installments for larger projects.',
        },
        {
          q: 'Are there any ongoing costs?',
          a: "Some AI tools have subscription fees (like OpenAI, Make, or n8n), but we're transparent about all costs upfront. We also offer optional maintenance packages if you want ongoing support and optimization.",
        },
      ],
    },
    {
      category: 'Services & Solutions',
      questions: [
        {
          q: 'What industries do you work with?',
          a: 'We work with businesses across various sectors—from professional services and e-commerce to healthcare and real estate. If you have repetitive processes, we can automate them.',
        },
        {
          q: 'Can you integrate with our existing software?',
          a: 'Most likely, yes. We work with popular platforms like Salesforce, HubSpot, Shopify, QuickBooks, and hundreds of others. If your software has an API or supports integrations, we can connect it.',
        },
        {
          q: "What's the difference between AI automation and regular automation?",
          a: 'Regular automation follows fixed rules: "If this happens, do that." AI automation can understand context, make decisions, and handle variations. For example, an AI chatbot can understand different ways customers ask the same question, while a regular bot needs exact keyword matches.',
        },
        {
          q: 'Do you provide AI training for our team?',
          a: 'Absolutely. We believe in empowering your team. Every project includes hands-on training so your staff can confidently use tools like ChatGPT, Perplexity, and automation platforms in their daily work.',
        },
      ],
    },
    {
      category: 'Implementation & Support',
      questions: [
        {
          q: 'Will automation disrupt our current operations?',
          a: 'No. We implement systems carefully to avoid disruption. We test everything thoroughly before going live and can deploy during off-hours if needed.',
        },
        {
          q: 'What happens if something breaks?',
          a: "We build robust systems with error handling and monitoring. If something does go wrong, we're notified immediately. All projects include post-launch support, and we're available to fix issues quickly.",
        },
        {
          q: 'Can we make changes after the system is deployed?',
          a: 'Of course. Business needs evolve, and your systems should too. We can modify, expand, or optimize your automations as your requirements change.',
        },
        {
          q: 'Do you offer ongoing support?',
          a: 'Yes. We offer maintenance packages that include monitoring, updates, optimizations, and priority support. You can also reach out on a project basis when you need changes.',
        },
      ],
    },
    {
      category: 'Security & Compliance',
      questions: [
        {
          q: 'Is our data safe?',
          a: 'Data security is a top priority. We follow industry best practices, use encrypted connections, and never store sensitive data unnecessarily. We can also sign NDAs and work within your security requirements.',
        },
        {
          q: 'Are your solutions GDPR compliant?',
          a: 'Yes. We design systems with privacy regulations in mind, including GDPR, CCPA, and other data protection laws. We can help you maintain compliance as part of the implementation.',
        },
      ],
    },
    {
      category: 'Results & ROI',
      questions: [
        {
          q: 'How do you measure success?',
          a: 'We focus on metrics that matter to your business: time saved, costs reduced, revenue increased, and errors eliminated. Before starting, we define clear success criteria together.',
        },
        {
          q: 'What kind of ROI can we expect?',
          a: "Most clients see 3-10x ROI within the first year. For example, if you invest $10,000 and save 20 hours per week (valued at $50/hour), that's $52,000 in annual savings—a 5x return.",
        },
        {
          q: "What if the automation doesn't deliver results?",
          a: "We stand behind our work. If the system doesn't perform as promised within 30 days, we'll make it right or refund your investment. Your success is our success.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            Everything you need to know about AI automation and working with USD VISION AI
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="pb-20 px-6">
        <div className="container mx-auto max-w-4xl space-y-12">
          {faqs.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h2 className="text-3xl font-bold mb-6">{section.category}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {section.questions.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faqIndex}
                    value={`${sectionIndex}-${faqIndex}`}
                    className="border-2 border-gray-200 rounded-lg px-6"
                  >
                    <AccordionTrigger className="text-left text-lg font-semibold hover:text-blue-600">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 text-base leading-relaxed pt-2 pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-3xl">
          <Card className="border-2">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-xl text-gray-600 mb-8">
                We're here to help. Book a free consultation and let's talk about your specific situation.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                  Schedule Free Consultation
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