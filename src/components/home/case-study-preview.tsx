import Link from 'next/link';

interface CaseStudyStub {
  industry: string;
  geo: string;
  headline: string;
  problem: string;
  shipped: string;
  pullQuote: string;
  quoteAttribution: string;
  stats: Array<{ value: string; label: string }>;
  href: string;
  preview: 'lawn' | 'cpa';
}

const cases: CaseStudyStub[] = [
  {
    industry: 'LAWN CARE OPERATOR',
    geo: 'DENVER METRO',
    headline: 'A four-route lawn care operation ran on spreadsheets. Now it runs on software it owns.',
    problem:
      'Owner managing four trucks across the Denver metro on a stack of Google Sheets, Calendly, Stripe, and group text messages. Lost work, double-booked routes, no view of margin per route.',
    shipped:
      'Custom ops platform: route-aware scheduling, mobile tech check-in, Stripe billing-on-completion, weekly margin reporting. Client portal for invoice + agreement self-serve.',
    pullQuote: '"It pays for itself every week."',
    quoteAttribution: 'Owner, lawn care operator',
    stats: [
      { value: '4.5 YR', label: 'RETAINER' },
      { value: '$991K', label: 'BUSINESS IMPACT' },
      { value: '3-5×', label: 'CYCLE FASTER' },
    ],
    href: '/case-studies',
    preview: 'lawn',
  },
  {
    industry: 'CPA PRACTICE',
    geo: 'HOUSTON',
    headline: 'A regulated tax practice needed a CRM their compliance officer would actually sign off on.',
    problem:
      'CPA practice handling sensitive client data under IRC §7216, GLBA Safeguards, and Circular 230. Off-the-shelf CRMs failed encryption + retention rules. Audit risk on every client touch.',
    shipped:
      'CRM + client portal + marketing site built RED-tier: AES-256-GCM PII at rest, GLBA 15-min idle session timeout, §7216 consent signing flow, custom per-table audit triggers.',
    pullQuote: '"My compliance officer said yes the first time."',
    quoteAttribution: 'Managing partner, CPA practice',
    stats: [
      { value: '78 PR', label: 'PROMPTS SHIPPED' },
      { value: 'RED', label: 'COMPLIANCE TIER' },
      { value: '19 REG', label: 'FRAMEWORKS' },
    ],
    href: '/case-studies',
    preview: 'cpa',
  },
];

export function CaseStudyPreview() {
  return (
    <section
      className="relative bg-[#FAF6EE]"
      aria-labelledby="case-headline"
    >
      <div className="container">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 04 — CASE STUDIES</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">2 OF {cases.length} FEATURED</span>
        </div>

        <h2 id="case-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Specimens from the field.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Real builds, anonymized industries. The numbers are real and client-reported. Full case
          studies + receipts available on a discovery call.
        </p>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cases.map((c) => (
            <CaseCard key={c.industry + c.geo} caseStudy={c} />
          ))}
        </div>

        <p className="mt-8 text-spec-s text-[#6B6C70]">
          BUSINESS-IMPACT FIGURES ARE CLIENT-REPORTED OVER 12+ MONTHS POST-LAUNCH. INDIVIDUAL
          RESULTS VARY.
        </p>
      </div>
    </section>
  );
}

