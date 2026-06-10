import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function GuaranteeSection() {
  return (
    <section className="bg-white">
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
            OUR GUARANTEE
          </p>
          <h2
            className="font-display text-slate-900"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
              lineHeight: 1.2,
            }}
          >
            If we don&apos;t deliver, you don&apos;t pay.
          </h2>
          <p
            className="mt-5 text-slate-600"
            style={{ fontSize: '17px', lineHeight: 1.6, maxWidth: '640px' }}
          >
            We back every engagement with a 30-day money-back guarantee. If the initial build
            doesn&apos;t meet the scoped deliverables in your SLA, we&apos;ll refund your setup fee
            in full. No friction, no fine-print games. Just the qualifying conditions,
            transparently listed.
          </p>
          <div className="mt-7">
            <Link
              href="/guarantee"
              className="inline-flex items-center gap-1 h-12 px-6 rounded-lg border border-cyan-500 text-cyan-600 hover:bg-cyan-50 font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
            >
              See guarantee terms
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 text-slate-400 text-[11px]">
            *30-day window begins on SLA signature date. Eligibility conditions and exclusions
            apply. See <Link href="/guarantee" className="text-cyan-600 hover:underline min-h-0 min-w-0">/guarantee</Link> for full terms.
          </p>
        </div>
      </div>
    </section>
  );
}
