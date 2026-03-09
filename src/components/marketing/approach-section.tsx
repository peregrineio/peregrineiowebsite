'use client';

import { Cpu, Users, RefreshCw, Shield } from 'lucide-react';

const approaches = [
  {
    icon: Cpu,
    title: 'AI Does the Heavy Lifting',
    description: 'Our AI analyzes performance data 24/7, optimizing bids, budgets, and targeting in real-time.',
  },
  {
    icon: Users,
    title: 'Humans Make Decisions',
    description: 'Every strategy and creative concept is crafted by experienced marketers. AI enhances—never replaces—judgment.',
  },
  {
    icon: RefreshCw,
    title: 'Weekly Optimization',
    description: 'Sunday: Analytics review. Monday: Strategy adjustments. Every week: Better results than the last.',
  },
  {
    icon: Shield,
    title: 'Proven Frameworks',
    description: 'Built from thousands of dollars in ad spend across HVAC, lawn care, remodeling, and home services.',
  },
];

export function ApproachSection() {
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
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-20 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="font-mono text-sm text-amber-600 tracking-wider uppercase">
                Our Approach
              </span>
              <div className="h-px w-12 bg-amber-500" />
            </div>
            <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 leading-[1.1] mb-6">
              AI-Powered.
              <br />
              <span className="text-amber-600">Human-Guided.</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              The perfect balance of artificial intelligence and marketing expertise
              to deliver results at scale.
            </p>
          </div>

          {/* Approach Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {approaches.map((item, index) => (
              <div
                key={item.title}
                className="group relative p-8 bg-white border border-neutral-200 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5"
              >
                {/* Number badge */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-neutral-900 text-white font-mono text-sm flex items-center justify-center">
                  0{index + 1}
                </div>

                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-14 h-14 bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300">
                    <item.icon className="w-7 h-7 text-amber-600" />
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-neutral-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Cycle Visual */}
          <div className="relative">
            <div className="text-center mb-12">
              <h3 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-neutral-900 mb-2">
                Our Weekly Cycle
              </h3>
              <p className="text-neutral-600">
                Continuous improvement, every single week.
              </p>
            </div>

            {/* Timeline */}
            <div className="relative max-w-4xl mx-auto">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 -translate-y-1/2" />
              <div className="hidden md:block absolute top-1/2 left-0 w-1/3 h-0.5 bg-gradient-to-r from-amber-500 to-amber-500/50 -translate-y-1/2" />

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
                {[
                  { day: 'Sunday', action: 'Analyze', desc: 'Review all performance data' },
                  { day: 'Monday', action: 'Plan', desc: 'Adjust strategy and budgets' },
                  { day: 'Tue-Sat', action: 'Execute', desc: 'AI optimizes 24/7' },
                  { day: 'Repeat', action: 'Improve', desc: 'Compound gains weekly' },
                ].map((step, index) => (
                  <div key={step.day} className="relative text-center">
                    {/* Circle */}
                    <div className={`relative z-10 w-20 h-20 mx-auto mb-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      index === 0
                        ? 'bg-amber-500 border-amber-500 text-white'
                        : 'bg-white border-neutral-300 text-neutral-900 hover:border-amber-500'
                    }`}>
                      <div className="text-center">
                        <div className="font-mono text-xs opacity-70">{step.day}</div>
                        <div className="font-semibold text-sm">{step.action}</div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-neutral-600">{step.desc}</p>

                    {/* Mobile Arrow */}
                    {index < 3 && (
                      <div className="md:hidden my-4 text-neutral-300 text-2xl">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
