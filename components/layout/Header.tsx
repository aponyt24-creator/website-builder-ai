'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AnimatedLink } from '@/components/common/AnimatedLink';
import { MagneticButton } from '@/components/common/MagneticButton';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

interface HeaderProps {
  activeLink?: string;
}

export function Header({ activeLink }: HeaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-40',
        'transition-all duration-300',
        isScrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent',
      )}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.6,
      }}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            'font-bold text-lg tracking-tight',
            'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white focus:rounded-sm',
          )}
        >
          <motion.span
            whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            BLACKFRAME
          </motion.span>
        </Link>

        {/* Center Navigation Links */}
        <div className="hidden sm:flex items-center gap-8">
          {navLinks.map((link) => (
            <AnimatedLink
              key={link.href}
              href={link.href}
              isActive={activeLink === link.label.toLowerCase()}
              underlineColor="#7C7CFF"
              className="text-sm"
            >
              {link.label}
            </AnimatedLink>
          ))}
        </div>

        {/* CTA Button */}
        <MagneticButton className="text-sm">Get Started</MagneticButton>
      </nav>
    </motion.header>
  );
}
