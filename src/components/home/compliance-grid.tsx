interface Regulation {
  short: string;
  name: string;
  description: string;
  industry: string;
  scope: string;
}

const regulations: Regulation[] = [
  { short: 'GLBA', name: 'Gramm-Leach-Bliley Act', description: 'Financial data safeguards rule.', industry: 'CPA · Mortgage', scope: 'FEDERAL' },
  { short: 'IRC §7216', name: 'IRC Section 7216', description: 'Tax preparer disclosure + consent.', industry: 'CPA', scope: 'FEDERAL' },
  { short: 'Circular 230', name: 'Treasury Circular 230', description: 'Tax practitioner standards.', industry: 'CPA', scope: 'FEDERAL' },
  { short: 'TDPSA', name: 'Texas Data Privacy & Security Act', description: 'TX consumer privacy.', industry: 'All TX clients', scope: 'TEXAS' },
  { short: 'CPA (CO)', name: 'Colorado Privacy Act', description: 'CO consumer privacy + GPC mandate.', industry: 'All CO clients', scope: 'COLORADO' },
  { short: 'TCPA', name: 'Telephone Consumer Protection', description: 'SMS / call consent management.', industry: 'All clients', scope: 'FEDERAL' },
  { short: 'CAN-SPAM', name: 'CAN-SPAM Act', description: 'Commercial email rules.', industry: 'All clients', scope: 'FEDERAL' },
  { short: 'WCAG 2.1 AA', name: 'Web Content Accessibility', description: 'Public-facing UI accessibility.', industry: 'All clients', scope: 'INTERNATIONAL' },
  { short: 'RESPA', name: 'Real Estate Settlement Procedures', description: 'Settlement charge disclosure.', industry: 'Mortgage · Real Estate', scope: 'FEDERAL' },
  { short: 'TILA / Reg Z', name: 'Truth in Lending Act', description: 'Loan cost disclosure.', industry: 'Mortgage', scope: 'FEDERAL' },
  { short: 'ECOA / Reg B', name: 'Equal Credit Opportunity', description: 'Anti-discrimination in lending.', industry: 'Mortgage', scope: 'FEDERAL' },
  { short: 'FCRA', name: 'Fair Credit Reporting Act', description: 'Credit pull notice + handling.', industry: 'Mortgage', scope: 'FEDERAL' },
  { short: 'Fair Housing', name: 'Fair Housing Act', description: 'Anti-discrimination in housing.', industry: 'Real Estate · Mortgage', scope: 'FEDERAL' },
  { short: 'MREC', name: 'Maryland Real Estate Commission', description: 'MD-specific real estate rules.', industry: 'Real Estate', scope: 'MARYLAND' },
  { short: 'NAR Settlement', name: 'NAR Buyer-Agent Settlement', description: 'New buyer-rep agreement rules.', industry: 'Real Estate', scope: 'INDUSTRY' },
  { short: 'EPA RRP', name: 'EPA Renovation, Repair & Painting', description: 'Lead-safe work practices.', industry: 'Restoration', scope: 'FEDERAL' },
  { short: 'OSHA', name: 'Occupational Safety & Health', description: 'Worker safety standards.', industry: 'Restoration · Trades', scope: 'FEDERAL' },
  { short: 'SB 1255 (TX)', name: 'Texas Mold Assessment Bill', description: 'Mold remediation licensing.', industry: 'Restoration', scope: 'TEXAS' },
  { short: 'UPIL', name: 'Unauthorized Practice of Law', description: 'Immigration paralegal scope rules.', industry: 'Immigration', scope: 'JURISDICTIONAL' },
  { short: 'IOLTA', name: 'Interest on Lawyer Trust Accounts', description: 'Trust accounting for legal firms.', industry: 'Immigration · Legal', scope: 'JURISDICTIONAL' },
  { short: 'CO AI Act', name: 'Colorado AI Act (eff. Jan 2027)', description: 'High-risk AI algorithmic disclosure.', industry: 'All CO clients', scope: 'COLORADO' },
];

export function ComplianceGrid() {
  return (
    <section
      className="relative bg-[#F4EFE0] border-y border-[#D8D2C2]"
      aria-labelledby="compliance-headline"
    >
      <div className="container">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 06 — SHIPPED AGAINST</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#1A1B1E]/15" />
          <span className="text-eyebrow text-[#6B6C70]">{regulations.length} FRAMEWORKS</span>
        </div>

        <h2 id="compliance-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          We&rsquo;ve built under serious regulation.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Operators in regulated industries don&rsquo;t have time to retrain their software shop. We
          come pre-fluent. Below: every framework we&rsquo;ve actively shipped against.
        </p>

        {/* Schematic grid — drafting feel */}
        <div className="mt-12 relative">
          {/* Drafting frame */}
          <div className="absolute -top-2 -left-2 -right-2 -bottom-2 border border-[#1A1B1E]/15 rounded-lg pointer-events-none" />

          {/* Corner marks */}
          {[
            'top-0 left-0',
            'top-0 right-0',
            'bottom-0 left-0',
            'bottom-0 right-0',
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`absolute ${pos} -translate-x-1/2 -translate-y-1/2 [.top-0]:translate-y-0 [.bottom-0]:translate-y-0`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" className="text-[#06B6D4]">
                <path d="M7 0 L7 14 M0 7 L14 7" stroke="currentColor" strokeWidth="1" />
              </svg>
            </span>
          ))}

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[#1A1B1E]/15 border border-[#1A1B1E]/15 rounded-md overflow-hidden">
            {regulations.map((reg) => (
              <RegulationTile key={reg.short} reg={reg} />
            ))}
          </div>
        </div>

        {/* Closing line */}
        <div className="mt-10 text-center">
          <p className="text-spec text-[#1A1B1E] max-w-2xl mx-auto">
            Most shops won&rsquo;t take regulated industries on. We&rsquo;ve already shipped against{' '}
            <span className="text-[#C2410C] font-bold">{regulations.length} frameworks</span>. The
            list keeps growing because the work keeps growing.
          </p>
        </div>
      </div>
    </section>
  );
}

function RegulationTile({ reg }: { reg: Regulation }) {
  return (
    <article className="group bg-[#FAF6EE] hover:bg-[#F4EFE0] p-5 flex flex-col gap-3 transition-colors duration-200 relative min-h-[180px]">
      {/* Top row — short label + scope tag */}
      <div className="flex items-start justify-between gap-2">
        <p className="text-spec text-[#1A1B1E] font-bold leading-tight">{reg.short}</p>
        <span className="text-spec-s text-[#06B6D4] shrink-0">{reg.scope}</span>
      </div>

      {/* Hairline */}
      <div className="h-px bg-[#1A1B1E]/15" />

      {/* Full name */}
      <p className="text-body-s text-[#4A4B4F] leading-snug">{reg.name}</p>

      {/* Description */}
      <p className="text-spec-s text-[#6B6C70] leading-relaxed mt-auto">{reg.description}</p>

      {/* Industry footer */}
      <div className="pt-2 border-t border-dashed border-[#D8D2C2]">
        <p className="text-spec-s">
          <span className="text-[#C2410C]">INDUSTRY · </span>
          <span className="text-[#06B6D4]">{reg.industry}</span>
        </p>
      </div>

      {/* Hover annotation arrow */}
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#F59E0B]"
      >
        ↗
      </span>
    </article>
  );
}
