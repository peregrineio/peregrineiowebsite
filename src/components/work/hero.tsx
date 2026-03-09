'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AITheatreCard } from './ai-theatre';

export function WorkHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Beautiful Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100/30 to-white" />

      {/* Subtle Animated Background Particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-amber-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center">

          {/* AI Theatre Card - The Star */}
          <AITheatreCard />

          {/* Optional: CTA below theatre */}
          <motion.div
            className="text-center mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-base font-semibold rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Build Your AI-Powered Platform
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-xs text-neutral-500 mt-1.5">
              See the full case study below
            </p>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="mt-3"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex flex-col items-center gap-1 text-neutral-400">
              <span className="text-xs font-medium">Scroll to explore</span>
              <div className="w-5 h-8 border-2 border-neutral-300 rounded-full flex justify-center pt-1.5">
                <motion.div
                  className="w-0.5 h-2 bg-amber-500 rounded-full"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
