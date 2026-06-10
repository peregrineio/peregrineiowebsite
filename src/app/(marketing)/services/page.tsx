import { Metadata } from 'next';
import { ServicesHero } from '@/components/services/hero';
import { ServicesTiers } from '@/components/services/tiers';
import { ServicesTransparency } from '@/components/services/transparency';
import { ServicesGuarantee } from '@/components/services/guarantee';
import { ServicesFAQ } from '@/components/services/faq';
import { ServicesCTA } from '@/components/services/cta';

export const metadata: Metadata = {
  title: 'Services & Engagements',
  description:
    'Custom software for service businesses in Aurora and Houston. Every engagement is custom-scoped to your operation — operations platforms, client portals, marketing systems. No packages. No price sheet. Discovery → blueprint → build.',
  alternates: { canonical: 'https://peregrineio.com/services' },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesTiers />
      <ServicesTransparency />
      <ServicesGuarantee />
      <ServicesFAQ />
      <ServicesCTA />
    </>
  );
}
