import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { WorkHero } from '@/components/work/hero';
import { SectionSkeleton } from '@/components/ui/skeleton';
import { PageTracker } from '@/components/analytics/page-tracker';

// Dynamically load below-fold components
const CaseStudyHero = dynamic(
  () => import('@/components/work/case-study-hero').then(mod => ({ default: mod.CaseStudyHero })),
  { loading: () => <SectionSkeleton rows={1} /> }
);

const ProblemSolutionResults = dynamic(
  () => import('@/components/work/problem-solution-results').then(mod => ({ default: mod.ProblemSolutionResults })),
  { loading: () => <SectionSkeleton rows={3} /> }
);

const WorkCTA = dynamic(
  () => import('@/components/work/cta').then(mod => ({ default: mod.WorkCTA })),
  { loading: () => <SectionSkeleton rows={1} hasTitle={false} /> }
);

export const metadata: Metadata = {
  title: 'Case Study: Dirt Free Carpet',
  description: 'See how we transformed a Houston service business with a complete digital platform. $991K annual value generated.',
  alternates: {
    canonical: 'https://peregrineio.com/work',
  },
  openGraph: {
    title: 'Case Study: Dirt Free Carpet | Peregrine IO',
    description: 'See how we transformed a Houston service business with a complete digital platform. $991K annual value generated.',
    url: 'https://peregrineio.com/work',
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
    title: 'Case Study: Dirt Free Carpet | Peregrine IO',
    description: 'See how we transformed a Houston service business with a complete digital platform. $991K annual value generated.',
    images: ['/og-image.png'],
  },
};

export default function WorkPage() {
  return (
    <main>
      <PageTracker pageName="work" trackPageView="case_study" />
      <WorkHero />
      <CaseStudyHero />
      <ProblemSolutionResults />
      <WorkCTA />
    </main>
  );
}
