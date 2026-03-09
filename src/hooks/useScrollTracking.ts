'use client';

import { useEffect, useRef } from 'react';
import { trackScrollDepth } from '@/lib/analytics';

const SCROLL_PERCENTAGES = [25, 50, 75, 100];

/**
 * Hook to track scroll depth on the current page
 * Fires events when user reaches 25%, 50%, 75%, and 100% of page
 * @param pageName - The name of the page for tracking context
 */
export function useScrollTracking(pageName: string = 'unknown') {
  const trackedDepths = useRef<Set<number>>(new Set());

  useEffect(() => {
    // Reset tracked depths on mount or page change
    trackedDepths.current = new Set();

    const handleScroll = () => {
      if (typeof window === 'undefined') return;

      // Calculate scroll percentage
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const scrollPercentage = scrollHeight > 0 ? Math.round((scrolled / scrollHeight) * 100) : 0;

      // Track at specific percentages
      SCROLL_PERCENTAGES.forEach((percentage) => {
        if (scrollPercentage >= percentage && !trackedDepths.current.has(percentage)) {
          trackedDepths.current.add(percentage);
          trackScrollDepth(percentage, pageName);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pageName]);
}
