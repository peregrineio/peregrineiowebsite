'use client';

import { Phone, FileText, Rocket, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Phone,
    title: 'Discovery Call',
    time: '30 min',
    description: 'We learn about your business, services, and goals. You tell us what\'s working and where you want to grow.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Strategy & Setup',
    time: 'Week 1',
    description: 'Custom marketing strategy: audiences, creative concepts, content calendar. You approve before launch.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Launch & Optimize',
    time: 'Week 2-3',
    description: 'Campaigns go live. AI monitors 24/7 while we optimize creative, targeting, and budgets weekly.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Scale & Grow',
    time: 'Ongoing',
    description: 'Scale what works, cut what doesn\'t. Monthly strategy calls keep us aligned with your goals.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-[#fdfbf7] relative overflow-hidden">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="font-mono text-sm text-amber-600 tracking-wider uppercase">
                Process
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-end">
              <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 leading-[1.1]">
                How it
                <br />
                <span className="text-amber-600">works.</span>
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                From discovery to leads in 2-3 weeks. No long onboarding,
                no complicated setup. Just results.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line (desktop) */}
            <div className="hidden md:block absolute left-[39px] top-0 bottom-0 w-px bg-neutral-200" />

            <div className="space-y-0">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative group"
                >
                  <div className="grid md:grid-cols-[80px_1fr] gap-6 md:gap-12 py-12 border-b border-neutral-200 last:border-b-0">
                    {/* Number/Icon Column */}
                    <div className="relative">
                      {/* Circle with icon */}
                      <div className="relative z-10 w-20 h-20 bg-white border-2 border-neutral-200 group-hover:border-amber-500 rounded-full flex items-center justify-center transition-colors duration-300">
                        <step.icon className="w-8 h-8 text-neutral-400 group-hover:text-amber-500 transition-colors duration-300" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <span className="font-mono text-sm text-amber-500">
                          Step {step.number}
                        </span>
                        <span className="px-3 py-1 bg-neutral-100 text-neutral-600 text-xs font-mono rounded-full">
                          {step.time}
                        </span>
                      </div>
                      <h3 className="font-[family-name:var(--font-sora)] text-2xl md:text-3xl font-bold text-neutral-900 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-neutral-600 text-lg leading-relaxed max-w-xl">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA area */}
          <div className="mt-16 p-8 md:p-12 bg-white border border-neutral-200 text-center">
            <p className="font-[family-name:var(--font-sora)] text-xl md:text-2xl font-semibold text-neutral-900 mb-2">
              Ready to start?
            </p>
            <p className="text-neutral-600 mb-6">
              Book a free 30-minute discovery call. No commitment, no pressure.
            </p>
            <div className="inline-flex items-center gap-4 text-amber-600 font-medium">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available this week</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
