'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function WorkCTA() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40 bg-gradient-to-b from-neutral-900 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-100 to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-neutral-100 to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-100 to-transparent" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
            Ready for Your Own Platform?
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-8 md:mb-12">
            Join Dirt Free Carpet and other businesses transforming their operations with a custom
            Trio Platform Package.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-2xl hover:shadow-amber-500/20 text-base md:text-xl"
          >
            View Pricing & Packages
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
