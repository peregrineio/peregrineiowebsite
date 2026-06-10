import Link from 'next/link';

interface ServiceCard {
  num: string;
  title: string;
  body: string;
  bullets: string[];
  industries: string;
  href: string;
  preview: 'ops' | 'portal' | 'marketing';
}

const services: ServiceCard[] = [
  {
    num: '01',
    title: 'Operations platforms.',
    body:
      'The internal CRM your team actually wants to open. Dispatch, scheduling, invoicing, reporting, AI agents on intake.',
    bullets: [
      'Custom pipelines per service line',
      'Tech mobile + admin desktop',
      'Stripe billing + dunning',
      'Real-time dashboards',
    ],
    industries: 'Lawn care · HVAC · Carpet · Restoration',
    href: '/services',
    preview: 'ops',
  },
  {
    num: '02',
    title: 'Client portals.',
    body:
      'Self-serve portal for your customers. Sign agreements, upload docs, track work, see invoices, pay. Reduces support load.',
    bullets: [
      'Branded to your business',
      'Auth + magic-link sign-in',
      'Document signing + audit log',
      'Pay-by-portal flow',
    ],
    industries: 'CPA · Mortgage · Real Estate · Immigration',
    href: '/services',
    preview: 'portal',
  },
  {
    num: '03',
    title: 'Marketing systems.',
    body:
      'Website + lead funnels + email automation + compliance pages — wired to your ops platform so leads close.',
    bullets: [
      'Conversion-tuned landing pages',
      'Compliance pages (CPA, TDPSA, TCPA)',
      'Lead → CRM hand-off',
      'Search + structured data',
    ],
    industries: 'All service businesses',
    href: '/services',
    preview: 'marketing',
  },
];

