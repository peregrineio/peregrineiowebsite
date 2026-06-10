export function AboutHero() {
  return (
    <section className="relative bg-[#FAF6EE]" aria-labelledby="about-hero-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-10">
          <span className="text-eyebrow text-[#C2410C]">§ ABOUT PEREGRINE IO</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">EST. 2024 · AURORA · HOUSTON</span>
        </div>

        <div className="max-w-4xl">
          <h1 id="about-hero-headline" className="text-display-xl text-[#1A1B1E]">
            Engineers and operators, building software that earns its keep.
          </h1>
          <p className="mt-8 text-body-xl text-[#4A4B4F] max-w-2xl">
            We build custom operations platforms, client portals, and marketing systems for service
            businesses in Aurora, Colorado and Houston, Texas. Two states, one standard.
          </p>
        </div>
      </div>
    </section>
  );
}
