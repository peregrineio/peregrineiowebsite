export function GuaranteeContactBlock() {
  return (
    <section className="relative bg-[#FAF6EE]">
      <div className="container">
        <div className="border-t border-[#1A1B1E]" />

        <div className="py-20 text-center max-w-2xl mx-auto">
          <p className="text-eyebrow text-[#C2410C] mb-8">§ 06 — STILL HAVE QUESTIONS</p>

          <h2 className="text-display-l text-[#1A1B1E]">
            Questions about whether your engagement qualifies?
          </h2>

          <p className="mt-6 text-body-l text-[#4A4B4F]">
            Email{' '}
            <a
              href="mailto:admin@peregrineio.com"
              className="link-amber text-[#1A1B1E] font-semibold min-h-0 min-w-0"
            >
              admin@peregrineio.com
            </a>{' '}
            and reference your SLA. We respond within{' '}
            <span className="text-[#1A1B1E] font-semibold num-mono">3 business days</span>.
          </p>

          <p className="mt-8 text-spec-s text-[#6B6C70]">
            OR CALL <a href="tel:+18325260300" className="link-amber text-[#1A1B1E] font-semibold num-mono">832.526.0300</a>
          </p>
        </div>

        <div className="border-b border-[#1A1B1E]" />
      </div>
    </section>
  );
}
