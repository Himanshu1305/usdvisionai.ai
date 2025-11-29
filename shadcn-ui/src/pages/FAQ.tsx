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
          a: 'Not even a little bit. We handle all the technical stuff—you just need to know your business and what\'s driving you crazy. We\'ll translate "I hate manually entering invoice data" into a working AI system, and we\'ll explain everything in plain English. No jargon, no confusion.',
        },
        {
          q: 'How long does it take to see results?',
          a: 'Most clients start saving time within the first week after we deploy. Like, actual "I didn\'t have to do that task today" time savings. For a full project from start to finish, you\'re usually looking at 2-4 weeks. We move fast because we know you\'re busy.',
        },
        {
          q: 'Can you work with my existing tools and systems?',
          a: 'Almost definitely yes. We integrate with hundreds of platforms—Salesforce, HubSpot, Shopify, QuickBooks, Slack, you name it. If it has an API (which most modern software does), we can connect it. And if it doesn\'t? We\'ll find a workaround.',
        },
      ],
    },
    {
      category: 'Pricing & Investment',
      questions: [
        {
          q: 'How much does AI automation cost?',
          a: 'It depends on what you need, honestly. A simple chatbot might be $5,000. A complex multi-system automation could be $25,000. After our free consultation, we give you a fixed-price quote with everything spelled out—no surprise fees later. Most clients see ROI within 3-6 months.',
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Yep. For bigger projects, we can break payments into milestones (like "after design approval" and "after deployment") or set up monthly installments. Whatever keeps your cash flow healthy. We\'re flexible because we get it—not everyone has $20K sitting around.',
        },
        {
          q: 'Are there ongoing fees after implementation?',
          a: 'Some AI tools have their own subscription costs (like OpenAI\'s API), and we\'ll estimate those upfront so there are no surprises. We also offer optional maintenance packages if you want ongoing support, but there\'s zero obligation. Once it\'s built, it\'s yours.',
        },
      ],
    },
    {
      category: 'Services & Solutions',
      questions: [
        {
          q: 'What industries do you work with?',
          a: 'All of them, really. We\'ve worked with law firms, e-commerce stores, healthcare clinics, manufacturers, real estate agencies—you name it. If your business has repetitive tasks (and what business doesn\'t?), we can automate them. The principles are the same across industries.',
        },
        {
          q: 'Can you integrate with [specific tool]?',
          a: 'Probably! We work with hundreds of platforms. If it\'s a popular tool, we\'ve almost certainly integrated with it before. If it\'s something obscure, we\'ll figure it out—that\'s what we do. Worst case, we\'ll tell you upfront if something truly isn\'t possible.',
        },
        {
          q: 'What\'s the difference between AI automation and regular automation?',
          a: 'Regular automation is like a recipe: "If this happens, do that." It\'s rigid. AI automation can actually think. It understands context, learns from data, and makes decisions. Like, regular automation can forward an email. AI automation can read the email, understand if the customer is upset, and route it to the right person with a priority flag.',
        },
        {
          q: 'Do you provide training for our team?',
          a: 'Absolutely. Every project includes training—we don\'t just build something and disappear. We sit down with your team (virtually or in person), walk them through how everything works, answer their questions, and make sure they feel confident. We also create documentation they can reference later.',
        },
      ],
    },
    {
      category: 'Implementation & Support',
      questions: [
        {
          q: 'Will implementation disrupt our operations?',
          a: 'Nope. We test everything in a safe environment first, then schedule the go-live during your slowest time (like a weekend or after hours). Your team wakes up Monday morning and everything just... works. No downtime, no chaos.',
        },
        {
          q: 'What if something breaks or doesn\'t work as expected?',
          a: 'We fix it, fast. Every project includes post-launch support, so if something goes sideways, you\'re not stuck. We also build error handling into every system—so if something does break, you get an alert immediately and the system tries to fix itself. But if it can\'t, we jump in.',
        },
        {
          q: 'Can we make changes after the system is live?',
          a: 'Of course. Businesses change, and your AI should change with you. Want to add a new feature? Tweak how something works? We can do that. Minor adjustments are often included in your support package. Bigger changes, we\'ll quote separately, but we keep it reasonable.',
        },
        {
          q: 'Do you offer ongoing support?',
          a: 'We do. Some clients want monthly support packages for ongoing tweaks and optimization. Others prefer project-based work and only reach out when they need something new. Both are totally fine—we\'re not going to pressure you into a retainer if you don\'t need one.',
        },
      ],
    },
    {
      category: 'Security & Compliance',
      questions: [
        {
          q: 'Is my data safe?',
          a: 'Yes. We use encrypted connections, follow industry-best security practices, and make sure everything complies with regulations like GDPR, CCPA, and HIPAA (if applicable). Your data stays your data—we don\'t sell it, share it, or do anything sketchy with it.',
        },
        {
          q: 'Do you sign NDAs?',
          a: 'Absolutely. We sign NDAs all the time. If you\'re going to share sensitive business info with us (which you probably will), we\'re happy to put it in writing that we\'ll keep it confidential.',
        },
      ],
    },
    {
      category: 'Results & ROI',
      questions: [
        {
          q: 'How do you measure success?',
          a: 'By the time you save and the money you make (or save). Before we start, we agree on clear goals—like "reduce invoice processing time by 80%" or "handle 500 customer inquiries per month without hiring." Then we track those metrics and show you the results.',
        },
        {
          q: 'What kind of ROI can we expect?',
          a: 'Most clients see 3-10x ROI in the first year. Here\'s a real example: You invest $10,000. The AI saves your team 20 hours per week. If you value that time at $50/hour, that\'s $52,000 in annual savings—a 5x return. And that\'s just year one. Year two, three, four? Pure profit.',
        },
        {
          q: 'Do you guarantee results?',
          a: 'We guarantee the system will work as specified. If we say it\'ll do X, it\'ll do X. We also offer a 30-day satisfaction guarantee—if you\'re not happy with the results, we\'ll make it right or refund your investment. We\'re that confident in what we build.',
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