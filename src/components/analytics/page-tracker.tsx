'use client';

import { useEffect } from 'react';
import { useScrollTracking } from '@/hooks/useScrollTracking';
import { trackPricingViewed, trackCaseStudyViewed } from '@/lib/analytics';

interface PageTrackerProps {
  pageName: string;
  trackPageView?: 'pricing' | 'case_study';
}

/**
 * A client component that handles scroll tracking and page view tracking
 * for server components. Add this component to any page that needs analytics.
 */
export function PageTracker({ pageName, trackPageView }: PageTrackerProps) {
  // Enable scroll depth tracking for this page
  useScrollTracking(pageName);

  // Track specific page views
  useEffect(() => {
    if (trackPageView === 'pricing') {
      trackPricingViewed();
    } else if (trackPageView === 'case_study') {
      trackCaseStudyViewed();
    }
  }, [trackPageView]);

  // This component renders nothing - it just provides tracking
  return null;
}
