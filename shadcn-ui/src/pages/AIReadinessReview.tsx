import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ClipboardCheck, Scale, Undo2, Lock, Users, Calculator, CheckCircle2 } from 'lucide-react';

const MAIL = 'mailto:contact@usdvisionai.com?subject=' + encodeURIComponent('AI Readiness Review: scoping call') +
  '&body=' + encodeURIComponent('Hello USD Vision AI Team,\n\nWe would like a free 30-minute scoping call for an AI Readiness Review.\n\nOrganisation:\nCountry and time zone:\nWhat we want reviewed (all AI work, one project, or a vendor):\nRough number of AI initiatives:\nAny deadline (board meeting, renewal, launch):\n\nThank you');

export default function AIReadinessReview() {
  const areas = [
    { icon: ClipboardCheck, title: 'Portfolio', text: 'Every AI initiative in one view: who owns it, what benefit it is meant to deliver, what it costs, and whether anyone has measured it.' },
    { icon: Scale, title: 'Evidence', text: 'Does it work on your real cases, not just in a demo? We check how each system was tested, on what data, and against what baseline.' },
    { icon: Undo2, title: 'Consequence and reversibility', text: 'What happens when it is wrong, who notices, and how fast you can undo it. This decides how much authority a system should get.' },
    { icon: Lock, title: 'Data and permissions', text: 'What data each system touches, which tools staff actually use, and whether agents can act beyond what anyone intended.' },
    { icon: Users, title: 'People and skills', text: 'Who reviews AI output, whether that review is real or a rubber stamp, and which skills you are at risk of losing.' },
    { icon: Calculator, title: 'Economics', text: 'The full cost, including review time, maintenance and vendor lock-in, set against benefits you can actually observe.' },
  ];

  const outputs = [
    'An AI portfolio map placing each initiative in Bet, Build, Bound or Avoid, with the reason',
    'Your top risks, ranked, each with a specific fix and an owner',
    'An evidence checklist for every project you are about to fund, launch or renew',
    'A 90-day plan: what to scale, what to fix, what to pause and what to stop',
    'A two-page summary your board or leadership team can read in five minutes',
    'Optional: a working session for your team, using our free Academy exercises',
  ];

  const steps = [
    { n: '1', t: 'Free scoping call', d: '30 minutes. We agree what to review, who we need to speak to and a fixed fee. No obligation.' },
    { n: '2', t: 'Documents and interviews', d: 'You share what exists: project list, test results, contracts, policies. We speak with five to eight people who own or use the systems.' },
    { n: '3', t: 'Evidence review', d: 'We test claims against evidence, look at real examples, and place every initiative on the Bet, Build, Bound, Avoid map.' },
    { n: '4', t: 'Findings workshop', d: 'We walk your leadership team through the findings, agree priorities and hand over the report and 90-day plan.' },
  ];

  const formats = [
    { t: 'Full AI Readiness Review', d: 'Everything AI across your organisation: portfolio, evidence, risk, people and economics. Typically two to three weeks.' },
    { t: 'Single decision review', d: '“Should we ship this?” One AI system or project, reviewed before launch or expansion. Typically one week.' },
    { t: 'AI vendor due diligence', d: 'Before you sign or renew: we test the vendor’s claims, contract terms, data use and exit options. Typically one week.' },
  ];

  const faqs = [
    { q: 'Do you sell AI tools or earn commission from vendors?', a: 'No. We take no commission or referral fees from AI vendors, so our only incentive is to give you an accurate answer, including “do not buy this”.' },
    { q: 'What does it cost?', a: 'A fixed fee agreed after the free scoping call, based on how many initiatives and people are involved. You know the full price before we start, and there are no hourly surprises.' },
    { q: 'Do we have to share confidential data?', a: 'As little as possible. We sign an NDA before any documents change hands, work with samples and summaries wherever we can, and never put your data into public AI tools.' },
    { q: 'We only have one or two AI pilots. Is it worth it?', a: 'Often that is the best time. A single decision review before you scale a pilot is far cheaper than unwinding a system that has spread across the business.' },
    { q: 'Do you work with organisations in other countries?', a: 'Yes. Reviews run remotely, in English, across time zones, so location is rarely a barrier.' },
    { q: 'What happens after the review?', a: 'You own the report and plan, and you can act on it yourselves. If you want help with what comes next, building, fixing or training, we can quote for that separately.' },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Readiness Review: Fund, Fix or Stop Your AI Projects | USD Vision AI"
        description="A vendor-neutral AI Readiness Review. Find out which AI projects to scale, fix, pause or stop, with a portfolio map, ranked risks and a 90-day plan. Free scoping call."
        keywords="AI readiness review, AI readiness assessment, AI audit, AI governance review, AI portfolio review, AI vendor due diligence"
      />
      <StructuredData type="Service" data={{
        name: 'AI Readiness Review',
        url: 'https://usdvisionai.com/services/ai-readiness-review',
        description: 'A vendor-neutral review of your AI initiatives: portfolio, evidence, consequence, data, people and economics, with a 90-day plan.',
        provider: { '@type': 'Organization', name: 'USD Vision AI LLP', url: 'https://usdvisionai.com' },
        areaServed: 'Worldwide',
        serviceType: 'AI Readiness Assessment',
      }} />
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usdvisionai.com/services' },
          { '@type': 'ListItem', position: 3, name: 'AI Readiness Review', item: 'https://usdvisionai.com/services/ai-readiness-review' },
        ],
      }} />
      <StructuredData type="FAQPage" data={{
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }} />
      <Navigation />

      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <FadeInSection>
            <span className="px-4 py-2 bg-[#c9a961]/10 text-[#c9a961] border border-[#c9a961]/30 rounded-full text-sm font-medium">AI Readiness Review</span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight font-serif mt-6">
              Know which AI projects to <span className="gradient-text">fund, fix or stop</span>
            </h1>
            <p className="text-xl text-gray-200 mt-6">
              Most organisations now have more AI pilots than evidence. We review every initiative against what it has actually shown,
              what a mistake would cost and how quickly you could undo it. You get a clear map, ranked risks and a 90-day plan your board can act on.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <a href={MAIL}><Button size="lg" className="btn-premium">Book a free 30-minute scoping call</Button></a>
              <Link to="/academy/decide/"><Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961]">Try a free 5-minute AI decision</Button></Link>
            </div>
            <p className="text-sm text-gray-300 mt-4">Vendor-neutral. No commission from AI vendors. Fixed fee agreed upfront.</p>
          </FadeInSection>
        </div>
      </section>

      <FadeInSection>
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif text-[#c9a961] text-center">Is this for you?</h2>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                ['You have several AI pilots', 'and nobody can say which ones are paying off, who owns them or what they really cost.'],
                ['You are about to buy or scale', 'an AI tool or agent, and want an independent view before the contract or the rollout.'],
                ['Your board is asking', 'whether your AI use is safe, compliant and worth the money, and you want a clear, evidence-based answer.'],
              ].map(([h, t]) => (
                <Card key={h} className="luxury-card"><CardContent className="pt-6"><p className="text-gray-100"><span className="font-semibold text-[#c9a961]">{h}</span> {t}</p></CardContent></Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="py-16 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif text-[#c9a961]">What we review</h2>
              <p className="text-lg text-gray-200 max-w-3xl mx-auto">Six questions decide whether an AI initiative deserves more money, more authority or neither.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {areas.map((a) => (
                <Card key={a.title} className="luxury-card">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mb-4"><a.icon className="w-6 h-6 text-[#0f1d33]" /></div>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{a.title}</CardTitle>
                  </CardHeader>
                  <CardContent><p className="text-gray-200">{a.text}</p></CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-5xl grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 font-serif text-[#c9a961]">What you get</h2>
              <ul className="space-y-4">
                {outputs.map((o) => (
                  <li key={o} className="flex gap-3 text-gray-100"><CheckCircle2 className="w-6 h-6 text-[#c9a961] flex-shrink-0" /><span>{o}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 font-serif text-[#c9a961]">Bet, Build, Bound, Avoid</h2>
              <p className="text-gray-200 mb-4">Every initiative lands in one box, based on the strength of its evidence and how much a wrong action would cost:</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['BET', 'Strong evidence, low exposure. Fund it and scale it.'],
                  ['BUILD', 'Weak evidence, low exposure. A small trial with a hard stop rule.'],
                  ['BOUND', 'Strong evidence, high exposure. Ship it, with a person approving what matters.'],
                  ['AVOID', 'Weak evidence, high exposure. Not in this form.'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-[#c9a961]/30 bg-[#0a1628]/50 p-4"><p className="font-bold text-[#c9a961]">{k}</p><p className="text-sm text-gray-200">{v}</p></div>
                ))}
              </div>
              <p className="text-sm text-gray-300 mt-4">The same model can be a Bet as a read-only assistant and an Avoid once it can make payments. We classify the deployment, not the technology. <Link to="/blog/ai-in-2027-business-readiness" className="text-[#c9a961] underline">Read the full framework</Link>.</p>
            </div>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="py-16 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 font-serif text-[#c9a961] text-center">How it works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {steps.map((s) => (
                <div key={s.n} className="rounded-xl border border-[#c9a961]/20 bg-[#0a1628]/40 p-5">
                  <div className="w-10 h-10 rounded-full bg-[#c9a961] text-[#0f1d33] font-bold flex items-center justify-center mb-3">{s.n}</div>
                  <p className="font-semibold text-white mb-2">{s.t}</p>
                  <p className="text-sm text-gray-200">{s.d}</p>
                </div>
              ))}
            </div>
            <h3 className="text-2xl font-bold mt-14 mb-6 font-serif text-[#c9a961] text-center">Three ways to start</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {formats.map((f) => (
                <Card key={f.t} className="luxury-card"><CardHeader><CardTitle className="text-lg font-serif text-[#c9a961]">{f.t}</CardTitle></CardHeader><CardContent><p className="text-gray-200">{f.d}</p></CardContent></Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 font-serif text-[#c9a961]">Why USD Vision AI</h2>
            <ul className="space-y-3 text-gray-100">
              <li><span className="font-semibold text-[#c9a961]">Vendor-neutral.</span> We recommend what the evidence supports, including stopping a project or not buying a tool.</li>
              <li><span className="font-semibold text-[#c9a961]">Judgment first.</span> The same methods we teach for free in the <Link to="/academy/" className="underline">USD Vision AI Academy</Link>, applied to your real systems.</li>
              <li><span className="font-semibold text-[#c9a961]">Honest about evidence.</span> Every finding is labelled: what we measured, what is a forecast and what is our view.</li>
              <li><span className="font-semibold text-[#c9a961]">Builders as well as reviewers.</span> We design and ship AI systems, so our recommendations are practical, not theoretical.</li>
            </ul>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-8 font-serif text-[#c9a961] text-center">Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border border-[#c9a961]/20 rounded-lg px-6 bg-[#0a1628]/40">
                  <AccordionTrigger className="text-left font-semibold text-white hover:text-[#c9a961]">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-gray-200">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </FadeInSection>

      <CTASection
        title="Find out what your AI is really worth"
        description="Book a free 30-minute scoping call. We will tell you honestly whether a review would help, and what it would cost."
        primaryButtonText="Book a free scoping call"
        primaryButtonLink="/contact"
        secondaryButtonText="See all services"
        secondaryButtonLink="/services"
      />
      <Footer />
    </div>
  );
}
