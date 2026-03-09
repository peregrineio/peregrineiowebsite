'use client';

import { motion } from 'framer-motion';
import { Calendar, TrendingUp, DollarSign } from 'lucide-react';

export function CaseStudyHero() {
  return (
    <section className="relative py-20 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Case Study Card */}
          <div className="relative bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-3xl overflow-hidden p-8 md:p-12 lg:p-16">
            {/* Gold accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left: Project Info */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6">
                  <span className="text-sm font-medium text-amber-400">Featured Project</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Dirt Free Carpet
                </h2>
                <p className="text-lg md:text-xl text-neutral-300 mb-6 md:mb-8">
                  Houston-based carpet cleaning business
                </p>

                <p className="text-base md:text-lg text-neutral-400 leading-relaxed mb-8 md:mb-10">
                  A complete Trio Platform Package transforming a local carpet cleaning business into a modern,
                  efficient operation with automated booking, customer management, and digital marketing.
                </p>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-5 h-5 text-amber-500" />
                      <span className="text-xs md:text-sm text-neutral-500 uppercase tracking-wide">
                        Timeline
                      </span>
                    </div>
                    <p className="text-xl md:text-2xl font-bold text-white">3 months</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-amber-500" />
                      <span className="text-xs md:text-sm text-neutral-500 uppercase tracking-wide">
                        Growth
                      </span>
                    </div>
                    <p className="text-xl md:text-2xl font-bold text-white">40%+</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-amber-500" />
                      <span className="text-xs md:text-sm text-neutral-500 uppercase tracking-wide">ROI</span>
                    </div>
                    <p className="text-xl md:text-2xl font-bold text-white">5x</p>
                  </div>
                </div>
              </div>

              {/* Right: Screenshot placeholder */}
              <div className="relative h-[300px] md:h-[350px] lg:h-[400px] bg-neutral-800 rounded-2xl border-2 border-neutral-700 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-neutral-600 text-lg text-center px-4">
                    [Platform Screenshot]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
