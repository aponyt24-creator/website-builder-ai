'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MagneticButton } from '@/components/common/MagneticButton';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';

export function Footer() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.5,
      },
    },
  };

  return (
    <motion.footer
      className={cn(
        'bg-[#0B0B0D] border-t border-white/5',
        'mt-auto',
      )}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -50px 0px' }}
      variants={containerVariants}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <Link href="/" className={cn(
              'font-bold text-lg tracking-tight w-fit',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0B0D] focus:ring-white focus:rounded-sm',
            )}>
              BLACKFRAME
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting exceptional digital experiences with precision and artistry.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <h3 className="font-semibold text-sm uppercase tracking-wide">Links</h3>
            <nav className="flex flex-col gap-3">
              {['Work', 'Services', 'Process', 'Contact'].map((link) => (
                <Link
                  key={link}
                  href={`/${link.toLowerCase()}`}
                  className={cn(
                    'text-gray-400 text-sm hover:text-white transition-colors',
                    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0B0D] focus:ring-white focus:rounded-sm',
                  )}
                >
                  {link}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4 justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-4">Ready to start your project?</p>
              <MagneticButton className="text-sm w-full sm:w-auto">
                Get in Touch
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="border-t border-white/5 pt-8"
          variants={itemVariants}
        >
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© {currentYear} BLACKFRAME. All rights reserved.</p>
            <div className="flex gap-6">
              <Link
                href="#"
                className={cn(
                  'hover:text-white transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0B0D] focus:ring-white focus:rounded-sm',
                )}
              >
                Privacy
              </Link>
              <Link
                href="#"
                className={cn(
                  'hover:text-white transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0B0D] focus:ring-white focus:rounded-sm',
                )}
              >
                Terms
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
