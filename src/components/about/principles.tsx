import { Code2, Shield, BarChart, Map } from 'lucide-react';

const principles = [
  {
    num: '01',
    icon: Code2,
    title: 'Engineering first, marketing second',
    body: 'The shop is run by engineers. Marketing supports engineering, not the other way around. The math has to work before the copy gets clever.',
  },
  {
    num: '02',
    icon: Shield,
    title: 'Operator-owned IP',
    body: 'You own the code, the data, the brand assets, and the runbook. No platform fees in perpetuity. No vendor lock-in disguised as "ecosystem".',
  },
  {
    num: '03',
    icon: BarChart,
    title: 'No vanity metrics',
    body: "Every number we publish has methodology and a footnote. If it can't be measured against an operator's ledger, it doesn't go in the deck.",
  },
  {
    num: '04',
    icon: Map,
    title: 'Two states, one standard',
    body: 'Aurora and Houston work to the same engineering bar, the same SLA template, and the same compliance posture. Where we operate, we operate seriously.',
  },
];

export function AboutPrinciples() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="principles-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 02 — HOW WE WORK</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">{principles.length} PRINCIPLES</span>
        </div>

        <h2 id="principles-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Four principles, applied evenly.
        </h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {principles.map(({ num, icon: Icon, title, body }) => (
            <article
              key={title}
              className="group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-lg p-7 transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-11 h-11 rounded-md bg-[#F4EFE0] border border-[#D8D2C2] inline-flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
                </div>
                <span className="num-mono text-[#C2410C] text-[16px] font-bold">{num}</span>
              </div>
              <h3 className="text-display-s text-[#1A1B1E]" style={{ fontSize: '20px', lineHeight: 1.2 }}>
                {title}
              </h3>
              <p className="mt-3 text-body-s text-[#4A4B4F] leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
