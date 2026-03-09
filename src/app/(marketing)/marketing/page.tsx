import { Metadata } from 'next';
import { MarketingHero } from '@/components/marketing/hero';
import { ProblemSection } from '@/components/marketing/problem-section';
import { ServicesGrid } from '@/components/marketing/services-grid';
import { ApproachSection } from '@/components/marketing/approach-section';
import { ResultsSection } from '@/components/marketing/results-section';
import { HowItWorks } from '@/components/marketing/how-it-works';
import { MarketingPricing } from '@/components/marketing/pricing-tiers';
import { MarketingFAQ } from '@/components/marketing/faq-section';
import { MarketingCTA } from '@/components/marketing/final-cta';

export const metadata: Metadata = {
  title: 'Digital Marketing for Local Businesses | Peregrine IO',
  description: 'AI-powered Facebook ads, video content, and Google Business optimization for home services, HVAC, lawn care, and local businesses. Get leads, not likes.',
  openGraph: {
    title: 'Digital Marketing for Local Businesses',
    description: 'AI-powered marketing that generates leads. Facebook ads, video content, Google Business management.',
    url: 'https://peregrineio.com/marketing',
    siteName: 'Peregrine IO',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Digital Marketing Services',
  provider: {
    '@type': 'Organization',
    name: 'Peregrine IO',
    url: 'https://peregrineio.com',
  },
  description: 'AI-powered digital marketing services for local service businesses.',
  areaServed: 'United States',
  serviceType: 'Digital Marketing',
};

export default function MarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <MarketingHero />
        <ProblemSection />
        <ServicesGrid />
        <ApproachSection />
        <ResultsSection />
        <HowItWorks />
        <MarketingPricing />
        <MarketingFAQ />
        <MarketingCTA />
      </main>
    </>
  );
}
