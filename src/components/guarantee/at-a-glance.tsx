import { Calendar, RefreshCcw, Clock } from 'lucide-react';

const stats = [
  {
    icon: Calendar,
    value: '30 DAYS',
    label: 'Window from SLA signature',
  },
  {
    icon: RefreshCcw,
    value: '100%',
    label: 'Refund of eligible fees',
  },
  {
    icon: Clock,
    value: '10 BUS DAYS',
    label: 'From approved request to refund',
  },
];

export function GuaranteeAtAGlance() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="at-a-glance-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 01 — AT A GLANCE</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">3 NUMBERS</span>
        </div>

        <h2 id="at-a-glance-headline" className="text-display-l text-[#1A1B1E]">
          The whole thing in three numbers.
        </h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#D8D2C2] border border-[#D8D2C2] rounded-lg overflow-hidden">
          {stats.map(({ icon: Icon, value, label }) => (
            <article
              key={label}
              className="group bg-[#FAF6EE] hover:bg-[#F4EFE0] p-7 transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#F4EFE0] border border-[#D8D2C2]">
                  <Icon className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
                </div>
                <span className="text-spec-s text-[#C2410C]">§ FIG</span>
              </div>
              <p className="num-mono text-[#1A1B1E] font-bold text-[36px] leading-none">{value}</p>
              <p className="mt-3 text-spec-s text-[#6B6C70]">{label.toUpperCase()}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
