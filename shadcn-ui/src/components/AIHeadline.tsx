import { useCallback, useEffect, useRef, useState } from 'react';
import { useHero } from '@/context/HeroContext';

const STATIC_LINE1 = 'Transform Your Business';
const STATIC_LINE2 = 'With AI Automation';
const STATIC_FULL = `${STATIC_LINE1} ${STATIC_LINE2}`;
const CACHE_KEY = 'usdvision_hero_headline';

type Phase = 'ssr' | 'static' | 'typing' | 'done';

function dispatchAI(active: boolean) {
  window.dispatchEvent(new CustomEvent('ai-thinking', { detail: { active } }));
}

export default function AIHeadline() {
  const { displayTextRef, pendingText, setPendingText, setIsTyping, setOriginalHeadline } = useHero();

  const [phase, setPhase] = useState<Phase>('ssr');
  const [localText, setLocalText] = useState('');
  const [isAI, setIsAI] = useState(false);

  const genRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateText = useCallback((t: string) => {
    setLocalText(t);
    displayTextRef.current = t;
  }, [displayTextRef]);

  const clearTimer = () => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
  };

  const startTypewriter = useCallback((text: string, ai: boolean) => {
    const gen = ++genRef.current;
    clearTimer();
    setIsTyping(true);
    setIsAI(ai);
    setPhase('typing');
    updateText('');

    const tick = (idx: number) => {
      if (genRef.current !== gen) return;
      if (idx > text.length) {
        setPhase('done');
        setIsTyping(false);
        return;
      }
      updateText(text.slice(0, idx));
      timerRef.current = setTimeout(() => tick(idx + 1), 40);
    };
    // brief cursor blink before typing begins
    timerRef.current = setTimeout(() => tick(0), 500);
  }, [updateText, setIsTyping]);

  // Initial load
  useEffect(() => {
    // Skip all animation in prerender (Playwright sets navigator.webdriver = true)
    if (typeof navigator !== 'undefined' && navigator.webdriver) {
      setPhase('static');
      return;
    }

    setPhase('static');

    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      setOriginalHeadline(cached);
      startTypewriter(cached, true);
      return;
    }

    dispatchAI(true);
    let alive = true;

    fetch('/api/headline', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: 'AI automation agency homepage hero', count: 1 }),
    })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(data => {
        const h = data?.headlines?.[0];
        if (!h) throw new Error('empty');
        if (!alive) return;
        sessionStorage.setItem(CACHE_KEY, h);
        setOriginalHeadline(h);
        startTypewriter(h, true);
      })
      .catch(() => {
        if (!alive) return;
        setOriginalHeadline(STATIC_FULL);
        startTypewriter(STATIC_FULL, false);
      })
      .finally(() => { if (alive) dispatchAI(false); });

    return () => { alive = false; clearTimer(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Respond to IndustryMorph morph requests
  useEffect(() => {
    if (pendingText === null) return;
    const target = pendingText;
    setPendingText(null);

    const gen = ++genRef.current;
    clearTimer();
    setIsTyping(true);
    setPhase('typing');

    const current = displayTextRef.current;

    const doBackspace = (text: string) => {
      if (genRef.current !== gen) return;
      if (text.length === 0) { doType('', target); return; }
      const shorter = text.slice(0, -1);
      updateText(shorter);
      timerRef.current = setTimeout(() => doBackspace(shorter), 20);
    };

    const doType = (typed: string, remaining: string) => {
      if (genRef.current !== gen) return;
      if (!remaining) { setIsTyping(false); setPhase('done'); return; }
      const next = typed + remaining[0];
      updateText(next);
      timerRef.current = setTimeout(() => doType(next, remaining.slice(1)), 40);
    };

    doBackspace(current);
  }, [pendingText, setPendingText, displayTextRef, updateText, setIsTyping]);

  const staticH1 = (
    <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight font-serif">
      {STATIC_LINE1}
      <br />
      <span className="gradient-text">{STATIC_LINE2}</span>
    </h1>
  );

  if (phase === 'ssr' || phase === 'static') return staticH1;

  return (
    <div>
      <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight font-serif">
        <span className="gradient-text">
          {localText}
          <span
            className="inline-block w-[3px] ml-0.5 align-text-bottom bg-[#c9a961]"
            style={{
              height: '0.85em',
              animation: 'pulse 1s cubic-bezier(.4,0,.6,1) infinite',
            }}
          />
        </span>
      </h1>
      {phase === 'done' && isAI && (
        <p className="mt-3 text-sm text-[#c9a961]/60 italic">
          ↑ Written by our AI just now. Imagine what it could do for your business.
        </p>
      )}
    </div>
  );
}
