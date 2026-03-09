import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/hero';
import { TrioPlatform } from '@/components/home/trio-platform';
import { PageTracker } from '@/components/analytics/page-tracker';

// Dynamically load below-fold components
const WhyPeregrine = dynamic(() => import('@/components/home/why-peregrine').then(mod => ({ default: mod.WhyPeregrine })), {
  loading: () => <LoadingFallback />,
});

const Results = dynamic(() => import('@/components/home/results').then(mod => ({ default: mod.Results })), {
  loading: () => <LoadingFallback />,
});

const Differences = dynamic(() => import('@/components/home/differences').then(mod => ({ default: mod.Differences })), {
  loading: () => <LoadingFallback />,
});

const ProcessOverview = dynamic(() => import('@/components/home/process-overview').then(mod => ({ default: mod.ProcessOverview })), {
  loading: () => <LoadingFallback />,
});

const Industries = dynamic(() => import('@/components/home/industries').then(mod => ({ default: mod.Industries })), {
  loading: () => <LoadingFallback />,
});

const FinalCTA = dynamic(() => import('@/components/home/final-cta').then(mod => ({ default: mod.FinalCTA })), {
  loading: () => <LoadingFallback />,
});

// Loading skeleton
function LoadingFallback() {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container space-y-8">
        {/* Title skeleton */}
        <div className="space-y-4 max-w-3xl">
          <div className="h-10 bg-muted animate-pulse rounded w-3/4" />
          <div className="h-6 bg-muted animate-pulse rounded w-full" />
        </div>

        {/* Content grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="h-32 bg-muted animate-pulse rounded-lg" />
              <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
              <div className="h-4 bg-muted animate-pulse rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: 'Peregrine IO | Custom Business Software Platform',
  description: 'Complete business platform with CRM, Customer Portal, and Website. Built for your workflow in 4-12 weeks. You own 100% of the code.',
  alternates: {
    canonical: 'https://peregrineio.com',
  },
  openGraph: {
    title: 'Peregrine IO | Custom Business Software Platform',
    description: 'Complete business platform with CRM, Customer Portal, and Website. Built for your workflow in 4-12 weeks. You own 100% of the code.',
    url: 'https://peregrineio.com',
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
    title: 'Peregrine IO | Custom Business Software Platform',
    description: 'Complete business platform with CRM, Customer Portal, and Website. Built for your workflow in 4-12 weeks. You own 100% of the code.',
    images: ['/og-image.png'],
  },
};

export default function HomePage() {
  return (
    <>
      <PageTracker pageName="homepage" />
      <Hero />
      <TrioPlatform />
      <WhyPeregrine />
      <Results />
      <Differences />
      <ProcessOverview />
      <Industries />
      <FinalCTA />
    </>
  );
}
