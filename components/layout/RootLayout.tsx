'use client';

import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/cn';

interface RootLayoutProps {
  children: React.ReactNode;
  activeLink?: string;
}

export function RootLayout({ children, activeLink }: RootLayoutProps) {
  return (
    <div className={cn('grain', 'min-h-screen flex flex-col bg-black')}>
      <Header activeLink={activeLink} />

      {/* Main content with max-width container */}
      <main className="flex-1 w-full pt-16">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-10">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
