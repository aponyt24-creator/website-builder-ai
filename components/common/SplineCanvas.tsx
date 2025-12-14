'use client';

import React, { Suspense, lazy, useState, useEffect } from 'react';
import { cn } from '@/lib/cn';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineCanvasProps {
  url: string;
  className?: string;
  fallback?: React.ReactNode;
}

function SplineCanvasFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center',
        className,
      )}
    >
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-gray-500">Loading 3D content...</p>
      </div>
    </div>
  );
}

export function SplineCanvas({ url, className, fallback }: SplineCanvasProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      fallback || (
        <div
          className={cn(
            'w-full h-full bg-gradient-to-br from-gray-900 to-black',
            className,
          )}
        />
      )
    );
  }

  return (
    <Suspense fallback={<SplineCanvasFallback className={className} />}>
      <Spline
        scene={url}
        style={{
          width: '100%',
          height: '100%',
        }}
        className={className}
      />
    </Suspense>
  );
}
