import { Check } from 'lucide-react';

const cards = [
  {
    name: 'Operations platform engagements',
    eligible: 'Initial engagement fees',
    description:
      'Engagement fees billed in the first 30 days of your SLA, when scoped deliverables are not met within the agreed window.',
  },
  {
    name: 'Client portal engagements',
    eligible: 'Initial engagement fees',
    description:
      'Engagement fees billed in the first 30 days of your SLA, when scoped deliverables are not met within the agreed window.',
  },
  {
    name: 'Marketing system engagements',
    eligible: 'First care month',
    description:
      'The first care-month invoice, when no deliverables were produced within the agreed window.',
  },
];

export function GuaranteeCovered() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="covered-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#16A34A]">§ 02 — COVERED</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">{cards.length} ENGAGEMENT TYPES</span>
        </div>

        <h2 id="covered-headline" className="text-display-l text-[#1A1B1E]">
          What&rsquo;s covered.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          The guarantee applies to the engagement fees billed in the first 30 days of your SLA. No
          tier-specific carve-outs &mdash; every engagement type below is treated the same.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((c) => (
            <article
              key={c.name}
              className="group bg-[#FAF6EE] rounded-lg border border-[#D8D2C2] border-l-4 border-l-[#16A34A] hover:shadow-paper p-7 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-5">
                <Check className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
                <span className="text-spec-s text-[#16A34A]">ELIGIBLE</span>
              </div>
              <h3
                className="text-display-s text-[#1A1B1E]"
                style={{ fontSize: '20px', letterSpacing: '-0.015em' }}
              >
                {c.name}
              </h3>
              <p className="num-mono text-[#C2410C] font-semibold text-[14px] mt-2">
                {c.eligible.toUpperCase()}
              </p>
              <p className="mt-4 pt-4 border-t border-[#D8D2C2] text-body-s text-[#4A4B4F] leading-relaxed">
                {c.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-spec-s text-[#6B6C70]">
          ONE-TIME PROJECTS UNDER A SEPARATE SOW FOLLOW THE REFUND TERMS IN THAT SOW. THIS POLICY
          DOES NOT AUTOMATICALLY APPLY UNLESS THE SOW SAYS IT DOES.
        </p>
      </div>
    </section>
  );
}
