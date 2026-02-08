import { useEffect, useRef, useState, ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

interface FadeInSectionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  once?: boolean;
}

export default function FadeInSection({ 
  children, 
  delay = 0, 
  className = '',
  direction = 'up',
  duration = 0.6,
  once = true
}: FadeInSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();

  // Direction variants
  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 }
  };

  const offset = directionOffset[direction];

  // If user prefers reduced motion, skip animations
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        y: offset.y,
        x: offset.x
      }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0,
        x: 0
      } : { 
        opacity: 0, 
        y: offset.y,
        x: offset.x
      }}
      transition={{
        duration,
        delay: delay / 1000,
        ease: [0.25, 0.1, 0.25, 1.0] // Custom easing for smooth motion
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}