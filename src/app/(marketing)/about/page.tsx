import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { AboutHero } from '@/components/about/hero';
import { SectionSkeleton } from '@/components/ui/skeleton';

// Dynamically load below-fold components
const OurStory = dynamic(
  () => import('@/components/about/our-story').then(mod => ({ default: mod.OurStory })),
  { loading: () => <SectionSkeleton rows={2} /> }
);

const OurApproach = dynamic(
  () => import('@/components/about/our-approach').then(mod => ({ default: mod.OurApproach })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

const OurValues = dynamic(
  () => import('@/components/about/our-values').then(mod => ({ default: mod.OurValues })),
  { loading: () => <SectionSkeleton rows={5} /> }
);

const TechPhilosophy = dynamic(
  () => import('@/components/about/tech-philosophy').then(mod => ({ default: mod.TechPhilosophy })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

const WhoWeServe = dynamic(
  () => import('@/components/about/who-we-serve').then(mod => ({ default: mod.WhoWeServe })),
  { loading: () => <SectionSkeleton rows={6} /> }
);

const OurCommitment = dynamic(
  () => import('@/components/about/our-commitment').then(mod => ({ default: mod.OurCommitment })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

const AboutFinalCTA = dynamic(
  () => import('@/components/about/final-cta').then(mod => ({ default: mod.AboutFinalCTA })),
  { loading: () => <SectionSkeleton rows={1} hasTitle={false} /> }
);

export const metadata: Metadata = {
  title: 'About Us',
  description: 'We build custom software that works for small businesses. Enterprise-quality platforms at accessible prices.',
  alternates: {
    canonical: 'https://peregrineio.com/about',
  },
  openGraph: {
    title: 'About Us | Peregrine IO',
    description: 'We build custom software that works for small businesses. Enterprise-quality platforms at accessible prices.',
    url: 'https://peregrineio.com/about',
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
    title: 'About Us | Peregrine IO',
    description: 'We build custom software that works for small businesses. Enterprise-quality platforms at accessible prices.',
    images: ['/og-image.png'],
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <OurApproach />
      <OurValues />
      <TechPhilosophy />
      <WhoWeServe />
      <OurCommitment />
      <AboutFinalCTA />
    </>
  );
}
