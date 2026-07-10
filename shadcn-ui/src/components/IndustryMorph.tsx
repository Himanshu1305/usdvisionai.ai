import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useHero, type MorphData } from '@/context/HeroContext';

const INDUSTRIES = ['Healthcare', 'Real Estate', 'Legal', 'E-commerce', 'Manufacturing', 'Finance'];

const FALLBACKS: Record<string, MorphData> = {
  Healthcare: {
    headline: 'Your Patients Deserve Your Full Attention',
    subheadline: 'Automate scheduling, follow-ups, and admin so your care team can focus entirely on patient care.',
    cta: 'Reclaim Patient Time',
    benefits: ['40% fewer no-shows with AI reminders', '15+ admin hours saved weekly', '24/7 online appointment booking'],
  },
  'Real Estate': {
    headline: 'Close More Deals While AI Handles the Leads',
    subheadline: 'Qualify prospects, follow up instantly, and schedule viewings automatically—so no opportunity slips through.',
    cta: 'Book a Free Demo',
    benefits: ['3× more qualified leads monthly', 'Instant response on every enquiry', 'Proposals generated in minutes'],
  },
  Legal: {
    headline: 'More Billable Hours, Less Admin Overhead',
    subheadline: 'Automate client intake, document drafting, and deadline tracking so your team focuses on high-value work.',
    cta: 'Start Billing More',
    benefits: ['Client intake automated end-to-end', 'Contract drafts ready in minutes', 'Zero missed deadlines'],
  },
  'E-commerce': {
    headline: 'Turn Browsers Into Buyers Around the Clock',
    subheadline: 'AI-powered personalisation, instant support, and automated cart recovery growing revenue 24/7.',
    cta: 'Grow Your Store',
    benefits: ['Abandoned cart recovery up 30%', '24/7 support with zero agents', 'Personalised emails convert 4×'],
  },
  Manufacturing: {
    headline: 'Cut Downtime 40% With Predictive AI',
    subheadline: 'Monitor equipment health, flag supply chain risks, and automate quality checks before problems hit the line.',
    cta: 'Reduce Downtime Now',
    benefits: ['Predictive maintenance prevents failures', 'Quality issues caught pre-shipment', 'Supply delays flagged instantly'],
  },
  Finance: {
    headline: 'Process More, Risk Less With AI Compliance',
    subheadline: 'Automate reporting, anomaly detection, and client onboarding while staying audit-ready at all times.',
    cta: 'Streamline Finance Ops',
    benefits: ['Compliance reports auto-generated', 'Fraud signals flagged in real time', 'Onboarding cut from days to hours'],
  },
};

function dispatchAI(active: boolean) {
  window.dispatchEvent(new CustomEvent('ai-thinking', { detail: { active } }));
}

export default function IndustryMorph() {
  const {
    setPendingText, activateMorph, resetMorph,
    activeMorphIndustry, morphActive, morphData, originalHeadline,
  } = useHero();

  const [loadingInd, setLoadingInd] = useState<string | null>(null);
  const cacheRef = useRef(new Map<string, MorphData>());

  const applyMorph = (industry: string, data: MorphData) => {
    cacheRef.current.set(industry, data);
    activateMorph(industry, data);
    setPendingText(data.headline);
  };

  const handlePill = async (industry: string) => {
    // Toggle off if already active
    if (activeMorphIndustry === industry && morphActive) {
      handleReset();
      return;
    }

    // Serve from cache
    if (cacheRef.current.has(industry)) {
      applyMorph(industry, cacheRef.current.get(industry)!);
      return;
    }

    setLoadingInd(industry);
    dispatchAI(true);

    try {
      const res = await fetch('/api/personalize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.headline && json?.subheadline && json?.cta && Array.isArray(json?.benefits)) {
          applyMorph(industry, json as MorphData);
          return;
        }
      }
    } catch { /* fall through to static */ }

    applyMorph(industry, FALLBACKS[industry] ?? FALLBACKS.Healthcare);
    setLoadingInd(null);
    dispatchAI(false);
  };

  const handleReset = () => {
    resetMorph();
    const target = originalHeadline || 'Transform Your Business With AI Automation';
    setPendingText(target);
  };

  // Make sure to clear loading state when morph lands
  const onPillClick = async (ind: string) => {
    await handlePill(ind);
    setLoadingInd(null);
    dispatchAI(false);
  };

  return (
    <div className="pb-2 px-6">
      <div className="container mx-auto max-w-4xl text-center space-y-5">
        <p className="text-sm text-[#c9a961]/60 uppercase tracking-widest">Personalise for your industry</p>

        {/* Pills */}
        <div className="flex flex-wrap gap-3 justify-center">
          {INDUSTRIES.map(ind => {
            const isActive = activeMorphIndustry === ind && morphActive;
            const isSpinning = loadingInd === ind;
            return (
              <motion.button
                key={ind}
                onClick={() => onPillClick(ind)}
                disabled={loadingInd !== null}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#c9a961] text-[#152d4a] border-[#c9a961]'
                    : 'bg-[#c9a961]/10 text-[#c9a961] border-[#c9a961]/30 hover:bg-[#c9a961]/20 hover:border-[#c9a961]/50'
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {isSpinning && (
                  <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                )}
                {ind}
              </motion.button>
            );
          })}
        </div>

        {/* Adapted badge + benefits */}
        <AnimatePresence>
          {morphActive && activeMorphIndustry && (
            <motion.div
              key="morph-ui"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 bg-[#c9a961]/10 border border-[#c9a961]/30 px-4 py-2 rounded-full text-sm text-[#c9a961]">
                <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                Adapted for {activeMorphIndustry} by AI
                <button
                  onClick={handleReset}
                  aria-label="Reset to default"
                  className="ml-1 hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {morphData?.benefits && (
                <div className="flex flex-wrap gap-3 justify-center">
                  {morphData.benefits.slice(0, 3).map((b, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="px-4 py-2 border border-[#c9a961]/40 text-[#c9a961]/90 text-sm rounded-lg bg-[#c9a961]/5"
                    >
                      {b}
                    </motion.span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