export function ServicesOverview() {
  return (
    <section
      className="relative bg-[#FAF6EE]"
      aria-labelledby="services-headline"
    >
      <div className="container">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 03 — WHAT WE BUILD</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">3 SYSTEMS · 1 SHOP</span>
        </div>

        <h2 id="services-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Three systems that work as one.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          We build all three so the seams disappear. A lead from the website lands in the CRM,
          becomes a quote in the ops platform, surfaces in the client portal as an agreement, and
          comes back as paid Stripe revenue. One shop. One stack.
        </p>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceArticle key={service.num} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArticle({ service }: { service: ServiceCard }) {
  return (
    <article className="group flex flex-col bg-[#FAF6EE] border border-[#D8D2C2] rounded-xl overflow-hidden hover:shadow-lift hover:border-[#1A1B1E]/20 transition-all duration-200">
      {/* Visual top — duotone product preview */}
      <ServicePreview type={service.preview} />

      <div className="p-7 flex flex-col gap-5 flex-1">
        <div className="flex items-baseline gap-3">
          <span className="num-mono text-[#C2410C] text-[14px] font-bold">{service.num}</span>
          <span className="text-spec-s text-[#6B6C70]">FIELD-TESTED</span>
        </div>

        <h3 className="text-display-s text-[#1A1B1E]">{service.title}</h3>

        <p className="text-body-s text-[#4A4B4F] leading-relaxed">{service.body}</p>

        <ul className="flex flex-col gap-2 mt-1">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-[14px] text-[#1A1B1E]">
              <span aria-hidden="true" className="block w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 border-t border-[#D8D2C2] flex items-center justify-between gap-3">
          <span className="text-spec-s text-[#6B6C70] truncate">{service.industries}</span>
          <Link
            href={service.href}
            className="link-amber inline-flex items-center gap-1 text-[14px] font-semibold text-[#1A1B1E] hover:text-[#1A1B1E] shrink-0 min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm"
          >
            Learn more →
          </Link>
        </div>
      </div>
    </article>
  );
}

function ServicePreview({ type }: { type: ServiceCard['preview'] }) {
  return (
    <div
      className="group relative h-[200px] bg-[#1A1B1E] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 200"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        {type === 'ops' && (
          <g>
            {/* Sidebar */}
            <rect x="0" y="0" width="64" height="200" fill="#15161A" />
            {Array.from({ length: 5 }).map((_, i) => (
              <rect
                key={i}
                x="12"
                y={20 + i * 32}
                width="40"
                height="6"
                rx="2"
                fill={i === 1 ? '#F59E0B' : '#3A3B40'}
              />
            ))}
            {/* Stat cards */}
            <rect x="80" y="20" width="100" height="60" rx="4" fill="#1F2025" />
            <text x="90" y="38" fill="#6B6C70" fontFamily="monospace" fontSize="7">JOBS</text>
            <text x="90" y="62" fill="#F4EFE0" fontFamily="monospace" fontWeight="700" fontSize="22">247</text>
            <rect x="188" y="20" width="100" height="60" rx="4" fill="#1F2025" />
            <text x="198" y="38" fill="#6B6C70" fontFamily="monospace" fontSize="7">CYCLE</text>
            <text x="198" y="62" fill="#06B6D4" fontFamily="monospace" fontWeight="700" fontSize="22">2.4d</text>
            <rect x="296" y="20" width="92" height="60" rx="4" fill="#1F2025" />
            <text x="306" y="38" fill="#6B6C70" fontFamily="monospace" fontSize="7">REV</text>
            <text x="306" y="62" fill="#F59E0B" fontFamily="monospace" fontWeight="700" fontSize="22">$82K</text>
            {/* Chart */}
            <rect x="80" y="92" width="308" height="92" rx="4" fill="#1F2025" />
            {[30, 44, 28, 52, 40, 60, 50, 68, 62, 78, 72, 88].map((h, i) => (
              <rect
                key={i}
                x={92 + i * 24}
                y={176 - h}
                width="14"
                height={h}
                rx="2"
                fill={i >= 10 ? '#F59E0B' : '#3A3B40'}
              />
            ))}
          </g>
        )}

        {type === 'portal' && (
          <g>
            {/* Header bar */}
            <rect x="0" y="0" width="400" height="44" fill="#15161A" />
            <circle cx="22" cy="22" r="6" fill="#F59E0B" />
            <rect x="38" y="18" width="80" height="8" rx="2" fill="#F4EFE0" />
            <rect x="320" y="14" width="60" height="16" rx="8" fill="#06B6D4" opacity="0.7" />
            {/* Welcome card */}
            <rect x="24" y="60" width="352" height="48" rx="6" fill="#1F2025" />
            <text x="36" y="80" fill="#F4EFE0" fontFamily="monospace" fontSize="11">WELCOME BACK</text>
            <text x="36" y="98" fill="#6B6C70" fontFamily="monospace" fontSize="8">3 documents · 1 awaiting signature</text>
            {/* Doc list rows */}
            {Array.from({ length: 3 }).map((_, i) => (
              <g key={i}>
                <rect
                  x="24"
                  y={118 + i * 24}
                  width="352"
                  height="20"
                  rx="3"
                  fill={i === 0 ? '#2A2B30' : '#1F2025'}
                />
                <circle cx="36" cy={128 + i * 24} r="3" fill={i === 0 ? '#F59E0B' : '#4A4B4F'} />
                <rect x="46" y={125 + i * 24} width="140" height="6" rx="2" fill="#F4EFE0" />
                <rect x="290" y={125 + i * 24} width="60" height="6" rx="2" fill="#6B6C70" />
              </g>
            ))}
          </g>
        )}

        {type === 'marketing' && (
          <g>
            {/* Browser chrome */}
            <rect x="0" y="0" width="400" height="28" fill="#15161A" />
            <circle cx="16" cy="14" r="4" fill="#F59E0B" opacity="0.6" />
            <circle cx="30" cy="14" r="4" fill="#06B6D4" opacity="0.5" />
            <circle cx="44" cy="14" r="4" fill="#4A4B4F" opacity="0.6" />
            <rect x="80" y="9" width="240" height="10" rx="2" fill="#2A2B30" />
            {/* Page */}
            <rect x="0" y="28" width="400" height="172" fill="#1F2025" />
            {/* Hero headline */}
            <rect x="32" y="56" width="240" height="14" rx="2" fill="#F4EFE0" />
            <rect x="32" y="76" width="180" height="14" rx="2" fill="#F4EFE0" />
            {/* CTA */}
            <rect x="32" y="104" width="80" height="22" rx="11" fill="#F59E0B" />
            <rect x="120" y="104" width="80" height="22" rx="11" fill="transparent" stroke="#F4EFE0" strokeWidth="1" />
            {/* Visual */}
            <rect x="220" y="100" width="148" height="80" rx="6" fill="#2A2B30" />
            <rect x="232" y="116" width="60" height="6" rx="2" fill="#06B6D4" />
            <rect x="232" y="130" width="120" height="4" rx="2" fill="#4A4B4F" />
            <rect x="232" y="142" width="100" height="4" rx="2" fill="#4A4B4F" />
            <rect x="232" y="156" width="40" height="12" rx="6" fill="#F59E0B" />
          </g>
        )}
      </svg>

      {/* Amber duotone wash — fades on hover */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0"
        style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.25) 0%, rgba(194,65,12,0.18) 100%)' }}
      />
    </div>
  );
}
