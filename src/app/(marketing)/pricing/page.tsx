import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { PricingHero } from '@/components/pricing/hero';
import { WhatsIncluded } from '@/components/pricing/whats-included';
import { AddOns } from '@/components/pricing/add-ons';
import { FAQ } from '@/components/pricing/faq';
import { Financing } from '@/components/pricing/financing';
import { Guarantee } from '@/components/pricing/guarantee';
import { PricingFinalCTA } from '@/components/pricing/final-cta';
import { PageTracker } from '@/components/analytics/page-tracker';

// Dynamically load heavy components with loading fallback
const PricingPackages = dynamic(() => import('@/components/pricing/packages').then(mod => ({ default: mod.PricingPackages })), {
  loading: () => <LoadingFallback />,
});

const ROICalculator = dynamic(() => import('@/components/pricing/roi-calculator').then(mod => ({ default: mod.ROICalculator })), {
  loading: () => <LoadingFallback />,
});

const PricingComparison = dynamic(() => import('@/components/pricing/comparison').then(mod => ({ default: mod.PricingComparison })), {
  loading: () => <LoadingFallback />,
});

// Loading skeleton for dynamic components
function LoadingFallback() {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container space-y-8">
        {/* Header skeleton */}
        <div className="space-y-4 max-w-2xl">
          <div className="h-8 bg-muted animate-pulse rounded w-3/4" />
          <div className="h-4 bg-muted animate-pulse rounded w-full" />
          <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-4 p-6 border border-border rounded-lg">
              <div className="h-6 bg-muted animate-pulse rounded w-2/3" />
              <div className="space-y-3">
                <div className="h-4 bg-muted animate-pulse rounded" />
                <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
                <div className="h-4 bg-muted animate-pulse rounded w-4/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: 'Transparent Pricing',
  description: 'Honest pricing for custom software. Setup from $5,000, monthly from $750. No hidden fees. You own everything.',
  alternates: {
    canonical: 'https://peregrineio.com/pricing',
  },
  openGraph: {
    title: 'Transparent Pricing | Peregrine IO',
    description: 'Honest pricing for custom software. Setup from $5,000, monthly from $750. No hidden fees. You own everything.',
    url: 'https://peregrineio.com/pricing',
    siteName: 'Peregrine IO',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Peregrine IO',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transparent Pricing | Peregrine IO',
    description: 'Honest pricing for custom software. Setup from $5,000, monthly from $750. No hidden fees. You own everything.',
    images: ['/og-image.png'],
  },
};

export default function PricingPage() {
  return (
    <>
      <PageTracker pageName="pricing" trackPageView="pricing" />
      <PricingHero />
      <PricingPackages />
      <WhatsIncluded />
      <AddOns />
      <ROICalculator />
      <PricingComparison />
      <Financing />
      <Guarantee />
      <FAQ />
      <PricingFinalCTA />
    </>
  );
}
