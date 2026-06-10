export function ServicesHero() {
  return (
    <section className="relative bg-[#FAF6EE]" aria-labelledby="services-hero-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-10">
          <span className="text-eyebrow text-[#C2410C]">§ SERVICES &amp; ENGAGEMENTS</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">SCOPED · CUSTOM · SHIPPED</span>
        </div>

        <div className="max-w-4xl">
          <h1 id="services-hero-headline" className="text-display-xl text-[#1A1B1E]">
            Every engagement is custom. Every project is scoped.
          </h1>
          <p className="mt-8 text-body-xl text-[#4A4B4F] max-w-2xl">
            We don&rsquo;t sell packages. There&rsquo;s no price sheet. Every Peregrine engagement
            starts with a discovery workshop where we map your operation, then propose what to
            build, what it costs, and when it ships. The number is in your SLA before you sign.
          </p>

          <div className="mt-10 pt-6 border-t border-[#D8D2C2] flex flex-wrap items-center gap-x-6 gap-y-2 text-spec">
            <span className="text-[#1A1B1E]">
              <span className="num-mono text-[#C2410C]">DISCOVERY → BLUEPRINT → BUILD</span>
            </span>
            <span aria-hidden="true" className="text-[#D8D2C2]">·</span>
            <span className="text-[#1A1B1E]">
              <span className="num-mono text-[#C2410C]">NO</span>
              <span className="text-[#6B6C70]"> TEMPLATES</span>
            </span>
            <span aria-hidden="true" className="text-[#D8D2C2]">·</span>
            <span className="text-[#1A1B1E]">
              <span className="num-mono text-[#C2410C]">CODE</span>
              <span className="text-[#6B6C70]"> YOU OWN</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
