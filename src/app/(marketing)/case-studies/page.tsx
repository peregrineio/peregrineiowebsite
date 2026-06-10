import { Metadata } from 'next';
import { CaseStudiesHero } from '@/components/case-studies/hero';
import { CaseStudiesGrid } from '@/components/case-studies/grid';
import { CaseStudiesMethodology } from '@/components/case-studies/methodology';
import { CaseStudiesCTA } from '@/components/case-studies/cta';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Client-reported metrics with full methodology and disclosures. Dirt Free Carpet, GreenBee Lawn Care, Allstar AC — real numbers from operators we ship with.',
  alternates: { canonical: 'https://peregrineio.com/case-studies' },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesGrid />
      <CaseStudiesMethodology />
      <CaseStudiesCTA />
    </>
  );
}
