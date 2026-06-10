import Link from 'next/link';

export function ServicesCTA() {
  return (
    <section className="relative bg-[#FAF6EE]" aria-labelledby="services-cta-headline">
      <div className="container">
        <div className="border-t border-[#1A1B1E]" />

        <div className="py-20 text-center max-w-2xl mx-auto">
          <p className="text-eyebrow text-[#C2410C] mb-8">§ 05 — START</p>

          <h2 id="services-cta-headline" className="text-display-l text-[#1A1B1E]">
            Not sure which tier fits?
          </h2>

          <p className="mt-6 text-body-l text-[#4A4B4F]">
            Tell us what you&rsquo;re running and we&rsquo;ll point you to the right engagement.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Start the conversation →
            </Link>
          </div>

          <p className="mt-8 text-spec-s text-[#6B6C70]">
            48-HOUR RESPONSE · A REAL HUMAN READS EVERY SUBMISSION
          </p>
        </div>

        <div className="border-b border-[#1A1B1E]" />
      </div>
    </section>
  );
}
