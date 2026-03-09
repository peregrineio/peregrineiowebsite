import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { PlatformHero } from '@/components/platform/hero';
import { SectionSkeleton } from '@/components/ui/skeleton';

// Dynamically load below-fold components
const CRMSection = dynamic(
  () => import('@/components/platform/crm-section').then(mod => ({ default: mod.CRMSection })),
  { loading: () => <SectionSkeleton rows={3} /> }
);

const PortalSection = dynamic(
  () => import('@/components/platform/portal-section').then(mod => ({ default: mod.PortalSection })),
  { loading: () => <SectionSkeleton rows={3} /> }
);

const WebsiteSection = dynamic(
  () => import('@/components/platform/website-section').then(mod => ({ default: mod.WebsiteSection })),
  { loading: () => <SectionSkeleton rows={3} /> }
);

const IntegrationFlow = dynamic(
  () => import('@/components/platform/integration-flow').then(mod => ({ default: mod.IntegrationFlow })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

const TechStack = dynamic(
  () => import('@/components/platform/tech-stack').then(mod => ({ default: mod.TechStack })),
  { loading: () => <SectionSkeleton rows={4} /> }
);

export const metadata: Metadata = {
  title: 'The Trio Platform Package',
  description: 'Everything your business needs: Operations CRM, Customer Portal, and Marketing Website. Built together, integrated seamlessly.',
  alternates: {
    canonical: 'https://peregrineio.com/platform',
  },
  openGraph: {
    title: 'The Trio Platform Package | Peregrine IO',
    description: 'Everything your business needs: Operations CRM, Customer Portal, and Marketing Website. Built together, integrated seamlessly.',
    url: 'https://peregrineio.com/platform',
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
    title: 'The Trio Platform Package | Peregrine IO',
    description: 'Everything your business needs: Operations CRM, Customer Portal, and Marketing Website. Built together, integrated seamlessly.',
    images: ['/og-image.png'],
  },
};

export default function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <CRMSection />
      <PortalSection />
      <WebsiteSection />
      <IntegrationFlow />
      <TechStack />
    </>
  );
}
