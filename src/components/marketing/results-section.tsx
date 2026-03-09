'use client';

import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { trackCTAClicked } from '@/lib/analytics';

export function ResultsSection() {
  return (
    <section id="results-section" className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245, 158, 11, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="font-mono text-sm text-amber-500 tracking-wider uppercase">
                Case Study
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1]">
              Real results.
              <br />
              <span className="text-neutral-500">Real businesses.</span>
            </h2>
          </div>

          {/* Case Study */}
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-20">
            {/* Left Column - Story */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <span className="inline-block font-mono text-xs text-amber-500/60 tracking-wider uppercase mb-2">
                  Featured Client
                </span>
                <h3 className="font-[family-name:var(--font-sora)] text-3xl md:text-4xl font-bold text-white mb-2">
                  GreenBee Lawn Care
                </h3>
                <p className="text-neutral-500">
                  Lawn Care / Home Services • Houston, TX
                </p>
              </div>

              <div className="space-y-8 mb-8">
                <div>
                  <h4 className="font-mono text-sm text-amber-500 uppercase tracking-wider mb-3">
                    The Challenge
                  </h4>
                  <p className="text-neutral-300 text-lg leading-relaxed">
                    14-year-old company with zero digital presence. Relied entirely on
                    word-of-mouth and door hangers. Needed to reach new homeowners
                    before peak season.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-sm text-amber-500 uppercase tracking-wider mb-3">
                    Our Solution
                  </h4>
                  <p className="text-neutral-300 text-lg leading-relaxed">
                    Complete digital marketing launch: Facebook lead gen ads with
                    AI-optimized targeting, weekly Google Business posts, and
                    scroll-stopping video content created from their before/after photos.
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className="relative p-8 bg-amber-500/5 border-l-2 border-amber-500">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-amber-500/20" />
                <p className="text-xl md:text-2xl text-white italic leading-relaxed mb-4">
                  &ldquo;First time we&apos;ve ever done digital marketing. The team made it
                  easy and the leads are coming in.&rdquo;
                </p>
                <p className="text-neutral-500">
                  — Dean, Owner of GreenBee Lawn Care
                </p>
              </div>
            </div>

            {/* Right Column - Stats */}
            <div className="lg:col-span-2">
              <div className="bg-neutral-900/50 border border-neutral-800 p-8">
                <h4 className="font-mono text-sm text-neutral-500 uppercase tracking-wider mb-6">
                  Campaign Results
                </h4>

                <div className="space-y-6">
                  <div className="pb-6 border-b border-neutral-800">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-neutral-400">Monthly Ad Spend</span>
                      <span className="font-mono text-2xl font-bold text-white">$350</span>
                    </div>
                    <div className="text-xs text-neutral-600">Direct to Facebook/Google</div>
                  </div>

                  <div className="pb-6 border-b border-neutral-800">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-neutral-400">Cost Per Lead</span>
                      <span className="font-mono text-2xl font-bold text-emerald-500">&lt;$25</span>
                    </div>
                    <div className="text-xs text-neutral-600">Qualified homeowner leads</div>
                  </div>

                  <div className="pb-6 border-b border-neutral-800">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-neutral-400">Weekly Reach</span>
                      <span className="font-mono text-2xl font-bold text-white">5,000+</span>
                    </div>
                    <div className="text-xs text-neutral-600">Local homeowners</div>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-neutral-400">Platform</span>
                      <span className="font-mono text-lg font-bold text-white">FB + IG</span>
                    </div>
                    <div className="text-xs text-neutral-600">Meta Lead Gen Ads</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-neutral-800">
            {[
              { value: '$991K+', label: 'Business Value', sublabel: 'Generated for clients' },
              { value: '$25', label: 'Average CPL', sublabel: 'Home services industry' },
              { value: 'Weekly', label: 'Reports', sublabel: 'Full transparency' },
              { value: '0', label: 'Contracts', sublabel: 'Month-to-month' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0a0a0a] p-8 text-center">
                <div className="font-mono text-3xl md:text-4xl font-bold text-amber-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-white font-medium mb-1">{stat.label}</div>
                <div className="text-xs text-neutral-500">{stat.sublabel}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-neutral-400 mb-6">Want results like this for your business?</p>
            <Link
              href="/start?service=marketing"
              onClick={() => trackCTAClicked('Get Started - Results', 'results_section', '/start?service=marketing')}
              className="group inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold px-8 py-4 text-lg transition-all duration-300"
            >
              Get Your Free Audit
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
