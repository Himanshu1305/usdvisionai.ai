import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Loader2, AlertCircle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FadeInSection from '@/components/FadeInSection';

type Opportunity = {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  effort: 'High' | 'Medium' | 'Low';
};

type AuditResult = {
  summary: string;
  opportunities: Opportunity[];
};

const LOADING_MSGS = [
  'Reading your website…',
  'Identifying automation opportunities…',
  'Estimating impact…',
];

const IMPACT_STYLES: Record<string, string> = {
  High: 'bg-[#c9a961]/15 text-[#c9a961] border border-[#c9a961]/30',
  Medium: 'bg-blue-500/15 text-blue-300 border border-blue-400/30',
  Low: 'bg-white/10 text-white/60 border border-white/20',
};

const EFFORT_STYLES: Record<string, string> = {
  High: 'bg-red-500/15 text-red-300 border border-red-400/30',
  Medium: 'bg-yellow-500/15 text-yellow-300 border border-yellow-400/30',
  Low: 'bg-green-500/15 text-green-300 border border-green-400/30',
};

function normaliseUrl(raw: string): string {
  const trimmed = raw.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isValidUrl(raw: string): boolean {
  try {
    const u = new URL(normaliseUrl(raw));
    return u.hostname.includes('.');
  } catch {
    return false;
  }
}

function dispatchAI(active: boolean) {
  window.dispatchEvent(new CustomEvent('ai-thinking', { detail: { active } }));
}

export default function WebsiteAudit() {
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingIdx, setLoadingIdx] = useState(0);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const aliveRef = useRef(true);

  useEffect(() => { aliveRef.current = true; return () => { aliveRef.current = false; }; }, []);

  const startCycling = () => {
    setLoadingIdx(0);
    intervalRef.current = setInterval(() => {
      setLoadingIdx(i => (i + 1) % LOADING_MSGS.length);
    }, 2000);
  };

  const stopCycling = () => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) { setUrlError('Please enter a website URL.'); return; }
    if (!isValidUrl(url)) { setUrlError('Please enter a valid URL (e.g. example.com).'); return; }
    setUrlError('');
    setError('');
    setResult(null);
    setLoading(true);
    const normalized = normaliseUrl(url);
    setSubmittedUrl(normalized);
    startCycling();
    dispatchAI(true);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalized }),
      });

      if (!aliveRef.current) return;

      if (res.status === 429) {
        setError('High demand — try again in a minute.');
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError((data as any)?.error || 'Something went wrong. Please try again.');
        return;
      }
      const data: AuditResult = await res.json();
      if (!aliveRef.current) return;
      setResult(data);
    } catch {
      if (aliveRef.current) setError('Could not reach the server. Check your connection and try again.');
    } finally {
      if (aliveRef.current) { setLoading(false); stopCycling(); dispatchAI(false); }
    }
  };

  const contactLink = `/contact${submittedUrl ? `?site=${encodeURIComponent(submittedUrl)}` : ''}`;

  return (
    <FadeInSection>
      <section className="py-6 md:py-8 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
              See what AI could do for{' '}
              <span className="gradient-text">YOUR business</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Enter your website URL and our AI will analyse it for automation opportunities in seconds.
            </p>
          </div>

          {/* Input form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c9a961]/60 pointer-events-none" />
              <input
                type="text"
                value={url}
                onChange={e => { setUrl(e.target.value); setUrlError(''); }}
                placeholder="yourwebsite.com"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-[#c9a961]/20 text-white placeholder-white/30 text-lg focus:outline-none focus:border-[#c9a961]/60 focus:ring-1 focus:ring-[#c9a961]/40 transition"
                disabled={loading}
                autoComplete="url"
              />
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                type="submit"
                disabled={loading}
                className="btn-premium text-lg px-8 py-4 rounded-xl h-full whitespace-nowrap"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Analyze with AI'}
              </Button>
            </motion.div>
          </form>

          {urlError && (
            <p className="flex items-center gap-2 text-red-400 text-sm mb-4">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {urlError}
            </p>
          )}

          {/* Loading */}
          <AnimatePresence>
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <Loader2 className="w-10 h-10 animate-spin text-[#c9a961] mx-auto mb-4" />
                <p className="text-[#c9a961] text-lg font-medium">{LOADING_MSGS[loadingIdx]}</p>
              </motion.div>
            )}

            {/* Error */}
            {!loading && error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="luxury-card p-6 flex items-start gap-3 text-red-300"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p>{error}</p>
              </motion.div>
            )}

            {/* Results */}
            {!loading && result && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="luxury-card p-6 mb-8">
                  <p className="text-gray-100 text-lg leading-relaxed">{result.summary}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-5 mb-8">
                  {result.opportunities?.map((opp, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="luxury-card p-6 flex flex-col gap-3"
                    >
                      <h3 className="text-[#c9a961] font-semibold text-lg font-serif">{opp.title}</h3>
                      <p className="text-gray-200 text-sm leading-relaxed flex-1">{opp.description}</p>
                      <div className="flex gap-2 flex-wrap">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${IMPACT_STYLES[opp.impact] ?? IMPACT_STYLES.Medium}`}>
                          Impact: {opp.impact}
                        </span>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${EFFORT_STYLES[opp.effort] ?? EFFORT_STYLES.Medium}`}>
                          Effort: {opp.effort}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="text-center">
                  <Link to={contactLink}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 text-[#c9a961] text-lg font-semibold hover:gap-3 transition-all"
                    >
                      Want the full roadmap?
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </FadeInSection>
  );
}
