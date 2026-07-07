import { createContext, useContext, useRef, useState, type MutableRefObject, type ReactNode } from 'react';

export type MorphData = {
  headline: string;
  subheadline: string;
  cta: string;
  benefits: string[];
};

type HeroContextValue = {
  displayTextRef: MutableRefObject<string>;

  // AIHeadline → IndustryMorph signalling (consumed by AIHeadline, set by IndustryMorph)
  pendingText: string | null;
  setPendingText: (text: string | null) => void;

  isTyping: boolean;
  setIsTyping: (v: boolean) => void;

  originalHeadline: string;
  setOriginalHeadline: (t: string) => void;

  morphActive: boolean;
  activeMorphIndustry: string | null;
  morphData: MorphData | null;
  activateMorph: (industry: string, data: MorphData) => void;
  resetMorph: () => void;
};

const HeroContext = createContext<HeroContextValue | null>(null);

export function HeroProvider({ children }: { children: ReactNode }) {
  const displayTextRef = useRef<string>('');
  const [pendingText, setPendingText] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [originalHeadline, setOriginalHeadline] = useState('');
  const [morphActive, setMorphActive] = useState(false);
  const [activeMorphIndustry, setActiveMorphIndustry] = useState<string | null>(null);
  const [morphData, setMorphData] = useState<MorphData | null>(null);

  const activateMorph = (industry: string, data: MorphData) => {
    setMorphActive(true);
    setActiveMorphIndustry(industry);
    setMorphData(data);
  };

  const resetMorph = () => {
    setMorphActive(false);
    setActiveMorphIndustry(null);
    setMorphData(null);
  };

  return (
    <HeroContext.Provider value={{
      displayTextRef,
      pendingText, setPendingText,
      isTyping, setIsTyping,
      originalHeadline, setOriginalHeadline,
      morphActive, activeMorphIndustry, morphData,
      activateMorph, resetMorph,
    }}>
      {children}
    </HeroContext.Provider>
  );
}

export function useHero() {
  const ctx = useContext(HeroContext);
  if (!ctx) throw new Error('useHero must be used inside HeroProvider');
  return ctx;
}
