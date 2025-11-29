import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'Do I need technical knowledge to work with USD VISION AI?',
          a: 'Not at all. We handle all the technical stuff. You just need to know your business and what problems you want to solve. We translate your needs into working AI systems and explain everything in plain English.',
        },
        {
          q: 'How long does it take to see results?',
          a: 'Most clients start seeing time savings within the first week of deployment. For standard projects, you can expect fully operational systems in 2-4 weeks.',
        },
        {
          q: 'Can you work with my existing tools and systems?',
          a: 'Absolutely. We specialize in integrating AI with your current tech stack—whether it\'s CRM, email, project management, or custom software. We make everything work together seamlessly.',
        },
      ],
    },
    {
      category: 'Pricing & Investment',
      questions: [
        {
          q: 'How much does AI automation cost?',
          a: 'Every project is unique, so pricing depends on scope and complexity. After our free consultation, we provide transparent, fixed-price quotes with no hidden fees. Most projects range from $5,000 to $25,000.',
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Yes, we offer flexible payment structures for larger projects. We can break payments into milestones or set up monthly installments—whatever works best for your cash flow.',
        },
        {
          q: 'Are there ongoing fees after implementation?',
          a: 'Some AI tools have subscription costs (like OpenAI API usage), which we estimate upfront. We also offer optional maintenance and support packages, but there\'s no obligation.',
        },
      ],
    },
    {
      category: 'Services & Solutions',
      questions: [
        {
          q: 'What industries do you work with?',
          a: 'We work with businesses across all industries—from professional services and e-commerce to healthcare and manufacturing. If you have repetitive processes, we can automate them.',
        },
        {
          q: 'Can you integrate with [specific tool]?',
          a: 'Most likely, yes. We work with hundreds of platforms including Salesforce, HubSpot, Shopify, QuickBooks, Slack, and more. If it has an API, we can connect it.',
        },
        {
          q: 'What\'s the difference between AI automation and regular automation?',
          a: 'Regular automation follows fixed rules (if this, then that). AI automation can understand context, learn from data, and make intelligent decisions—like understanding customer intent or drafting personalized responses.',
        },
        {
          q: 'Do you provide training for our team?',
          a: 'Yes, comprehensive training is included in every project. We ensure your team knows how to use, manage, and get the most value from the AI systems we build.',
        },
      ],
    },
    {
      category: 'Implementation & Support',
      questions: [
        {
          q: 'Will implementation disrupt our operations?',
          a: 'No. We design implementations to be seamless and non-disruptive. We test everything thoroughly in a staging environment before going live, and we schedule deployments during low-activity periods.',
        },
        {
          q: 'What if something breaks or doesn\'t work as expected?',
          a: 'We include post-launch support with every project. If issues arise, we fix them quickly at no additional cost during the support period. We also build robust error handling into every system.',
        },
        {
          q: 'Can we make changes after the system is live?',
          a: 'Absolutely. We design systems to be flexible and scalable. You can request modifications, and we\'ll implement them efficiently. Minor tweaks are often included in your support package.',
        },
        {
          q: 'Do you offer ongoing support?',
          a: 'Yes. We offer monthly support and optimization packages if you want ongoing assistance. Many clients start with project-based work and add support later as their needs evolve.',
        },
      ],
    },
    {
      category: 'Security & Compliance',
      questions: [
        {
          q: 'Is my data safe?',
          a: 'Yes. We follow industry-best security practices, use encrypted connections, and ensure all data handling complies with relevant regulations (GDPR, CCPA, HIPAA where applicable).',
        },
        {
          q: 'Do you sign NDAs?',
          a: 'Absolutely. We\'re happy to sign NDAs and confidentiality agreements before discussing your business processes or sensitive information.',
        },
      ],
    },
    {
      category: 'Results & ROI',
      questions: [
        {
          q: 'How do you measure success?',
          a: 'We measure success by the time you save, costs you reduce, and revenue you gain. Before starting, we establish clear KPIs and track them throughout the project.',
        },
        {
          q: 'What kind of ROI can we expect?',
          a: 'Most clients see 3-10x ROI within the first year. For example, if you invest $10,000 and save 20 hours per week (valued at $50/hour), that\'s $52,000 in annual savings—a 5x return.',
        },
        {
          q: 'Do you guarantee results?',
          a: 'We guarantee that the systems we build will work as specified. We also offer a 30-day satisfaction guarantee—if you\'re not happy with the results, we\'ll make it right or refund your investment.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="FAQ - USD VISION AI"
        description="Get answers to common questions about AI automation, pricing, implementation, and ROI. Learn how USD VISION AI can transform your business with intelligent automation."
        keywords="AI automation FAQ, AI implementation questions, AI pricing, business automation answers"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-xl text-gray-400">
            Everything you need to know about AI automation and working with us
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-4xl space-y-12">
          {faqs.map((section, index) => (
            <div key={index}>
              <h2 className="text-3xl font-bold mb-6 text-[#c9a961] font-serif">{section.category}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {section.questions.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`${index}-${idx}`}
                    className="luxury-card px-6 rounded-xl"
                  >
                    <AccordionTrigger className="text-left text-lg font-semibold text-gray-300 hover:text-[#c9a961] py-6">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base leading-relaxed pb-6">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">Still Have Questions?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Let's talk. We're here to help you understand how AI can transform your business.
          </p>
          <a href="/contact">
            <button className="btn-premium px-8 py-4 rounded-full font-semibold text-lg">
              Schedule a Free Consultation
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}