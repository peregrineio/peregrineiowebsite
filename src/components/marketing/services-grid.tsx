'use client';

import { Target, Video, MapPin, BarChart3, ArrowRight, Zap } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'Facebook & Instagram Ads',
    description: 'Lead generation campaigns optimized daily by AI. Custom targeting for homeowners in your service area.',
    stat: '$25',
    statLabel: 'avg. CPL',
  },
  {
    icon: Video,
    title: 'AI Video Content',
    description: 'Scroll-stopping videos created from your photos and testimonials. No film crew required.',
    stat: '4x',
    statLabel: 'engagement',
  },
  {
    icon: MapPin,
    title: 'Google Business',
    description: 'Weekly posts, review management, and optimization to dominate local search.',
    stat: '7x',
    statLabel: 'more clicks',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Weekly reports, lead tracking, and ROI calculations. Full transparency, always.',
    stat: '100%',
    statLabel: 'transparent',
  },
];

export function ServicesGrid() {
  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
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
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="font-mono text-sm text-amber-500 tracking-wider uppercase">
                Services
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-end">
              <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1]">
                Everything you need.
                <br />
                <span className="text-neutral-500">Nothing you don&apos;t.</span>
              </h2>
              <p className="text-lg text-neutral-400 leading-relaxed max-w-md">
                Complete digital marketing managed by AI and humans working together.
                Results-focused, not vanity metrics.
              </p>
            </div>
          </div>

          {/* Key Differentiator Card */}
          <div className="mb-12 p-8 md:p-12 bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 relative">
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-amber-500/40" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-amber-500/40" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-amber-500/40" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-amber-500/40" />

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-400 text-sm font-mono mb-6">
                  <Zap className="w-4 h-4" />
                  Key Differentiator
                </div>
                <h3 className="font-[family-name:var(--font-sora)] text-2xl md:text-3xl font-bold text-white mb-4">
                  Leads flow directly into your CRM
                </h3>
                <p className="text-neutral-400 text-lg leading-relaxed mb-6">
                  No manual data entry. No spreadsheets. When someone fills out your ad form,
                  they&apos;re instantly in your system—ready to be contacted, quoted, and converted.
                </p>
                <div className="flex items-center gap-2 text-amber-500 font-medium">
                  <span>Seamless integration with our Trio Platform</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Visual Flow Diagram */}
              <div className="relative h-64 md:h-80">
                {/* Flow visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-4 md:gap-8">
                    {/* Facebook */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                        <Target className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
                      </div>
                      <span className="text-xs text-neutral-500 font-mono">ADS</span>
                    </div>

                    {/* Arrow */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 md:w-16 h-px bg-gradient-to-r from-blue-400 to-amber-500 relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-amber-500 rotate-45" />
                      </div>
                      <span className="text-[10px] text-neutral-600 font-mono mt-1">AUTO</span>
                    </div>

                    {/* CRM */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center">
                        <BarChart3 className="w-8 h-8 md:w-10 md:h-10 text-amber-500" />
                      </div>
                      <span className="text-xs text-amber-500 font-mono">CRM</span>
                    </div>

                    {/* Arrow */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 md:w-16 h-px bg-gradient-to-r from-amber-500 to-emerald-500 relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-emerald-500 rotate-45" />
                      </div>
                      <span className="text-[10px] text-neutral-600 font-mono mt-1">INSTANT</span>
                    </div>

                    {/* Revenue */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-neutral-800 border border-emerald-500/50 flex items-center justify-center">
                        <span className="text-2xl md:text-3xl font-bold text-emerald-500">$</span>
                      </div>
                      <span className="text-xs text-emerald-500 font-mono">REVENUE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-6 bg-neutral-900/50 border border-neutral-800 hover:border-amber-500/30 transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-amber-500" />
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Stat */}
                  <div className="flex items-baseline gap-2 pt-4 border-t border-neutral-800">
                    <span className="font-mono text-2xl font-bold text-amber-500">
                      {service.stat}
                    </span>
                    <span className="text-xs text-neutral-500 uppercase tracking-wider">
                      {service.statLabel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
