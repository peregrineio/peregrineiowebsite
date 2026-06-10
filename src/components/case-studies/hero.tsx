export function CaseStudiesHero() {
  return (
    <section className="relative bg-[#FAF6EE]" aria-labelledby="case-studies-hero-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-10">
          <span className="text-eyebrow text-[#C2410C]">§ CASE STUDIES</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">FIELD SPECIMENS</span>
        </div>

        <div className="max-w-4xl">
          <h1 id="case-studies-hero-headline" className="text-display-xl text-[#1A1B1E]">
            Real operators. Real numbers. Real disclosures.
          </h1>
          <p className="mt-8 text-body-xl text-[#4A4B4F] max-w-2xl">
            Every metric on this page is a client-reported, time-bound figure with attribution and
            methodology. We don&rsquo;t publish what we can&rsquo;t substantiate.
          </p>
          <p className="mt-4 text-spec text-[#6B6C70] max-w-2xl">
            CLIENT NAMES WITHHELD OUT OF RESPECT FOR THE RELATIONSHIPS. INDUSTRY + GEOGRAPHY DISCLOSED.
          </p>
        </div>
      </div>
    </section>
  );
}
