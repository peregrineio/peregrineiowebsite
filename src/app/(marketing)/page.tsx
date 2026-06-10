import { Metadata } from 'next';
import { Hero } from '@/components/home/hero';
import { ProofWall } from '@/components/home/proof-wall';
import { ServicesOverview } from '@/components/home/services-overview';
import { CaseStudyPreview } from '@/components/home/case-study-preview';
import { Process } from '@/components/home/process';
import { ComplianceGrid } from '@/components/home/compliance-grid';
import { Origin } from '@/components/home/origin';
import { FinalCTA } from '@/components/home/final-cta';
import { PageTracker } from '@/components/analytics/page-tracker';

export const metadata: Metadata = {
  title: 'Peregrine IO | Custom Software & Marketing for Service Businesses',
  description:
    'Custom operations platforms, client portals, and marketing systems for service businesses in Aurora, Colorado and Houston, Texas. No templates. No generic CRMs.',
  alternates: { canonical: 'https://peregrineio.com' },
  openGraph: {
    title: 'Peregrine IO | Custom Software & Marketing for Service Businesses',
    description:
      'Custom operations platforms, client portals, and marketing systems for service businesses in Aurora, Colorado and Houston, Texas.',
    url: 'https://peregrineio.com',
    siteName: 'Peregrine IO',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Peregrine IO' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peregrine IO | Custom Software & Marketing for Service Businesses',
    description:
      'Custom operations platforms, client portals, and marketing systems for service businesses in Aurora and Houston.',
    images: ['/og-image.png'],
  },
};

export default function HomePage() {
  return (
    <>
      <PageTracker pageName="homepage" />
      <Hero />
      <ProofWall />
      <ServicesOverview />
      <CaseStudyPreview />
      <Process />
      <ComplianceGrid />
      <Origin />
      <FinalCTA />
    </>
  );
}
