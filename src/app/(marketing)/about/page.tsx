import { Metadata } from 'next';
import { AboutHero } from '@/components/about/hero';
import { AboutStory } from '@/components/about/story';
import { AboutPrinciples } from '@/components/about/principles';
import { AboutTeam } from '@/components/about/team';
import { AboutPresence } from '@/components/about/presence';
import { AboutCTA } from '@/components/about/cta';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Peregrine IO is an engineer-led custom software shop with offices in Aurora, Colorado and Houston, Texas. Operator-owned IP. No templates. No VC money.',
  alternates: { canonical: 'https://peregrineio.com/about' },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <AboutTeam />
      <AboutPresence />
      <AboutCTA />
    </>
  );
}
