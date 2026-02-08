import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useSpring, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

export default function AnimatedCounter({ end, suffix = '', duration = 2 }: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();
  
  const motionValue = useSpring(0, { 
    duration: duration * 1000,
    bounce: 0
  });
  
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView && !shouldReduceMotion) {
      motionValue.set(end);
    } else if (isInView && shouldReduceMotion) {
      setDisplayValue(end);
    }
  }, [isInView, end, motionValue, shouldReduceMotion]);

  useEffect(() => {
    if (!shouldReduceMotion) {
      return rounded.on('change', (latest) => {
        setDisplayValue(latest);
      });
    }
  }, [rounded, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="text-5xl font-bold text-[#c9a961]">
        {displayValue}{suffix}
      </div>
    </motion.div>
  );
}