import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

const covered = [
  'Engagement fees billed in the first 30 days of your SLA, when scoped deliverables are not met within the agreed window.',
  'Initial care month, when no deliverables were produced.',
  'Pass-through hosting fees for the refunded engagement period.',
];

const exclusions = [
  'Scope changes you initiate after SLA signature (logged in your change-order ledger).',
  'Out-of-pocket pass-through expenses already paid to third parties (domains, paid ad spend, etc.).',
  'Engagements terminated for client breach (non-payment, missed approvals, abandoned project).',
  'Care months billed after the 30-day window closes.',
];

export function ServicesGuarantee() {
  return (
    <section
      className="relative bg-[#F4EFE0] border-y border-[#D8D2C2]"
      aria-labelledby="services-guarantee-headline"
    >
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 03 — 30-DAY GUARANTEE</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#1A1B1E]/15" />
          <span className="text-eyebrow text-[#6B6C70]">CONDITIONAL · IN PLAIN ENGLISH</span>
        </div>

        <h2 id="services-guarantee-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          If we don&rsquo;t deliver, you don&rsquo;t pay.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Conditions on this page. No fine-print games. Full refund process and dispute resolution
          on the{' '}
          <Link
            href="/guarantee"
            className="link-amber text-[#1A1B1E] font-semibold min-h-0 min-w-0"
          >
            guarantee page
          </Link>
          .
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Covered */}
          <div className="bg-[#FAF6EE] rounded-lg p-7 border border-[#D8D2C2] border-l-4 border-l-[#16A34A]">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-eyebrow text-[#16A34A]">§ COVERED</span>
              <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
            </div>
            <ul className="space-y-3.5">
              {covered.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[#1A1B1E] text-[15px] leading-relaxed"
                >
                  <Check className="w-4 h-4 mt-1 text-[#16A34A] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exclusions */}
          <div className="bg-[#FAF6EE] rounded-lg p-7 border border-[#D8D2C2] border-l-4 border-l-[#C2410C]">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-eyebrow text-[#C2410C]">§ EXCLUSIONS</span>
              <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
            </div>
            <ul className="space-y-3.5">
              {exclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[#4A4B4F] text-[15px] leading-relaxed"
                >
                  <span aria-hidden="true" className="num-mono text-[#C2410C] text-[12px] mt-1 shrink-0">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/guarantee"
            className="link-amber inline-flex items-center gap-1.5 text-[#1A1B1E] font-semibold text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
          >
            Read full guarantee terms
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
