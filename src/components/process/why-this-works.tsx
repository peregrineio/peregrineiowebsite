'use client';

import { motion } from 'framer-motion';
import { Eye, Users, Zap, Shield } from 'lucide-react';

const principles = [
  {
    icon: Eye,
    title: 'Transparent',
    description:
      "You see exactly what's happening every step of the way. Weekly demos, documentation, and honest communication ensure no surprises.",
  },
  {
    icon: Users,
    title: 'Collaborative',
    description:
      "This is a partnership, not a vendor relationship. Your feedback shapes every decision. You're not a spectator—you're an active participant.",
  },
  {
    icon: Zap,
    title: 'Efficient',
    description:
      'Our proven process minimizes waste and rework. Clear requirements, regular check-ins, and agile sprints mean faster delivery and lower costs.',
  },
  {
    icon: Shield,
    title: 'Low-Risk',
    description:
      "You own the code and data. No vendor lock-in. 30-day money-back guarantee. We're confident in our work because we've done this hundreds of times.",
  },
];

function PrincipleSection({
  principle,
  index,
}: {
  principle: (typeof principles)[0];
  index: number;
}) {
  const Icon = principle.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative p-8 md:p-12 lg:p-16 hover:bg-neutral-50/50 transition-colors duration-500"
    >
      {/* Gold Icon */}
      <motion.div
        className="mb-6"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
      >
        <Icon
          className="w-16 h-16 lg:w-20 lg:h-20 text-amber-500 group-hover:text-amber-600 transition-colors duration-300"
          strokeWidth={1.5}
        />
      </motion.div>

      {/* HUGE Principle Name - Main Visual Element */}
      <h3 className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-neutral-900 mb-6 leading-none tracking-tight group-hover:text-amber-600 transition-colors duration-500">
        {principle.title}
      </h3>

      {/* Gold Accent Line */}
      <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mb-6 group-hover:w-24 transition-all duration-500" />

      {/* Description */}
      <p className="text-base sm:text-lg md:text-lg lg:text-xl text-neutral-600 leading-relaxed max-w-xl group-hover:text-neutral-700 transition-colors duration-300">
        {principle.description}
      </p>
    </motion.div>
  );
}

export function WhyThisWorks() {
  return (
    <section className="relative py-20 md:py-24 lg:py-32 bg-white">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-900 to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-neutral-900 to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-900 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4 md:mb-6">
            Why This Process Works
          </h2>
          <p className="text-lg sm:text-xl md:text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
            Our approach is built on principles that matter: transparency, collaboration,
            efficiency, and reducing risk for you.
          </p>
        </motion.div>

        {/* 2x2 Grid Layout */}
        <div className="relative max-w-7xl mx-auto">
          {/* Vertical Gold Divider Line - Desktop Only */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-500/30 to-transparent" />

          {/* Horizontal Gold Divider Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

          {/* Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {principles.map((principle, index) => (
              <PrincipleSection key={index} principle={principle} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
