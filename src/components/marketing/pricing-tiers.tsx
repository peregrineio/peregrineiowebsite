'use client';

import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { trackCTAClicked } from '@/lib/analytics';

const tiers = [
  {
    name: 'Starter',
    price: '$500',
    adSpend: '$300+',
    bestFor: 'Testing the waters',
    popular: false,
    features: [
      'Facebook/Instagram lead gen ads',
      '1 campaign, 2-3 ad variations',
      'Weekly optimization',
      'Monthly performance report',
      'Email support',
    ],
    href: '/start?package=starter',
  },
  {
    name: 'Growth',
    price: '$1,000',
    adSpend: '$500+',
    bestFor: 'Ready to scale',
    popular: true,
    features: [
      'Everything in Starter',
      'Multiple campaigns (cold + retargeting)',
      'AI video content (2-4 videos/month)',
      'Google Business Profile management',
      'Weekly performance reports',
      'Bi-weekly strategy calls',
      'Priority support',
    ],
    href: '/start?package=growth',
  },
  {
    name: 'Scale',
    price: '$2,000',
    adSpend: '$1,500+',
    bestFor: 'Aggressive growth',
    popular: false,
    features: [
      'Everything in Growth',
      'Full creative testing pipeline',
      'Competitor monitoring',
      'Advanced audience development',
      'Unlimited video content',
      'Weekly strategy calls',
      'Custom reporting dashboard',
      'Dedicated account manager',
    ],
    href: '/start?package=scale',
  },
];

export function MarketingPricing() {
  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245, 158, 11, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-20 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="font-mono text-sm text-amber-500 tracking-wider uppercase">
                Pricing
              </span>
              <div className="h-px w-12 bg-amber-500" />
            </div>
            <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-6">
              Simple, transparent
              <br />
              <span className="text-neutral-500">pricing.</span>
            </h2>
            <p className="text-lg text-neutral-400 max-w-xl mx-auto">
              No hidden fees. No long-term contracts. Cancel anytime.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-3 gap-6 md:gap-0">
            {tiers.map((tier, index) => (
              <div
                key={tier.name}
                className={`relative p-8 md:p-10 transition-all duration-300 ${
                  tier.popular
                    ? 'bg-amber-500/10 border-2 border-amber-500 md:-my-4 md:py-14 z-10'
                    : 'bg-neutral-900/30 border border-neutral-800 hover:border-neutral-700'
                }`}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-amber-500 text-black text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="mb-8">
                  <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider">
                    {tier.bestFor}
                  </span>
                  <h3 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white mt-2 mb-4">
                    {tier.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-5xl font-bold text-white">
                      {tier.price}
                    </span>
                    <span className="text-neutral-500">/mo</span>
                  </div>
                  <p className="text-sm text-neutral-500 mt-2">
                    + {tier.adSpend}/mo ad budget
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={`flex items-start gap-3 text-sm ${
                        feature.includes('Everything in')
                          ? 'text-amber-500 font-medium'
                          : 'text-neutral-400'
                      }`}
                    >
                      {!feature.includes('Everything in') && (
                        <Check className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      )}
                      {feature.includes('Everything in') && (
                        <span className="text-amber-500 mr-1">+</span>
                      )}
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={tier.href}
                  onClick={() => trackCTAClicked(`Pricing - ${tier.name}`, 'pricing_section', tier.href)}
                  className={`group w-full inline-flex items-center justify-center gap-2 py-4 font-semibold transition-all duration-300 ${
                    tier.popular
                      ? 'bg-amber-500 hover:bg-amber-400 text-black'
                      : 'bg-neutral-800 hover:bg-neutral-700 text-white'
                  }`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 text-center">
            <p className="text-sm text-neutral-500 max-w-2xl mx-auto">
              Ad spend goes directly to Facebook/Google—we don&apos;t mark it up.
              You pay Meta and Google directly, or we can manage billing for you.
            </p>
          </div>

          {/* Custom Solutions */}
          <div className="mt-16 p-8 md:p-12 border border-neutral-800 text-center">
            <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-2">
              Need something custom?
            </h3>
            <p className="text-neutral-400 mb-6">
              Larger budgets, multi-location businesses, or specific requirements?
              Let&apos;s talk.
            </p>
            <Link
              href="/start?package=custom"
              className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-medium transition-colors"
            >
              Contact us for custom pricing
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
