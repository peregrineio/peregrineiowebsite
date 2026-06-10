import { Metadata } from 'next';
import { GuaranteeHero } from '@/components/guarantee/hero';
import { GuaranteeAtAGlance } from '@/components/guarantee/at-a-glance';
import { GuaranteeCovered } from '@/components/guarantee/covered';
import { GuaranteeExclusions } from '@/components/guarantee/exclusions';
import { GuaranteeProcess } from '@/components/guarantee/process';
import { GuaranteeWhatThisIsnt } from '@/components/guarantee/what-this-isnt';
import { GuaranteeContactBlock } from '@/components/guarantee/contact-block';

export const metadata: Metadata = {
  title: '30-Day Money-Back Guarantee',
  description:
    'Peregrine IO’s 30-day money-back guarantee, in plain English. Window, eligibility, what’s covered, what’s not, and how to invoke it.',
  alternates: { canonical: 'https://peregrineio.com/guarantee' },
};

export default function GuaranteePage() {
  return (
    <>
      <GuaranteeHero />
      <GuaranteeAtAGlance />
      <GuaranteeCovered />
      <GuaranteeExclusions />
      <GuaranteeProcess />
      <GuaranteeWhatThisIsnt />
      <GuaranteeContactBlock />
    </>
  );
}
