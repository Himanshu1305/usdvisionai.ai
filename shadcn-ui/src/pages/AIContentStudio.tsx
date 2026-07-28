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
import { Sparkles, Video, Image, FileText, Megaphone, Palette } from 'lucide-react';

export default function AIContentStudio() {
  const capabilities = [
    {
      icon: Video,
      title: 'AI Video Generation',
      description: 'Create professional videos with AI avatars, voiceovers, and automated editing in minutes.',
    },
    {
      icon: Image,
      title: 'Image Creation',
      description: 'Generate custom images, graphics, and visual assets using advanced AI models.',
    },
    {
      icon: FileText,
      title: 'Content Writing',
      description: 'Produce high-quality blog posts, articles, and copy optimized for your audience.',
    },
    {
      icon: Megaphone,
      title: 'Social Media Content',
      description: 'Automate social media posts, captions, and campaigns across all platforms.',
    },
    {
      icon: Palette,
      title: 'Brand Campaigns',
      description: 'Design complete marketing campaigns with consistent branding and messaging.',
    },
    {
      icon: Sparkles,
      title: 'Creative Automation',
      description: 'Scale content production while maintaining quality and brand consistency.',
    },
  ];

  const contentTypes = [
    { type: 'Social Media Posts', volume: '1000+/month' },
    { type: 'Marketing Videos', volume: '50+/month' },
    { type: 'Blog Articles', volume: '200+/month' },
    { type: 'Product Images', volume: '500+/month' },
  ];

  const useCases = [
    {
      title: 'Social Media Management',
      description: 'Generate engaging posts, stories, and reels for Instagram, LinkedIn, Twitter, and TikTok.',
      deliverables: ['Daily post schedules', 'Trending hashtags', 'Engagement analytics', 'A/B testing'],
    },
    {
      title: 'Product Marketing',
      description: 'Create product demos, explainer videos, and promotional content at scale.',
      deliverables: ['Product videos', 'Feature highlights', 'Customer testimonials', 'Launch campaigns'],
    },
    {
      title: 'Content Marketing',
      description: 'Produce SEO-optimized blog content, whitepapers, and thought leadership articles.',
      deliverables: ['Blog posts', 'Whitepapers', 'Case studies', 'Email campaigns'],
    },
  ];

  const faqs = [
    {
      question: 'How does AI-generated content maintain brand voice?',
      answer: 'We train custom AI models on your existing content and brand guidelines to ensure consistency. The system learns your tone, style, and messaging preferences, and all content goes through review workflows before publication.',
    },
    {
      question: 'Can you create videos with real people or just AI avatars?',
      answer: 'We offer both options. AI avatars are great for scalable, cost-effective content. We also provide video production services with real actors, or hybrid approaches combining real footage with AI enhancements.',
    },
    {
      question: 'What languages do you support?',
      answer: 'Our AI content studio supports 50+ languages for text content and 30+ languages for video voiceovers. We can create multilingual campaigns and automatically translate content while maintaining cultural relevance.',
    },
    {
      question: 'How quickly can content be produced?',
      answer: 'AI-generated content can be produced in minutes to hours depending on complexity. A social media post takes 2-5 minutes, a blog article 15-30 minutes, and a video 1-2 hours. Human review adds 1-2 business days.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Content Studio | USD Vision AI"
        description="Generate blogs, videos, social posts, and ad copy at scale with USD Vision AI's content studio. AI-driven content creation that maintains your brand voice and drives engagement."
        keywords="AI content creation, AI content studio, AI video generation, AI copywriting, automated content marketing, AI blog writing"
      />
      <StructuredData type="Service" data={{
        name: 'AI Content Studio',
        url: 'https://usdvisionai.com/services/ai-content-studio',
        description: 'Generate blogs, videos, social posts, and ad copy at scale while maintaining your brand voice.',
        provider: { '@type': 'Organization', name: 'USD Vision AI LLP', url: 'https://usdvisionai.com' },
        areaServed: 'Worldwide',
        serviceType: 'AI Content Creation',
      }} />
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usdvisionai.com/services' },
          { '@type': 'ListItem', position: 3, name: 'AI Content Studio', item: 'https://usdvisionai.com/services/ai-content-studio' },
        ],
      }} />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-[#c9a961]/10 text-[#c9a961] border border-[#c9a961]/30 rounded-full text-sm font-medium">
                    AI Content & Media Studio
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight font-serif">
                  Create Content at Scale with{' '}
                  <span className="gradient-text">AI-Powered Studio</span>
                </h1>
                <p className="text-xl text-gray-200">
                  Generate high-quality videos, images, and written content 10x faster with AI automation
                  while maintaining your brand voice and creative vision.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium">
                      Start Creating
                    </Button>
                  </Link>
                  <Link to="/demo">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961]">
                      See Examples
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={150}>
              <div className="relative">
                <img
                  src="/assets/content-studio_variant_1.jpg"
                  alt="AI Content Studio"
                  className="rounded-2xl shadow-2xl border border-[#c9a961]/20"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Content Volume */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">Scale Your Content Production</h2>
              <p className="text-lg text-gray-200">Average monthly output per client</p>
            </div>
            <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {contentTypes.map((item, index) => (
                <Card key={index} className="luxury-card text-center">
                  <CardContent className="pt-8 pb-6">
                    <div className="text-3xl font-bold text-[#c9a961] mb-2 font-serif">{item.volume}</div>
                    <div className="text-sm text-gray-200">{item.type}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Capabilities */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Studio Capabilities</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Comprehensive content creation using frontier models from OpenAI and Anthropic, alongside specialized generation models
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mb-4">
                      <capability.icon className="w-6 h-6 text-[#0f1d33]" />
                    </div>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{capability.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-200">{capability.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Content Workflow */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Content Creation Workflow</h2>
              <p className="text-xl text-gray-200">From concept to publication in 4 simple steps</p>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { step: 'Brief', desc: 'Define goals & requirements' },
                  { step: 'Generate', desc: 'AI creates content drafts' },
                  { step: 'Review', desc: 'Human review & refinement' },
                  { step: 'Publish', desc: 'Deploy across channels' },
                ].map((item, index) => (
                  <Card key={index} className="luxury-card text-center relative">
                    <CardContent className="pt-6 pb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-full flex items-center justify-center text-[#0f1d33] font-bold mx-auto mb-3">
                        {index + 1}
                      </div>
                      <div className="font-semibold mb-2 text-white">{item.step}</div>
                      <div className="text-sm text-gray-200">{item.desc}</div>
                    </CardContent>
                    {index < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 transform translate-x-1/2 -translate-y-1/2">
                        <div className="text-[#c9a961] text-2xl">→</div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Use Cases */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Content Use Cases</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Tailored solutions for every content marketing need
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-200">{useCase.description}</p>
                    <div className="pt-4 border-t border-[#c9a961]/20">
                      <div className="text-sm font-semibold mb-3 text-[#c9a961]">Deliverables:</div>
                      <ul className="space-y-2">
                        {useCase.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-200">
                            <span className="text-[#c9a961] mr-2">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Case Study */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8">
                  <div className="text-sm font-semibold text-[#c9a961] mb-2">ILLUSTRATIVE SCENARIO</div>
                  <h3 className="text-2xl font-bold mb-4 font-serif text-white">Social Campaign for a B2B Tech Brand</h3>
                  <p className="text-gray-200 mb-6">
                    A representative build: a 90-day social media campaign for a B2B tech scenario,
                    producing a high volume of content across LinkedIn, Twitter, and Instagram.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-[#c9a961] mb-1">Challenge</div>
                      <p className="text-sm text-gray-200">Limited in-house resources for consistent content production</p>
                    </div>
                    <div>
                      <div className="text-sm text-[#c9a961] mb-1">Solution</div>
                      <p className="text-sm text-gray-200">AI-powered content studio with automated scheduling and optimization</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] p-8 text-[#0f1d33] flex flex-col justify-center">
                  <h4 className="text-lg font-semibold mb-6 font-serif">Results</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-bold">Higher</div>
                      <div className="text-sm opacity-80">Engagement</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">60–85%</div>
                      <div className="text-sm opacity-80">Lower Cost per Asset</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">Several x</div>
                      <div className="text-sm opacity-80">Content Output</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <p className="text-center text-xs text-gray-500 mt-6">
              Illustrative scenario based on typical outcomes — not a specific client engagement.
            </p>
          </div>
        </section>
      </FadeInSection>

      {/* FAQ */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-center font-serif text-[#c9a961]">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-[#c9a961]/20 rounded-lg px-6 bg-[#0a1628]/40">
                  <AccordionTrigger className="text-left font-semibold text-white hover:text-[#c9a961]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-200">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </FadeInSection>

      {/* How We Build It */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">How We Build It</h2>
            </div>
            <Card className="luxury-card">
              <CardContent className="p-8">
                <p className="text-gray-200 leading-relaxed">
                  Our content pipelines start with a brand-voice ingestion step — we feed your existing
                  writing into fine-tuning or few-shot prompt templates so the outputs match your tone, not
                  generic AI boilerplate. <strong className="text-white">OpenAI's frontier models</strong> handle long-form drafting and SEO-structured articles;
                  <strong className="text-white"> Anthropic's Claude</strong> excels at nuanced rewrites and brand-sensitive copy. Scheduling and publishing are
                  orchestrated through <strong className="text-white">n8n</strong> or <strong className="text-white">Make</strong>, connecting to Buffer, Later, or your CMS.
                  All content passes through a human review step before going live — AI drafts, humans approve.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* CTA */}
      <CTASection
        title="Ready to Scale Your Content Production?"
        description="Let's create a custom content strategy that uses AI to amplify your brand message."
        primaryButtonText="Get Started"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
