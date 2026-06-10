import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface Metric {
  value: string;
  label: string;
  footnote: string;
}

export interface CaseStudyCardProps {
  id: string;
  badge: string;
  name: string;
  industry: string;
  headline: string;
  body: string;
  metrics: Metric[];
  footnote: React.ReactNode;
  featured?: boolean;
  ctaHref?: string;
}

export function CaseStudyCard({
  id,
  badge,
  name,
  industry,
  headline,
  body,
  metrics,
  footnote,
  featured = false,
  ctaHref,
}: CaseStudyCardProps) {
  return (
    <article
      id={id}
      className="group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-xl p-8 md:p-10 transition-all duration-200 flex flex-col h-full"
    >
      {/* Top eyebrow row */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-eyebrow text-[#C2410C]">§ {badge.toUpperCase()}</span>
        <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
        <span className="text-eyebrow text-[#06B6D4]">{industry.toUpperCase()}</span>
      </div>

      {/* Anonymized name */}
      <p
        className="text-display-s text-[#1A1B1E]"
        style={{ fontSize: featured ? '24px' : '20px', letterSpacing: '-0.015em' }}
      >
        {name}
      </p>

      {/* Headline */}
      <h3
        className={featured ? 'text-display-m mt-3 text-[#1A1B1E]' : 'text-display-s mt-3 text-[#1A1B1E]'}
      >
        {headline}
      </h3>

      {/* Metrics */}
      <div className={`mt-7 grid gap-6 ${metrics.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {metrics.map((m) => (
          <div key={m.label} className="metric">
            <p
              className="num-mono text-[#1A1B1E]"
              style={{ fontWeight: 700, fontSize: featured ? '40px' : '32px', lineHeight: 1 }}
            >
              {m.value}
              <sup className="text-[#C2410C] text-sm align-top ml-0.5">{m.footnote}</sup>
            </p>
            <p className="mt-2 text-spec-s text-[#6B6C70]">{m.label.toUpperCase()}</p>
          </div>
        ))}
      </div>

      <p className="mt-7 text-body-s text-[#4A4B4F] leading-relaxed">{body}</p>

      {/* Hairline */}
      <hr className="my-7 border-[#D8D2C2]" />

      {/* Footnote */}
      <div className="text-spec-s text-[#6B6C70] leading-relaxed">{footnote}</div>

      {ctaHref && (
        <div className="mt-6">
          <Link
            href={ctaHref}
            className="link-amber inline-flex items-center gap-1 text-[14px] font-semibold text-[#1A1B1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0 w-fit"
          >
            Read full case study
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </article>
  );
}
