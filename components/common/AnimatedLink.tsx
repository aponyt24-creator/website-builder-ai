'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link, { LinkProps } from 'next/link';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';

interface AnimatedLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  underlineColor?: string;
  isActive?: boolean;
}

export function AnimatedLink({
  children,
  className,
  underlineColor = '#7C7CFF',
  isActive = false,
  ...props
}: AnimatedLinkProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => !prefersReducedMotion && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              scale: 1.05,
            }
      }
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
      }}
    >
      <Link
        className={cn(
          'relative inline-block font-medium transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white focus:rounded-sm',
          className,
        )}
        {...props}
      >
        {children}
        <motion.span
          className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-current to-transparent"
          style={{
            backgroundColor: underlineColor,
          }}
          initial={{ scaleX: isActive ? 1 : 0, transformOrigin: 'left' }}
          animate={{
            scaleX: isActive || isHovered ? 1 : 0,
            transformOrigin: 'left',
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
          }}
        />
      </Link>
    </motion.div>
  );
}
