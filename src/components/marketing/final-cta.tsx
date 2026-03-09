'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Mail } from 'lucide-react';
import { trackCTAClicked } from '@/lib/analytics';

export function MarketingCTA() {
  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245, 158, 11, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gradient glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(245, 158, 11, 0.15) 0%, transparent 60%)`,
        }}
      />

      {/* Corner brackets */}
      <div className="absolute top-12 left-12 w-24 h-24 border-l-2 border-t-2 border-amber-500/20 hidden md:block" />
      <div className="absolute top-12 right-12 w-24 h-24 border-r-2 border-t-2 border-amber-500/20 hidden md:block" />
      <div className="absolute bottom-12 left-12 w-24 h-24 border-l-2 border-b-2 border-amber-500/20 hidden md:block" />
      <div className="absolute bottom-12 right-12 w-24 h-24 border-r-2 border-b-2 border-amber-500/20 hidden md:block" />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-mono mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Taking new clients
          </div>

          {/* Headline */}
          <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-8">
            Ready to fill
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500">
              your calendar?
            </span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Schedule a free 30-minute discovery call. We&apos;ll review your current
            marketing and show you exactly how we&apos;d grow your business.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            {/* Primary CTA */}
            <Link
              href="/start?service=marketing"
              onClick={() => trackCTAClicked('Schedule Discovery Call', 'final_cta', '/start?service=marketing')}
              className="group relative inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold px-10 py-5 text-lg transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_20px_40px_rgba(245,158,11,0.3)]"
            >
              <Calendar className="w-5 h-5" />
              Schedule Discovery Call
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              {/* Corner accents */}
              <div className="absolute -top-1 -left-1 w-3 h-3 border-l-2 border-t-2 border-amber-300" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-r-2 border-b-2 border-amber-300" />
            </Link>
          </div>

          {/* Secondary Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-neutral-500">
            <span>Or reach out directly:</span>
            <a
              href="mailto:marketing@peregrineio.com"
              className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              marketing@peregrineio.com
            </a>
          </div>

          {/* Trust elements */}
          <div className="mt-16 pt-12 border-t border-neutral-800">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="font-mono text-3xl font-bold text-white mb-1">30 min</div>
                <div className="text-sm text-neutral-500">Discovery call</div>
              </div>
              <div>
                <div className="font-mono text-3xl font-bold text-white mb-1">Free</div>
                <div className="text-sm text-neutral-500">Marketing audit</div>
              </div>
              <div>
                <div className="font-mono text-3xl font-bold text-white mb-1">$0</div>
                <div className="text-sm text-neutral-500">Commitment required</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
