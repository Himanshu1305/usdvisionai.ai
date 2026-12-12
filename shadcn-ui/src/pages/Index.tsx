import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import AnimatedCounter from '@/components/AnimatedCounter';
import FadeInSection from '@/components/FadeInSection';
import { BOOKING_URL } from '@/config/site';
import ROICalculator from '@/components/ROICalculator';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, TrendingUp, Clock, Sparkles, CheckCircle2, Brain, Crown, AlertCircle } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import NeuralBackground from '@/components/NeuralBackground';
import AIHeadline from '@/components/AIHeadline';
import WebsiteAudit from '@/components/WebsiteAudit';
import IndustryMorph from '@/components/IndustryMorph';
import LiveNeuralDemo from '@/components/LiveNeuralDemo';
import { useHero } from '@/context/HeroContext';
import { AnimatePresence } from 'framer-motion';

export default function Index() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const shouldReduceMotion = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const { morphActive, morphData, activeMorphIndustry } = useHero();

  const services = [
    {
      icon: Zap,
      title: 'AI Automation',
      description: 'Turn those repetitive workflows into smart systems that just run themselves. Your team gets to focus on the work that actually moves the needle.',
    },
    {
      icon: TrendingUp,
      title: 'Business Transformation',
      description: "Use AI to open up new ways to make money, cut your costs, and grow without hiring an army.",
    },
    {
      icon: Brain,
      title: 'AI Training & Enablement',
      description: 'Get your team up to speed with AI tools like ChatGPT and Perplexity. Real training that sticks, not just another boring webinar.',
    },
    {
      icon: Sparkles,
      title: 'Custom AI Solutions',
      description: 'Built specifically for how you work—not some cookie-cutter template that makes you change everything to fit it.',
    },
  ];

  const benefits = [
    'Save up to 20 hours a week by automating repetitive work',
    'Cut operating costs by automating routine tasks',
    'Grow your revenue without growing your payroll',
    'Stop worrying about human mistakes in routine work',
    'Answer customer questions around the clock',
    'Make smarter decisions backed by real data',
  ];

  const tools = [
    { name: 'ChatGPT', logo: 'https://cdn.oaistatic.com/assets/favicon-o20kmmos.svg', url: 'https://chat.openai.com/' },
    { name: 'Claude', logo: 'https://claude.ai/favicon.ico', url: 'https://claude.ai/' },
    { name: 'Gemini', logo: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg', url: 'https://gemini.google.com/' },
    { name: 'Make', logo: 'https://www.make.com/en/favicon.ico', url: 'https://www.make.com/' },
    { name: 'n8n', logo: 'https://n8n.io/favicon.ico', url: 'https://n8n.io/' },
    { name: 'Manychat', logo: 'https://manychat.com/favicon.ico', url: 'https://manychat.com/' },
    { name: 'Airtable', logo: 'https://www.airtable.com/images/favicon/baymax/favicon-32x32.png', url: 'https://www.airtable.com/' },
    { name: 'Crew AI', logo: 'https://www.crewai.com/favicon.ico', url: 'https://www.crewai.com/' },
    { name: 'HighLevel', logo: 'https://www.gohighlevel.com/favicon.ico', url: 'https://www.gohighlevel.com/' },
    { name: 'Chatbase', logo: 'https://www.chatbase.co/favicon.ico', url: 'https://www.chatbase.co/' },
    { name: 'Manus', logo: 'https://www.manus.app/favicon.ico', url: 'https://www.manus.app/' },
    { name: 'Perplexity', logo: 'https://www.perplexity.ai/favicon.svg', url: 'https://www.perplexity.ai/' },
    { name: 'HeyGen', logo: 'https://www.heygen.com/favicon.ico', url: 'https://www.heygen.com/' },
    { name: 'ElevenLabs', logo: 'https://elevenlabs.io/favicon.ico', url: 'https://elevenlabs.io/' },
    { name: 'Postman', logo: '/images/photo1768499918.jpg', url: 'https://www.postman.com/' },
    { name: 'Composio AI', logo: 'https://composio.dev/favicon.ico', url: 'https://composio.dev/' },
    { name: 'VAPI', logo: 'https://vapi.ai/favicon.ico', url: 'https://vapi.ai/' },
    { name: 'Playground', logo: 'https://playground.com/favicon.ico', url: 'https://playground.com/' },
    { name: 'Google Cloud', logo: 'https://cloud.google.com/favicon.ico', url: 'https://cloud.google.com/' },
    { name: 'WhatsApp Business API', logo: 'https://www.whatsapp.com/favicon.ico', url: 'https://business.whatsapp.com/' },
    { name: 'Voiceflow', logo: 'https://www.voiceflow.com/favicon.ico', url: 'https://www.voiceflow.com/' },
    { name: 'Relevance AI', logo: 'https://relevanceai.com/favicon.ico', url: 'https://relevanceai.com/' },
    { name: 'Zapier', logo: 'https://cdn.zappy.app/83e340b6afbf6c51171f7f7d24a1a460.png', url: 'https://zapier.com/' },
    { name: 'LangChain', logo: 'https://www.langchain.com/favicon.ico', url: 'https://www.langchain.com/' },
  ];

  // Organization structured data for SEO
  const organizationData = {
    name: 'USD Vision AI',
    description: 'AI automation agency helping small and medium-sized businesses save time and scale faster with intelligent automation solutions.',
    url: 'https://usdvisionai.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://usdvisionai.com/images/photo1768499917.jpg',
      width: 512,
      height: 512,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'contact@usdvisionai.com',
      contactType: 'customer service',
      areaServed: ['IN', 'US', 'Global'],
      availableLanguage: 'English',
    },
    sameAs: [
      'https://www.linkedin.com/company/usdvisionai',
      'https://twitter.com/usdvisionai',
      'https://www.facebook.com/usdvisionai',
    ],
  };

  return (
    <div className="min-h-screen bg-transparent">
      <NeuralBackground />
      <SEO
        title="USD VISION AI - AI Automation Agency | Save Up to 20 Hours a Week"
        description="Transform your business with AI automation. We help small and mid-sized businesses save up to 20 hours a week, cut routine costs and scale faster. Expert AI consulting, chatbots, workflow automation, and custom solutions. Free consultation available."
        keywords="AI automation agency, business automation, AI consulting, workflow automation, AI chatbots, voice AI, lead generation automation, customer support automation, content marketing AI, small business automation, AI transformation"
      />
      <StructuredData type="Organization" data={organizationData} />
      <Navigation />

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="pt-32 pb-12 px-6 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#c9a961]/5 to-transparent"
          style={shouldReduceMotion ? {} : { y, opacity }}
        />
        {/* Radial gold glow behind headline */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#c9a961]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center space-y-8">
            <FadeInSection>
              <motion.div 
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <span className="px-6 py-2 bg-[#c9a961]/10 border border-[#c9a961]/20 text-[#c9a961] rounded-full text-sm font-medium backdrop-blur-sm">
                  <Crown className="w-4 h-4 inline mr-2" />
                  Your Time Is The One Thing You Cannot Buy
                </span>
              </motion.div>
            </FadeInSection>
            
            <FadeInSection delay={200}>
              <AIHeadline />
            </FadeInSection>
            
            <FadeInSection delay={400}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={morphActive ? `morph-${activeMorphIndustry}` : 'default'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed"
                >
                  {morphActive && morphData
                    ? morphData.subheadline
                    : 'We are in the business of making you more profitable. Let AI take care of the boring stuff while you focus on growing your business and doing what you love.'}
                </motion.p>
              </AnimatePresence>
            </FadeInSection>
            
            <FadeInSection delay={500}>
              <p className="text-[1.05rem] text-[#c9a961] tracking-[0.15em] uppercase font-semibold font-serif text-center">
                Where Vision Meets Automation.
              </p>
            </FadeInSection>

            <FadeInSection delay={600}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                {BOOKING_URL ? (
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                        {morphActive && morphData ? morphData.cta : 'Book Free Consultation'}
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.div>
                  </a>
                ) : (
                  <Link to="/contact">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                        {morphActive && morphData ? morphData.cta : 'Book Free Consultation'}
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.div>
                  </Link>
                )}
                <Link to="/services">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                      Explore Solutions
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </Link>
                <Link to="/demo">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="lg" variant="outline" className="border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961]/10 text-lg px-8 py-6 rounded-full group">
                      Try Our Live AI Demo
                      <Sparkles className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </FadeInSection>

            <FadeInSection delay={800}>
              <motion.div 
                className="inline-flex items-center gap-2 bg-[#c9a961]/10 border border-[#c9a961]/30 px-6 py-3 rounded-full"
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <AlertCircle className="w-4 h-4 text-[#c9a961]" />
                <span className="text-sm text-[#c9a961] font-semibold">
                  What would your team do with 20 extra hours a week? • Book a call
                </span>
              </motion.div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Industry Morph — personalises hero copy by industry */}
      <IndustryMorph />

      {/* AI Website Audit — immediately after hero */}
      <WebsiteAudit />

      {/* Live Neural Network Demo — right after audit so visitors see it early */}
      <LiveNeuralDemo />

      {/* Value Proposition */}
      <FadeInSection>
        <section className="py-6 md:py-8 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-6">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif gradient-text">
                We Help Businesses Save Time and Scale Faster
              </h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                At USD VISION AI, we work with small and medium-sized businesses to make things run smoother using smart AI automation. 
                Simple goal: take the everyday grind off your hands so you can focus on what really grows your business.
              </p>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Services Grid with Enhanced Animations */}
      <section className="py-6 md:py-8 px-6">
        <div className="container mx-auto max-w-6xl">
          <FadeInSection>
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[#c9a961]">How We Transform Your Business</h2>
              <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                Real solutions that deliver results you can actually measure
              </p>
            </div>
          </FadeInSection>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Card className="luxury-card h-full">
                    <CardContent className="p-8">
                      <motion.div 
                        className="w-14 h-14 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-[#c9a961]/20"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                      >
                        <service.icon className="w-7 h-7 text-black" />
                      </motion.div>
                      <h3 className="text-2xl font-semibold mb-3 text-[#c9a961] font-serif">{service.title}</h3>
                      <p className="text-gray-100 text-lg leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={400}>
            <div className="text-center mt-12">
              <Link to="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                    Start Your Transformation
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* How It Works */}
      <FadeInSection>
        <section className="py-6 md:py-8 px-6 bg-gradient-to-b from-[#c9a961]/5 to-transparent">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[#c9a961]">Our Proven Process</h2>
              <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                From first chat to launch—we are with you the whole way
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Discover',
                  description: "We dig into your workflows to find the automation wins that'll make the biggest difference right away.",
                },
                {
                  step: '02',
                  title: 'Design',
                  description: 'We build AI solutions that fit your business—not some off-the-shelf thing you have to work around.',
                },
                {
                  step: '03',
                  title: 'Deploy',
                  description: 'We get everything up and running with your current tools. No drama, no downtime.',
                },
                {
                  step: '04',
                  title: 'Empower',
                  description: 'We show your team how to use these AI tools with confidence. Real training, not just a manual.',
                },
              ].map((item, index) => (
                <FadeInSection key={index} delay={index * 150}>
                  <div className="relative">
                    <div className="text-center">
                      <motion.div 
                        className="w-16 h-16 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#c9a961]/30"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-2xl font-bold text-black">{item.step}</span>
                      </motion.div>
                      <h3 className="text-xl font-semibold mb-3 text-[#c9a961] font-serif">{item.title}</h3>
                      <p className="text-gray-100">{item.description}</p>
                    </div>
                    {index < 3 && (
                      <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#c9a961]/50 to-transparent" />
                    )}
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Benefits */}
      <section className="py-6 md:py-8 px-6">
        <div className="container mx-auto max-w-5xl">
          <FadeInSection>
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[#c9a961]">The Value We Deliver</h2>
              <p className="text-xl text-gray-100">
                Real changes that show up on your bottom line
              </p>
            </div>
          </FadeInSection>
          
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <FadeInSection key={index} delay={index * 100}>
                <motion.div 
                  className="flex items-start gap-4 luxury-card p-6 rounded-xl"
                  whileHover={{ scale: 1.02, x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-6 h-6 bg-[#c9a961]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4 text-[#c9a961]" />
                  </div>
                  <p className="text-lg text-white">{benefit}</p>
                </motion.div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={600}>
            <div className="text-center mt-12">
              <Link to="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                    Claim Your Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Animated Statistics */}
      <FadeInSection>
        <section className="py-6 md:py-8 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-5xl text-center">
            <h2 className="text-4xl font-bold mb-6 font-serif text-[#c9a961]">What AI Automation Delivers</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <AnimatedCounter end={20} suffix="+ hrs" />
                <p className="text-gray-100 mt-2">Saved per week</p>
              </div>
              <div>
                <AnimatedCounter end={60} suffix="%" />
                <p className="text-gray-100 mt-2">Reduction in manual task costs</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-[#c9a961] mb-2 font-serif">24/7</div>
                <p className="text-gray-100 mt-2">AI works while you sleep</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-[#c9a961] mb-2 font-serif">3-5x</div>
                <p className="text-gray-100 mt-2">Faster turnaround on routine work</p>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* ROI Calculator */}
      <ROICalculator />

      {/* Tools We Use */}
      <FadeInSection>
        <section className="py-6 md:py-8 px-6 bg-gradient-to-b from-[#c9a961]/5 to-transparent">
          <div className="container mx-auto max-w-6xl text-center">
            <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">Powered By Industry-Leading Tools</h2>
            <p className="text-gray-100 mb-6">
              We use the best AI platforms out there to build your solutions
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {tools.map((tool, index) => (
                <FadeInSection key={index} delay={index * 50}>
                  <motion.a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-3 p-4 bg-[#c9a961]/5 border border-[#c9a961]/20 rounded-xl cursor-pointer"
                    whileHover={{ 
                      scale: 1.1, 
                      borderColor: 'rgba(201, 169, 97, 0.4)',
                      backgroundColor: 'rgba(201, 169, 97, 0.1)'
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <img 
                      src={tool.logo} 
                      alt={`${tool.name} logo`}
                      className="w-10 h-10 object-contain"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const fallback = document.createElement('div');
                          fallback.className = 'w-10 h-10 bg-[#c9a961]/20 rounded-lg flex items-center justify-center';
                          fallback.innerHTML = `<span class="text-[#c9a961] font-bold text-lg">${tool.name.charAt(0)}</span>`;
                          parent.insertBefore(fallback, target);
                        }
                      }}
                    />
                    <span className="text-xs text-white font-medium text-center">{tool.name}</span>
                  </motion.a>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Social Proof */}
      <FadeInSection>
        <section className="py-6 md:py-8 px-6">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="luxury-card">
                <CardContent className="p-12 text-center">
                  <Clock className="w-16 h-16 text-[#c9a961] mx-auto mb-6" />
                  <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">
                    Your Time Is Your Most Valuable Asset
                  </h2>
                  <p className="text-xl text-gray-100 mb-8">
                    Stop wasting hours on stuff AI can knock out in seconds. 
                    Let us get your business running smoother, faster, and smarter.
                  </p>
                  <div className="text-sm text-gray-500">
                    No tech background needed—we walk you through everything and keep it simple.
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </FadeInSection>

      {/* CTA Section */}
      <FadeInSection>
        <section className="py-6 md:py-8 px-6">
          <div className="container mx-auto max-w-6xl rounded-2xl border border-[#c9a961]/30 bg-white/5 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#c9a961] mb-2">USD Vision AI Academy</p>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-white mb-2">We build AI systems, and we teach how to judge them.</h2>
              <p className="text-gray-300">Free, plain-language AI courses, hands-on labs and a decision exercise from the team behind USD Vision AI. No sign-up needed.</p>
            </div>
            <a href="/academy/" className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#c9a961] px-6 py-3 font-semibold text-[#c9a961] hover:bg-[#c9a961] hover:text-black transition-colors">
              Explore the free Academy <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="py-6 md:py-8 px-6 bg-gradient-to-r from-[#c9a961]/10 via-purple-500/10 to-[#c9a961]/10 border-y border-[#c9a961]/20">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif gradient-text">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              We are in the business of making you more profitable. Let us talk.
            </p>
            <Link to="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                  Start Your Transformation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </Link>
            
            <motion.div 
              className="inline-flex items-center gap-2 bg-transparent/50 border border-[#c9a961]/30 px-6 py-3 rounded-full mt-6"
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <AlertCircle className="w-4 h-4 text-[#c9a961]" />
              <span className="text-sm text-gray-100">
                What would your team do with 20 extra hours a week? • <span className="text-[#c9a961] font-semibold">Book a call</span>
              </span>
            </motion.div>
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </div>
  );
}