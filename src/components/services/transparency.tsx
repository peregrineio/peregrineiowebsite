const phases = [
  {
    num: '01',
    title: 'Discovery call',
    duration: '30 minutes',
    cost: 'FREE',
    body:
      "We hear what's broken. You hear how we'd approach it. If we're not the right shop, we say so. If we are, we move to a workshop.",
  },
  {
    num: '02',
    title: 'Discovery workshop',
    duration: '1–2 weeks',
    cost: 'PAID COMMITMENT',
    body:
      "We sit with you and your team. Map every workflow. Read your contracts. Watch dispatch on a real Tuesday. Output is a written operational map.",
  },
  {
    num: '03',
    title: 'Scoped proposal',
    duration: '1 week',
    cost: 'INCLUDED IN WORKSHOP',
    body:
      'Pixel-faithful spec. Interaction matrix. Compliance pass. Fixed scoped price for build + monthly care. No T&M surprises, no hidden line items.',
  },
  {
    num: '04',
    title: 'Signed SLA → build',
    duration: '4–12 weeks',
    cost: 'PER SLA',
    body:
      'You sign. We build. Weekly updates. QA gates every build. Production-grade from day one — no "we\'ll fix that later" technical debt.',
  },
];

export function ServicesTransparency() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="scoping-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 02 — HOW SCOPING WORKS</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">CALL → WORKSHOP → SLA → BUILD</span>
        </div>

        <h2 id="scoping-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          From &ldquo;tell us what&rsquo;s broken&rdquo; to a signed SLA in 2&ndash;3 weeks.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Nothing about how we scope is mysterious. Here&rsquo;s the entire path from your first
          email to your signed engagement.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((p) => (
            <article
              key={p.num}
              className="group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-lg p-6 transition-all duration-200 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="num-mono text-[#C2410C] text-[16px] font-bold">{p.num}</span>
                <span className="text-spec-s text-[#6B6C70]">{p.cost}</span>
              </div>

              <h3
                className="text-display-s text-[#1A1B1E]"
                style={{ fontSize: '19px', letterSpacing: '-0.015em' }}
              >
                {p.title}
              </h3>

              <p className="num-mono text-[#1A1B1E] font-semibold text-[14px] mt-2">
                {p.duration.toUpperCase()}
              </p>

              <p className="mt-5 pt-5 border-t border-dashed border-[#D8D2C2] text-body-s text-[#4A4B4F] leading-relaxed flex-1">
                {p.body}
              </p>
            </article>
          ))}
        </div>

        {/* Anti-T&M box — the actual scoping promise */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
          <div className="bg-[#F4EFE0] rounded-lg p-7 border-l-4 border-[#F59E0B]">
            <p className="text-eyebrow text-[#C2410C] mb-4">§ THE COMMITMENT</p>
            <p className="text-[#1A1B1E] text-[15px] leading-relaxed">
              <strong>We commit to a scoped number up front.</strong> The line items are in your SLA
              before you sign. If new work appears mid-build, it&rsquo;s a separate, signed change
              order — never a surprise on the next invoice.
            </p>
          </div>
          <div className="bg-[#F4EFE0] rounded-lg p-7 border-l-4 border-[#06B6D4]">
            <p className="text-eyebrow text-[#06B6D4] mb-4">§ WHAT YOU OWN</p>
            <p className="text-[#1A1B1E] text-[15px] leading-relaxed">
              <strong>Every line of code, every database row, every brand asset.</strong> We hand
              over a written runbook so your next engineer (us or someone else) can pick it up cold.
              No platform lock-in disguised as &ldquo;ecosystem&rdquo;.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
