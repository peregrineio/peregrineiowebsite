import Link from 'next/link';

export function CaseStudiesCTA() {
  return (
    <section className="relative bg-[#FAF6EE]" aria-labelledby="cases-cta-headline">
      <div className="container">
        <div className="border-t border-[#1A1B1E]" />

        <div className="py-20 text-center max-w-2xl mx-auto">
          <p className="text-eyebrow text-[#C2410C] mb-8">§ 03 — JOIN THE LIST</p>

          <h2 id="cases-cta-headline" className="text-display-l text-[#1A1B1E]">
            Want to be the next case study?
          </h2>

          <p className="mt-6 text-body-l text-[#4A4B4F]">
            Bring us your operation. If we ship together, we&rsquo;ll publish the numbers — with
            your permission and our methodology. Industry-anonymized if you prefer.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Start a project →
            </Link>
          </div>

          <p className="mt-8 text-spec-s text-[#6B6C70]">
            48-HOUR RESPONSE · CLIENT NAMES OPTIONAL · METHODOLOGY MANDATORY
          </p>
        </div>

        <div className="border-b border-[#1A1B1E]" />
      </div>
    </section>
  );
}