function CaseCard({ caseStudy }: { caseStudy: CaseStudyStub }) {
  return (
    <article className="group flex flex-col bg-[#FAF6EE] border border-[#D8D2C2] rounded-xl overflow-hidden hover:shadow-lift hover:border-[#1A1B1E]/20 transition-all duration-200">
      {/* Specimen image */}
      <CasePreview type={caseStudy.preview} />

      <div className="p-8 flex flex-col gap-6 flex-1">
        {/* Industry + geo */}
        <div className="flex items-center gap-3">
          <span className="text-eyebrow text-[#C2410C]">{caseStudy.industry}</span>
          <span aria-hidden="true" className="text-[#D8D2C2]">·</span>
          <span className="text-eyebrow text-[#6B6C70]">{caseStudy.geo}</span>
        </div>

        {/* Headline */}
        <h3 className="text-display-s text-[#1A1B1E]">{caseStudy.headline}</h3>

        {/* Pull quote */}
        <blockquote
          className="border-l-2 border-[#F59E0B] pl-5 my-2"
        >
          <p
            className="font-display text-[#1A1B1E] italic"
            style={{ fontWeight: 500, fontSize: '22px', lineHeight: 1.3, letterSpacing: '-0.015em' }}
          >
            {caseStudy.pullQuote}
          </p>
          <cite className="text-spec-s text-[#6B6C70] not-italic mt-2 block">
            — {caseStudy.quoteAttribution}
          </cite>
        </blockquote>

        {/* Problem + shipped */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <p className="text-spec-s text-[#C2410C] mb-2">THE PROBLEM</p>
            <p className="text-body-s text-[#4A4B4F]">{caseStudy.problem}</p>
          </div>
          <div>
            <p className="text-spec-s text-[#C2410C] mb-2">WHAT WE SHIPPED</p>
            <p className="text-body-s text-[#4A4B4F]">{caseStudy.shipped}</p>
          </div>
        </div>

        {/* Stat grid */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#D8D2C2]">
          {caseStudy.stats.map((s) => (
            <div key={s.label}>
              <p className="num-mono text-[#1A1B1E] font-bold text-[24px] leading-none">
                {s.value}
              </p>
              <p className="text-spec-s text-[#6B6C70] mt-1.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Read more */}
        <Link
          href={caseStudy.href}
          className="link-amber inline-flex items-center gap-1 text-[14px] font-semibold text-[#1A1B1E] w-fit min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm"
        >
          Read the full case study →
        </Link>
      </div>
    </article>
  );
}

function CasePreview({ type }: { type: CaseStudyStub['preview'] }) {
  return (
    <div className="group relative h-[260px] bg-[#1A1B1E] overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 520 260"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        {type === 'lawn' && (
          <g>
            {/* Header */}
            <rect x="0" y="0" width="520" height="42" fill="#15161A" />
            <rect x="20" y="14" width="100" height="14" rx="3" fill="#F4EFE0" />
            <rect x="420" y="10" width="80" height="22" rx="11" fill="#F59E0B" />
            {/* Route map area */}
            <rect x="20" y="62" width="300" height="180" rx="8" fill="#1F2025" />
            <text x="36" y="84" fill="#6B6C70" fontFamily="monospace" fontSize="9">
              ROUTE 03 · TUE
            </text>
            {/* Mock route */}
            <path
              d="M50,160 C100,120 140,180 180,140 C220,100 250,170 290,130"
              stroke="#F59E0B"
              strokeWidth="2"
              fill="none"
              strokeDasharray="3,4"
            />
            {[
              [50, 160], [100, 130], [150, 155], [200, 120], [250, 145], [290, 130]
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" fill={i === 0 ? '#06B6D4' : i === 5 ? '#16A34A' : '#F4EFE0'} />
            ))}
            <text x="36" y="220" fill="#F4EFE0" fontFamily="monospace" fontSize="11" fontWeight="700">
              7 STOPS · 4.2 HR
            </text>

            {/* Right panel */}
            <rect x="336" y="62" width="164" height="86" rx="6" fill="#1F2025" />
            <text x="352" y="84" fill="#6B6C70" fontFamily="monospace" fontSize="8">
              WEEK MARGIN
            </text>
            <text x="352" y="118" fill="#16A34A" fontFamily="monospace" fontWeight="700" fontSize="26">
              +$8,420
            </text>
            <text x="352" y="138" fill="#4A4B4F" fontFamily="monospace" fontSize="8">
              ↑ 18% vs last week
            </text>

            <rect x="336" y="156" width="164" height="86" rx="6" fill="#1F2025" />
            <text x="352" y="178" fill="#6B6C70" fontFamily="monospace" fontSize="8">
              ACTIVE TECHS
            </text>
            <text x="352" y="212" fill="#F4EFE0" fontFamily="monospace" fontWeight="700" fontSize="26">
              4 / 4
            </text>
            <text x="352" y="232" fill="#06B6D4" fontFamily="monospace" fontSize="8">
              ALL CHECKED IN
            </text>
          </g>
        )}

        {type === 'cpa' && (
          <g>
            {/* Header */}
            <rect x="0" y="0" width="520" height="42" fill="#15161A" />
            <rect x="20" y="14" width="100" height="14" rx="3" fill="#F4EFE0" />
            <rect x="420" y="10" width="80" height="22" rx="11" fill="#06B6D4" />
            <text x="436" y="25" fill="#FAF6EE" fontFamily="monospace" fontSize="9" fontWeight="700">
              SECURE
            </text>

            {/* Document panel */}
            <rect x="20" y="62" width="300" height="180" rx="8" fill="#1F2025" />
            <text x="36" y="84" fill="#6B6C70" fontFamily="monospace" fontSize="9">
              §7216 CONSENT · CLIENT
            </text>
            <rect x="36" y="98" width="268" height="3" rx="1" fill="#3A3B40" />
            <rect x="36" y="110" width="240" height="3" rx="1" fill="#3A3B40" />
            <rect x="36" y="122" width="260" height="3" rx="1" fill="#3A3B40" />
            <rect x="36" y="134" width="200" height="3" rx="1" fill="#3A3B40" />
            <rect x="36" y="146" width="180" height="3" rx="1" fill="#3A3B40" />
            {/* Signature box */}
            <rect x="36" y="170" width="268" height="56" rx="4" fill="#0F1014" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3,3" />
            <text x="52" y="192" fill="#6B6C70" fontFamily="monospace" fontSize="8">
              SIGNATURE
            </text>
            <path d="M52,212 C70,206 90,218 110,210 C130,202 150,214 180,208" stroke="#F4EFE0" strokeWidth="1.5" fill="none" />

            {/* Right panel — audit */}
            <rect x="336" y="62" width="164" height="180" rx="6" fill="#1F2025" />
            <text x="352" y="84" fill="#6B6C70" fontFamily="monospace" fontSize="8">
              AUDIT TRAIL
            </text>
            {Array.from({ length: 5 }).map((_, i) => (
              <g key={i}>
                <circle cx="356" cy={108 + i * 26} r="3" fill={i === 0 ? '#16A34A' : '#4A4B4F'} />
                <rect x="366" y={104 + i * 26} width="120" height="4" rx="2" fill="#F4EFE0" opacity={1 - i * 0.15} />
                <rect x="366" y={113 + i * 26} width="80" height="3" rx="1" fill="#6B6C70" opacity={1 - i * 0.15} />
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* Amber duotone wash */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0"
        style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.22) 0%, rgba(194,65,12,0.18) 100%)' }}
      />
    </div>
  );
}
