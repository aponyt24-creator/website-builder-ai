'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export function MagneticButton({ children, className, ...props }: MagneticButtonProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = 100;
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReducedMotion ? { x: 0, y: 0 } : position}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.5,
      }}
    >
      <motion.button
        whileHover={
          prefersReducedMotion
            ? {}
            : {
                scale: 1.05,
              }
        }
        whileTap={
          prefersReducedMotion
            ? {}
            : {
                scale: 0.95,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 30,
        }}
        className={cn(
          'relative px-6 py-3 rounded-lg font-semibold transition-colors',
          'bg-white/10 hover:bg-white/20 text-white hover:text-white',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white',
          className,
        )}
        type={props.type || 'button'}
        disabled={props.disabled}
        onClick={props.onClick}
        aria-label={typeof props['aria-label'] === 'string' ? props['aria-label'] : undefined}
      >
        {children}
      </motion.button>
    </motion.div>
  );
}
