import Link from 'next/link';

export function FinalCTA() {
  return (
    <section
      className="relative bg-[#FAF6EE]"
      aria-labelledby="final-cta-headline"
    >
      <div className="container">
        {/* Top rule */}
        <div className="border-t border-[#1A1B1E]" />

        <div className="py-20 md:py-28 text-center max-w-2xl mx-auto">
          <p className="text-eyebrow text-[#C2410C] mb-8">§ 08 — START</p>

          <h2
            id="final-cta-headline"
            className="text-display-l text-[#1A1B1E]"
          >
            Tell us what&rsquo;s broken.
            <br />
            We&rsquo;ll tell you what we&rsquo;d build.
          </h2>

          <p className="mt-8 text-body-l text-[#4A4B4F]">
            Send a short note about your operation. We respond within{' '}
            <span className="num-mono text-[#1A1B1E] font-semibold">48 hours</span> with a scoped
            proposal — no automated drip sequences, no SDR will call you, no &ldquo;book a demo&rdquo;
            funnel.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-[#F59E0B] hover:bg-[#D97706] active:bg-[#B45309] text-[#1A1B1E] font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Start a project →
            </Link>
          </div>

          {/* Contact line */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-spec text-[#6B6C70]">
            <span>
              OR&nbsp;
              <a
                href="mailto:admin@peregrineio.com"
                className="link-amber text-[#1A1B1E] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
              >
                admin@peregrineio.com
              </a>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#D8D2C2]">·</span>
            <span>
              <a
                href="tel:+18325260300"
                className="link-amber num-mono text-[#1A1B1E] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
              >
                832.526.0300
              </a>
            </span>
          </div>

          <p className="mt-8 text-spec-s text-[#6B6C70]">
            CUSTOM-SCOPED · NO PACKAGES · A HUMAN READS EVERY SUBMISSION
          </p>
        </div>

        {/* Bottom rule */}
        <div className="border-b border-[#1A1B1E]" />
      </div>
    </section>
  );
}
