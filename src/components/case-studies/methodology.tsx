import { ExternalLink } from 'lucide-react';

export function CaseStudiesMethodology() {
  return (
    <section className="bg-[#F4EFE0] border-y border-[#D8D2C2]" aria-labelledby="methodology-headline">
      <div className="container max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 02 — HOW WE PUBLISH</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#1A1B1E]/15" />
          <span className="text-eyebrow text-[#6B6C70]">FTC 16 CFR §255</span>
        </div>

        <h2 id="methodology-headline" className="text-display-l text-[#1A1B1E]">
          Why we footnote every number.
        </h2>

        <div className="mt-8 space-y-5 text-body-l text-[#4A4B4F] max-w-3xl">
          <p>
            FTC endorsement rules require that any quantitative outcome attributed to a service
            provider be substantiated, time-bound, and disclosed with material connections. We take
            that seriously.
          </p>
          <p>
            Every number on this page is a client-reported figure with attached methodology,
            measurement window, and the standard reminder that individual results vary. We list
            material connections (current client, written permission, date) for each case so you
            know exactly what you&rsquo;re reading.
          </p>
          <p className="text-[#1A1B1E] font-semibold">
            If a figure can&rsquo;t be substantiated, it isn&rsquo;t here.
          </p>
        </div>

        <a
          href="https://www.ftc.gov/legal-library/browse/rules/guides-concerning-use-endorsements-testimonials-advertising"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 link-amber inline-flex items-center gap-1.5 text-[#1A1B1E] font-semibold text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
        >
          FTC Endorsement Guides — 16 CFR Part 255
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
