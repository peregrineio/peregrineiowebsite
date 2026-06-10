export function AboutStory() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="about-story-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 01 — OUR STORY</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">EST. 2024 · HOUSTON → AURORA</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 id="about-story-headline" className="text-display-l text-[#1A1B1E]">
              Started in Houston. Growing into Colorado.
            </h2>

            <div className="mt-8 space-y-5 text-body-l text-[#4A4B4F] max-w-[640px]">
              <p>
                Peregrine IO started in 2024 in Houston, building one custom platform at a time for
                operators who had outgrown spreadsheets and shrunk-down SaaS. Our first client (a
                carpet cleaner with four trucks) is still our reference point: every system we build
                should help an operator run a tighter shop, not just look nice in a deck.
              </p>
              <p>
                In 2026 we opened a second office in Aurora, Colorado — same standard, same
                engineering bar, with a CMO running operations on the ground there. Two states, one
                playbook.
              </p>
              <p>
                We don&rsquo;t take templates. We don&rsquo;t take VC money. We&rsquo;re an
                engineer-led shop, paid by the operators we work with, and that&rsquo;s how we like
                it.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-[#D8D2C2]">
              <div>
                <p className="num-mono text-[#1A1B1E] font-bold text-[28px] leading-none">2024</p>
                <p className="text-spec-s text-[#6B6C70] mt-2">FOUNDED · HOUSTON</p>
              </div>
              <div>
                <p className="num-mono text-[#1A1B1E] font-bold text-[28px] leading-none">2026</p>
                <p className="text-spec-s text-[#6B6C70] mt-2">AURORA OFFICE OPENED</p>
              </div>
              <div>
                <p className="num-mono text-[#1A1B1E] font-bold text-[28px] leading-none">100%</p>
                <p className="text-spec-s text-[#6B6C70] mt-2">ENGINEER-LED</p>
              </div>
            </div>
          </div>

          {/* Right — schematic placeholder (no team photos) */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#F4EFE0] border border-[#D8D2C2] rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-eyebrow text-[#C2410C]">§ FOUNDING NOTE</span>
                <span aria-hidden="true" className="flex-1 h-px bg-[#1A1B1E]/15" />
              </div>
              <blockquote className="border-l-2 border-[#F59E0B] pl-5">
                <p
                  className="font-display text-[#1A1B1E] italic"
                  style={{
                    fontWeight: 500,
                    fontSize: '22px',
                    lineHeight: 1.3,
                    letterSpacing: '-0.015em',
                  }}
                >
                  &ldquo;Build it like you own it. Then keep building it.&rdquo;
                </p>
                <cite className="text-spec-s text-[#6B6C70] not-italic mt-3 block">
                  — INTERNAL OPS PRINCIPLE #1
                </cite>
              </blockquote>
              <div className="mt-6 pt-6 border-t border-dashed border-[#D8D2C2] text-spec-s text-[#6B6C70]">
                FIG. 02 — FOUNDING ETHIC &nbsp;·&nbsp; <span className="text-[#C2410C]">REV. 2024.06</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
