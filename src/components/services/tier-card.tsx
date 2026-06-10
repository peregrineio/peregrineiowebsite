import Link from 'next/link';
import { Check, X, ArrowRight } from 'lucide-react';

export interface TierCardProps {
  name: string;
  price: string;
  description: string;
  includes: string[];
  excludes?: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  ghost?: boolean;
  badge?: string;
}

export function TierCard({
  name,
  price,
  description,
  includes,
  excludes,
  ctaLabel,
  ctaHref,
  highlighted,
  ghost,
  badge,
}: TierCardProps) {
  const wrap = [
    'group relative bg-[#FAF6EE] rounded-xl p-8 flex flex-col transition-all duration-200 hover:-translate-y-1',
    highlighted
      ? 'border-2 border-[#F59E0B] shadow-lift'
      : 'border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper',
  ].join(' ');

  const ctaClass = ghost
    ? 'inline-flex items-center justify-center gap-1 h-12 px-6 rounded-full border border-[#1A1B1E]/25 text-[#1A1B1E] hover:bg-[#F4EFE0] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2'
    : 'inline-flex items-center justify-center gap-1 h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2';

  return (
    <article className={wrap}>
      {badge && (
        <span className="absolute -top-3 left-8 inline-flex items-center px-3 py-1 rounded-full bg-[#F59E0B] text-[#1A1B1E] text-spec-s">
          ★ {badge}
        </span>
      )}

      {/* Top eyebrow / name */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-eyebrow text-[#C2410C]">§ TIER</span>
        <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
      </div>

      <h3 className="text-display-s text-[#1A1B1E]" style={{ fontSize: '24px', lineHeight: 1.2 }}>
        {name}
      </h3>

      <p className="num-mono text-[#1A1B1E] mt-3" style={{ fontWeight: 700, fontSize: '18px' }}>
        {price}
      </p>

      <p className="text-body-s text-[#4A4B4F] mt-4 leading-relaxed">{description}</p>

      {/* Includes / excludes */}
      <div className="mt-6 pt-6 border-t border-[#D8D2C2] space-y-2.5">
        {includes.map((item) => (
          <div key={item} className="flex items-start gap-2.5 text-[#1A1B1E] text-[14px]">
            <Check className="w-4 h-4 mt-0.5 text-[#F59E0B] shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
        {excludes?.map((item) => (
          <div key={item} className="flex items-start gap-2.5 text-[#6B6C70] text-[14px]">
            <X className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <Link href={ctaHref} className={ctaClass}>
          {ctaLabel}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
