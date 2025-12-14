'use client';

import React from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { RootLayout } from '@/components/layout/RootLayout';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout>
      <PageTransition>{children}</PageTransition>
    </RootLayout>
  );
}
