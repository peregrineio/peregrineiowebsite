'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Search, Code2, Rocket, TrendingUp } from 'lucide-react';

const phases = [
  {
    number: '01',
    title: 'Discovery',
    weeks: 'Week 1-2',
    icon: Search,
    description:
      'We start by understanding your business, goals, and technical requirements. This foundation ensures everything we build aligns with your vision and delivers real value.',
    deliverables: [
      'Complete business requirements analysis',
      'Technical architecture blueprint',
      'Custom feature roadmap',
      'Project timeline and milestones',
    ],
  },
  {
    number: '02',
    title: 'Development',
    weeks: 'Week 3-10',
    icon: Code2,
    description:
      'Your Trio Platform comes to life with weekly updates and collaborative feedback sessions. Watch your vision transform into reality with transparent progress tracking.',
    deliverables: [
      'Weekly development sprints',
      'Live progress demonstrations',
      'Collaborative feedback integration',
      'Quality assurance at every step',
    ],
  },
  {
    number: '03',
    title: 'Launch',
    weeks: 'Week 11',
    icon: Rocket,
    description:
      'Thorough testing, team training, and smooth deployment. We ensure your team is confident and ready to leverage the full power of your new platform.',
    deliverables: [
      'Comprehensive system testing',
      'Team training sessions',
      'Smooth data migration',
      'Go-live support and monitoring',
    ],
  },
  {
    number: '04',
    title: 'Evolution',
    weeks: 'Week 12+',
    icon: TrendingUp,
    description:
      'Continuous improvements, dedicated support, and feature enhancements as your business grows. Your platform evolves with you, adapting to new opportunities.',
    deliverables: [
      'Ongoing technical support',
      'Regular feature enhancements',
      'Performance optimization',
      'Strategic growth planning',
    ],
  },
];

function PhaseSection({ phase, index }: { phase: (typeof phases)[0]; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Fade out and scale down as you scroll
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.95, 0.9]);

  const Icon = phase.icon;
  const isEven = index % 2 === 1;

  return (
    <motion.section
      ref={ref}
      style={{ opacity, scale, zIndex: 10 + index }}
      className="lg:sticky lg:top-0 lg:h-screen flex items-center min-h-screen lg:min-h-0 overflow-hidden"
    >
      <div className="w-full">
        <div
          className={`grid lg:grid-cols-2 gap-0 items-stretch min-h-screen lg:min-h-0 ${
            isEven ? 'lg:[direction:rtl]' : ''
          }`}
        >
          {/* DARK SIDE - Number & Title */}
          <div className="relative bg-neutral-900 p-8 md:p-12 lg:p-20 flex flex-col justify-center order-2 lg:order-1 lg:[direction:ltr] min-h-64 lg:h-screen">
            {/* Diagonal Accent Line */}
            <div
              className={`absolute top-0 ${
                isEven ? 'lg:left-0' : 'lg:right-0'
              } w-1 h-full bg-gradient-to-b from-amber-500 via-amber-600 to-amber-500`}
            />

            {/* Massive Number */}
            <motion.div
              className="mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <span className="text-[100px] sm:text-[140px] md:text-[160px] lg:text-[200px] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-amber-600 opacity-90">
                {phase.number}
              </span>
            </motion.div>

            {/* Icon - Minimal Clean Style */}
            <motion.div
              className="mb-8"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Icon className="w-16 h-16 text-white" strokeWidth={1.5} />
            </motion.div>

            {/* Title */}
            <motion.h3
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {phase.title}
            </motion.h3>

            {/* Week Range */}
            <motion.div
              className="flex items-center gap-3"
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-base md:text-lg font-bold text-amber-400 tracking-wide">
                {phase.weeks}
              </span>
            </motion.div>
          </div>

          {/* LIGHT SIDE - Description & Deliverables */}
          <div
            className={`relative bg-white p-8 md:p-12 lg:p-20 flex flex-col justify-center order-1 lg:order-2 lg:[direction:ltr] min-h-64 lg:h-screen border-t-4 lg:border-t-0 ${
              isEven ? 'lg:border-l-4' : 'lg:border-r-4'
            } border-neutral-100`}
          >
            {/* Description */}
            <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-700 leading-relaxed mb-6 md:mb-8 lg:mb-10"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {phase.description}
            </motion.p>

            {/* Deliverables */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xs sm:text-sm font-bold text-neutral-500 uppercase tracking-wider mb-4">
                Key Deliverables
              </h4>
              <ul className="space-y-2 md:space-y-3 lg:space-y-4">
                {phase.deliverables.map((deliverable, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3 text-neutral-600"
                    initial={{ x: -10, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-1">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                    </div>
                    <span className="text-sm md:text-base leading-relaxed">{deliverable}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function SplitScreenJourney() {
  return (
    <div className="relative bg-white">
      {phases.map((phase, index) => (
        <PhaseSection key={index} phase={phase} index={index} />
      ))}
      {/* Spacer so last card can be scrolled past */}
      <div className="h-screen lg:h-screen" />
    </div>
  );
}
