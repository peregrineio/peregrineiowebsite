import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

interface Tier {
  name: string;
  price: string;
  bullets: string[];
  highlighted?: boolean;
  badge?: string;
}

const tiers: Tier[] = [
  {
    name: 'Marketing Care',
    price: '$350/mo + setup',
    bullets: ['Ad management', 'Content', 'Monthly reporting'],
  },
  {
    name: 'Platform Build',
    price: 'From $5,000 setup + $500/mo',
    bullets: ['Custom CRM', 'Client portal', 'Integrations'],
    highlighted: true,
    badge: 'MOST POPULAR',
  },
  {
    name: 'Full Stack',
    price: 'Custom quote',
    bullets: ['Platform + marketing', 'AI agents', 'Dedicated support'],
  },
];

export function PricingPreview() {
  return (
    <section className="bg-slate-50">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-cyan-600 uppercase mb-4"
            style={{
              fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
              fontWeight: 500,
              fontSize: '11px',
              letterSpacing: '0.2em',
            }}
          >
            TRANSPARENT PRICING
          </p>
          <h2
            className="font-display text-slate-900"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
              lineHeight: 1.2,
            }}
          >
            No hidden fees.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={[
                'relative bg-white rounded-xl p-8 transition-transform hover:-translate-y-0.5 hover:shadow-md',
                tier.highlighted
                  ? 'border-2 border-cyan-500 glow-cyan'
                  : 'border border-slate-200',
              ].join(' ')}
            >
              {tier.badge && (
                <span
                  className="absolute top-4 right-4 inline-flex items-center px-2.5 py-1 rounded-md bg-cyan-50 text-cyan-800 uppercase"
                  style={{
                    fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
                    fontWeight: 500,
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                  }}
                >
                  {tier.badge}
                </span>
              )}
              <h3
                className="font-display text-slate-900"
                style={{ fontWeight: 600, fontSize: '20px', lineHeight: 1.3 }}
              >
                {tier.name}
              </h3>
              <p
                className="text-slate-900 mt-2"
                style={{ fontWeight: 600, fontSize: '18px' }}
              >
                {tier.price}
              </p>
              <ul className="mt-6 space-y-3">
                {tier.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-slate-700 text-[15px]">
                    <Check className="w-4 h-4 mt-1 text-cyan-600 shrink-0" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-cyan-600 hover:underline font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
          >
            See full pricing breakdown
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
