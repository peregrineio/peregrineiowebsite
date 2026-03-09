import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { SectionSkeleton } from '@/components/ui/skeleton';
import { PageTracker } from '@/components/analytics/page-tracker';

// Dynamically load components with Framer Motion
const SplitScreenJourney = dynamic(
  () => import('@/components/process/split-screen-journey').then(mod => ({ default: mod.SplitScreenJourney })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

const WhyThisWorks = dynamic(
  () => import('@/components/process/why-this-works').then(mod => ({ default: mod.WhyThisWorks })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

const ProcessComparison = dynamic(
  () => import('@/components/process/comparison').then(mod => ({ default: mod.ProcessComparison })),
  { loading: () => <SectionSkeleton rows={2} /> }
);

export const metadata: Metadata = {
  title: 'Our 4-Phase Process',
  description: 'From discovery to launch in 8-12 weeks. Transparent, collaborative development with weekly demos and ongoing support.',
  alternates: {
    canonical: 'https://peregrineio.com/process',
  },
  openGraph: {
    title: 'Our 4-Phase Process | Peregrine IO',
    description: 'From discovery to launch in 8-12 weeks. Transparent, collaborative development with weekly demos and ongoing support.',
    url: 'https://peregrineio.com/process',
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
    title: 'Our 4-Phase Process | Peregrine IO',
    description: 'From discovery to launch in 8-12 weeks. Transparent, collaborative development with weekly demos and ongoing support.',
    images: ['/og-image.png'],
  },
};

export default function ProcessPage() {
  return (
    <>
      <PageTracker pageName="process" />
      <SplitScreenJourney />
      <WhyThisWorks />
      <ProcessComparison />
    </>
  );
}
