import Link from 'next/link';

export function GuaranteeWhatThisIsnt() {
  return (
    <section
      className="bg-[#FAF6EE]"
      aria-labelledby="what-this-isnt-headline"
    >
      <div className="container max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 05 — THE FINE PRINT</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">CONDITIONAL · NOT UNCONDITIONAL</span>
        </div>

        <h2 id="what-this-isnt-headline" className="text-display-l text-[#1A1B1E]">
          What this guarantee isn&rsquo;t.
        </h2>

        <div className="mt-8 bg-[#FAF6EE] border-l-4 border-[#F59E0B] pl-8 py-2 space-y-5 text-body-l text-[#4A4B4F]">
          <p>
            This is a conditional guarantee &mdash; not an unconditional satisfaction guarantee. We
            will not refund based on subjective dissatisfaction with deliverables that match the
            scope you approved. We don&rsquo;t guarantee business outcomes; software outcomes depend
            on factors outside our control (your operational baseline, team adoption, market
            conditions).
          </p>
          <p>
            Any agency claiming &ldquo;lifetime satisfaction guarantee&rdquo; on custom software
            work is either misrepresenting their terms or running a refund-arbitrage business
            model. We don&rsquo;t.
          </p>
        </div>

        <p className="mt-8">
          <Link
            href="/terms#guarantee"
            className="link-amber inline-flex items-center text-[#1A1B1E] font-semibold text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
          >
            Read the underlying contract language in our Terms of Service →
          </Link>
        </p>
      </div>
    </section>
  );
}
