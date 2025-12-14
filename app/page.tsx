'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from '@/components/common/MagneticButton';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export default function Home() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="flex flex-col min-h-screen justify-center">
      <div className="text-center py-20 sm:py-32">
        <ScrollReveal direction="up" delay={0}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Welcome to BLACKFRAME
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            A Next.js 14 App Router project with TypeScript and Tailwind CSS, featuring modern interactions and accessibility
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center sm:items-start">
            <MagneticButton>
              Get Started
            </MagneticButton>
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 1.05,
                    }
              }
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="px-6 py-3 border border-white/20 hover:border-white/40 text-white rounded-lg font-semibold transition-colors"
            >
              View on GitHub
            </motion.a>
          </div>
        </ScrollReveal>
      </div>

      {/* Feature Section */}
      <div className="py-20 sm:py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Global Shell',
              description: 'Sticky header with magnetic CTA, animated navigation, and smooth page transitions.',
            },
            {
              title: 'Accessible',
              description: 'Semantic HTML, focus styles, and reduced-motion support for all users.',
            },
            {
              title: 'Performant',
              description: 'Zero layout shift, lazy-loaded components, and optimized animations.',
            },
          ].map((feature, index) => (
            <ScrollReveal key={feature.title} direction="up" delay={0.3 + index * 0.1}>
              <motion.div
                className="p-6 rounded-lg border border-white/10 hover:border-white/20 transition-colors bg-white/5 hover:bg-white/10"
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -5,
                      }
                }
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                <h3 className="text-lg sm:text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
