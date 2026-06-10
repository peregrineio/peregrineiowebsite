export function GuaranteeHero() {
  return (
    <section className="relative bg-[#FAF6EE]" aria-labelledby="guarantee-hero-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-10">
          <span className="text-eyebrow text-[#C2410C]">§ OUR GUARANTEE</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">30-DAY · CONDITIONAL · IN PLAIN ENGLISH</span>
        </div>

        <div className="max-w-4xl">
          <h1 id="guarantee-hero-headline" className="text-display-xl text-[#1A1B1E]">
            30-day money-back. Conditions, in plain English.
          </h1>
          <p className="mt-8 text-body-xl text-[#4A4B4F] max-w-2xl">
            We back every standard engagement with a real, time-bound, conditional money-back
            guarantee. The conditions are on this page — not buried in a 40-page contract.
          </p>
          <div className="mt-6 flex items-center gap-x-6 gap-y-2 flex-wrap text-spec text-[#6B6C70]">
            <span>
              LAST UPDATED: <strong className="text-[#1A1B1E]">JUNE 5, 2026</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              EFFECTIVE: <strong className="text-[#1A1B1E]">JUNE 5, 2026</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
