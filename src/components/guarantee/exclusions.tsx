interface Exclusion {
  title: string;
  body: string;
}

const items: Exclusion[] = [
  {
    title: 'Scope changes you initiated',
    body: 'If you signed a change order mid-engagement to add features, modify deliverables, or re-skin after design approval, fees attributable to those changes are not refundable.',
  },
  {
    title: 'Out-of-pocket pass-through expenses',
    body: 'Paid ad spend, third-party software licenses, domain fees, stock assets, SSL certs — refunded only to the extent the upstream provider refunds us.',
  },
  {
    title: 'Time-and-materials work outside the SLA scope',
    body: 'Hours billed under a separately approved T&M arrangement are not subject to this guarantee.',
  },
  {
    title: 'Renewals and subsequent months',
    body: 'Monthly care fees billed after the first month (or after Day 31 of the SLA, whichever comes later) are non-refundable.',
  },
  {
    title: 'Engagements terminated for client breach',
    body: 'If we terminate under Terms § 11 for material breach (non-payment, scope abuse, prohibited use), refunds do not apply.',
  },
  {
    title: 'Force majeure events',
    body: 'If genuine force majeure prevents delivery, we work with you on a delivery extension. Refund eligibility is decided case-by-case in good faith.',
  },
];

export function GuaranteeExclusions() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="exclusions-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 03 — EXCLUSIONS</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">{items.length} CASES</span>
        </div>

        <h2 id="exclusions-headline" className="text-display-l text-[#1A1B1E]">
          What&rsquo;s not covered.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          These are the only cases where the guarantee doesn&rsquo;t apply. No surprises buried in
          fine print.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-lg p-6 flex gap-5 transition-all duration-200"
            >
              <div
                aria-hidden="true"
                className="shrink-0 w-11 h-11 rounded-md bg-[#F4EFE0] border border-[#D8D2C2] inline-flex items-center justify-center num-mono text-[#C2410C] font-bold text-[14px]"
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="flex-1">
                <h3
                  className="text-display-s text-[#1A1B1E]"
                  style={{ fontSize: '17px', letterSpacing: '-0.01em' }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-body-s text-[#4A4B4F] leading-relaxed">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
