const steps = [
  {
    title: 'Send a written request',
    detail:
      'Email admin@peregrineio.com from your contracting email address with subject "Guarantee request — [Your Company Name]" and a reference to the SLA scope items you believe weren’t met.',
  },
  {
    title: 'We respond within 3 business days',
    detail:
      "You’ll get a confirmation that the request is logged and the engagement is paused while we review.",
  },
  {
    title: 'We review the engagement',
    detail:
      'We compare the SLA scope to delivered work and the eligibility conditions on this page. Most reviews complete in 5 business days; complex multi-month engagements may take longer.',
  },
  {
    title: 'Refund within 10 business days',
    detail:
      'If approved, we issue the refund to your original payment method within 10 business days of approval. If denied, we send a written explanation citing the specific eligibility condition or exclusion that applies.',
  },
];

export function GuaranteeProcess() {
  return (
    <section
      className="bg-[#F4EFE0] border-y border-[#D8D2C2]"
      aria-labelledby="guarantee-process-headline"
    >
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 04 — HOW TO INVOKE</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#1A1B1E]/15" />
          <span className="text-eyebrow text-[#6B6C70]">4 STEPS</span>
        </div>

        <h2 id="guarantee-process-headline" className="text-display-l text-[#1A1B1E]">
          How to invoke the guarantee.
        </h2>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="bg-[#FAF6EE] rounded-lg border border-[#D8D2C2] p-6 hover:shadow-paper transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="num-mono text-[#C2410C] font-bold text-[14px]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-spec-s text-[#6B6C70]">STEP {i + 1}</span>
              </div>
              <h3
                className="text-display-s text-[#1A1B1E]"
                style={{ fontSize: '17px', letterSpacing: '-0.01em' }}
              >
                {s.title}
              </h3>
              <p className="mt-3 pt-3 border-t border-dashed border-[#D8D2C2] text-body-s text-[#4A4B4F] leading-relaxed">
                {s.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
