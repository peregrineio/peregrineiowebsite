import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Engagement {
  num: string;
  name: string;
  forWhom: string;
  description: string;
  includes: string[];
  typicalTimeline: string;
  industriesShipped: string;
  ctaHref: string;
  popular?: boolean;
}

const engagements: Engagement[] = [
  {
    num: '01',
    name: 'Operations platforms',
    forWhom: 'For operators who outgrew off-the-shelf SaaS.',
    description:
      'Your internal CRM, dispatcher, scheduler, billing, and reporting — built around how your shop actually works. Pairs naturally with a client portal and a marketing site that feeds it.',
    includes: [
      'Custom pipelines per service line',
      'Technician mobile + admin desktop',
      'Stripe billing + dunning',
      'Real-time dashboards + weekly reports',
      'AI agents for intake / dispatch / collections (optional)',
    ],
    typicalTimeline: '6–12 weeks',
    industriesShipped: 'Lawn care · HVAC · Carpet · Restoration · Trades',
    ctaHref: '/contact?engagement=ops',
    popular: true,
  },
  {
    num: '02',
    name: 'Client portals',
    forWhom: 'For practices and service shops whose clients want self-serve.',
    description:
      'A branded self-serve portal where your clients sign agreements, upload documents, see their job status, and pay invoices. Reduces support load and gives clients a real artifact of work-in-progress.',
    includes: [
      'Branded to your business',
      'Auth (magic-link or password)',
      'Document signing + audit log',
      'Pay-by-portal flow',
      'Compliance flows (consent signing, retention)',
    ],
    typicalTimeline: '4–8 weeks',
    industriesShipped: 'CPA · Mortgage · Real Estate · Immigration · Legal',
    ctaHref: '/contact?engagement=portal',
  },
  {
    num: '03',
    name: 'Marketing systems',
    forWhom: 'For operators tired of agency churn and template websites.',
    description:
      'Website + landing pages + lead funnels + compliance + email automation — wired to the ops platform so leads close. Built on a stack you own, not a no-code platform you rent.',
    includes: [
      'Conversion-tuned landing pages',
      'Compliance pages (CPA, TDPSA, TCPA, accessibility)',
      'Lead → CRM hand-off',
      'Search + structured data',
      'Optional ad spend management (Meta + Google)',
    ],
    typicalTimeline: '3–6 weeks',
    industriesShipped: 'All service businesses',
    ctaHref: '/contact?engagement=marketing',
  },
];

export function ServicesTiers() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="engagements-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 01 — WHAT WE BUILD</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">3 OFFERINGS · ALL CUSTOM-SCOPED</span>
        </div>

        <h2 id="engagements-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Three things we build. One way we build them.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Most engagements combine two of the three. Cost depends on your scope, the integrations
          you need, and the compliance surface area. We&rsquo;ll tell you the number after we
          understand the work &mdash; never before.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {engagements.map((e) => (
            <EngagementCard key={e.num} engagement={e} />
          ))}
        </div>

        {/* Anti-package notice */}
        <div className="mt-10 bg-[#F4EFE0] rounded-lg p-6 border-l-4 border-[#F59E0B] max-w-3xl mx-auto">
          <p className="text-eyebrow text-[#C2410C] mb-3">§ ON PRICING</p>
          <p className="text-[#1A1B1E] text-[15px] leading-relaxed">
            <strong>We don&rsquo;t publish a price sheet because we don&rsquo;t sell packages.</strong>{' '}
            A four-truck lawn operation needs different software than a six-attorney immigration
            firm. We scope to the operation, not to a tier. The scoped price lands in your SLA
            before you sign &mdash; no hidden line items, no mid-build surprises.
          </p>
        </div>
      </div>
    </section>
  );
}

function EngagementCard({ engagement }: { engagement: Engagement }) {
  return (
    <article
      className={
        'group relative bg-[#FAF6EE] rounded-xl p-8 flex flex-col transition-all duration-200 hover:-translate-y-1 ' +
        (engagement.popular
          ? 'border-2 border-[#F59E0B] shadow-lift'
          : 'border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper')
      }
    >
      {engagement.popular && (
        <span className="absolute -top-3 left-8 inline-flex items-center px-3 py-1 rounded-full bg-[#F59E0B] text-[#1A1B1E] text-spec-s">
          ★ MOST COMMON
        </span>
      )}

      {/* Top eyebrow */}
      <div className="flex items-center gap-3 mb-4">
        <span className="num-mono text-[#C2410C] text-[14px] font-bold">{engagement.num}</span>
        <span className="text-eyebrow text-[#6B6C70]">§ ENGAGEMENT</span>
        <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
      </div>

      {/* Name + "for" */}
      <h3 className="text-display-s text-[#1A1B1E]" style={{ fontSize: '24px', lineHeight: 1.2 }}>
        {engagement.name}
      </h3>
      <p className="text-spec-s text-[#C2410C] mt-2">{engagement.forWhom.toUpperCase()}</p>

      {/* Description */}
      <p className="text-body-s text-[#4A4B4F] mt-5 leading-relaxed">{engagement.description}</p>

      {/* Includes */}
      <div className="mt-6 pt-6 border-t border-[#D8D2C2]">
        <p className="text-spec-s text-[#6B6C70] mb-3">WHAT&rsquo;S INCLUDED</p>
        <ul className="space-y-2.5">
          {engagement.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[#1A1B1E] text-[14px]">
              <span
                aria-hidden="true"
                className="block w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stats row */}
      <div className="mt-6 pt-6 border-t border-[#D8D2C2] grid grid-cols-2 gap-4">
        <div>
          <p className="text-spec-s text-[#6B6C70]">TYPICAL TIMELINE</p>
          <p className="num-mono text-[#1A1B1E] font-bold text-[16px] mt-1">
            {engagement.typicalTimeline}
          </p>
        </div>
        <div>
          <p className="text-spec-s text-[#6B6C70]">SHIPPED FOR</p>
          <p className="text-[#1A1B1E] text-[13px] mt-1 leading-tight">
            {engagement.industriesShipped}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8">
        <Link
          href={engagement.ctaHref}
          className={
            engagement.popular
              ? 'inline-flex w-full items-center justify-center gap-1 h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2'
              : 'inline-flex w-full items-center justify-center gap-1 h-12 px-6 rounded-full border border-[#1A1B1E]/25 text-[#1A1B1E] hover:bg-[#F4EFE0] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2'
          }
        >
          Scope this engagement
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
