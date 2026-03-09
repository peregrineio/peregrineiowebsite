'use client';

import { motion } from 'framer-motion';
import { Search, Code2, Rocket, TrendingUp, Clock } from 'lucide-react';

const phases = [
  {
    number: 1,
    title: 'Discovery',
    weeks: 'Week 1-2',
    icon: Search,
    description:
      'We start by understanding your business, goals, and technical requirements. This foundation ensures everything we build aligns with your vision.',
  },
  {
    number: 2,
    title: 'Development',
    weeks: 'Week 3-10',
    icon: Code2,
    description:
      'Your Trio Platform comes to life with weekly updates and collaborative feedback sessions. Watch your vision transform into reality.',
  },
  {
    number: 3,
    title: 'Launch',
    weeks: 'Week 11',
    icon: Rocket,
    description:
      'Thorough testing, team training, and smooth deployment. We ensure your team is confident and ready to leverage the full power of your platform.',
  },
  {
    number: 4,
    title: 'Evolution',
    weeks: 'Week 12+',
    icon: TrendingUp,
    description:
      'Continuous improvements, dedicated support, and feature enhancements as your business grows. Your platform evolves with you.',
  },
];

function PhaseCard({ phase, index }: { phase: (typeof phases)[0]; index: number }) {
  const Icon = phase.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative"
    >
      {/* Card Container */}
      <div className="relative h-full bg-neutral-900 rounded-2xl border-2 border-neutral-800 overflow-hidden transition-all duration-300 group-hover:border-amber-500 group-hover:shadow-2xl group-hover:shadow-amber-500/20">
        {/* Gold Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-600/0 group-hover:from-amber-500/5 group-hover:to-amber-600/5 transition-all duration-300" />

        {/* Content */}
        <div className="relative p-6 h-full flex flex-col">
          {/* Phase Number Badge */}
          <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center font-bold text-white text-lg shadow-lg">
            {phase.number}
          </div>

          {/* Icon */}
          <div className="mb-6">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
            {phase.title}
          </h3>

          {/* Week Range */}
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-amber-500" />
            <span className="text-sm font-semibold text-amber-500">{phase.weeks}</span>
          </div>

          {/* Description */}
          <p className="text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors duration-300 flex-grow">
            {phase.description}
          </p>

          {/* Bottom Accent Line */}
          <div className="mt-6 pt-4 border-t border-neutral-800 group-hover:border-amber-500/30 transition-colors duration-300">
            <div className="h-1 w-0 bg-gradient-to-r from-amber-500 to-amber-600 group-hover:w-full transition-all duration-500 rounded-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AnimatedJourney() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-neutral-50 to-white">
      {/* Subtle Background Pattern - Falcon-inspired geometric lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-900 to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-neutral-900 to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-900 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 mb-6">
            <span className="text-sm font-medium text-amber-900">OUR PROCESS</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-neutral-900">
            Our Proven 4-Phase Process
          </h2>

          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            A streamlined approach to building your Trio Platform in{' '}
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-600 font-semibold">
              <Clock className="w-4 h-4" />
              8-12 weeks
            </span>
          </p>

          <p className="text-lg text-neutral-500 mt-2">
            Transparent, collaborative, and results-driven.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-7xl mx-auto">
          {/* Desktop: Horizontal Timeline */}
          <div className="hidden lg:block">
            {/* Connecting Line */}
            <div className="relative mb-8">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-neutral-200 via-amber-500 to-neutral-200 -translate-y-1/2" />

              {/* Phase Dots on Line */}
              <div className="relative flex justify-between px-12">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="w-4 h-4 rounded-full bg-amber-500 ring-4 ring-white shadow-lg"
                  />
                ))}
              </div>
            </div>

            {/* Phase Cards Grid */}
            <div className="grid grid-cols-4 gap-6">
              {phases.map((phase, index) => (
                <PhaseCard key={index} phase={phase} index={index} />
              ))}
            </div>
          </div>

          {/* Mobile: Vertical Timeline */}
          <div className="lg:hidden space-y-8">
            {phases.map((phase, index) => (
              <div key={index} className="relative">
                {/* Connecting Line for Mobile */}
                {index < 3 && (
                  <div className="absolute left-6 top-full w-0.5 h-8 bg-gradient-to-b from-amber-500 to-neutral-200" />
                )}
                <PhaseCard phase={phase} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
