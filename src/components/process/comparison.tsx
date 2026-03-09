'use client';

import { motion } from 'framer-motion';
import { Check, X, Quote } from 'lucide-react';

interface ComparisonItem {
  aspect: string;
  typical: string;
  peregrine: string;
}

const comparisons: ComparisonItem[] = [
  {
    aspect: 'Timeline',
    typical: '6-12+ months',
    peregrine: '8-12 weeks',
  },
  {
    aspect: 'Communication',
    typical: 'Monthly updates only',
    peregrine: 'Weekly demos & daily Slack',
  },
  {
    aspect: 'Code Ownership',
    typical: 'Vendor owns it',
    peregrine: 'You own 100%',
  },
  {
    aspect: 'Flexibility',
    typical: 'Change orders = delays',
    peregrine: 'Agile & adaptive',
  },
  {
    aspect: 'Support After Launch',
    typical: 'Expensive add-on',
    peregrine: 'Included in package',
  },
  {
    aspect: 'Price',
    typical: '$50K-$500K+',
    peregrine: '$5K-$15K setup + monthly',
  },
];

export function ProcessComparison() {
  return (
    <section className="relative py-20 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4 md:mb-6">
            How We Compare
          </h2>
          <p className="text-lg sm:text-xl md:text-xl lg:text-2xl text-neutral-600 max-w-3xl mx-auto">
            Most agencies keep you in the dark. We keep you in the loop at every stage.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          className="max-w-6xl mx-auto mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Table Container with rounded corners and shadow */}
          <div className="overflow-hidden rounded-3xl border-2 border-neutral-200 shadow-xl">
            {/* Header Row */}
            <div className="grid grid-cols-3 bg-neutral-100">
              <div className="p-6 lg:p-8 border-r border-neutral-200">
                <h3 className="text-base md:text-lg font-bold text-neutral-700">Aspect</h3>
              </div>
              <div className="p-6 lg:p-8 border-r border-neutral-200 bg-neutral-50">
                <h3 className="text-base md:text-lg font-bold text-neutral-600">
                  Typical Agencies
                </h3>
              </div>
              <div className="p-6 lg:p-8 bg-gradient-to-br from-amber-50 to-amber-100/50 relative">
                <h3 className="text-base md:text-lg font-bold text-neutral-900">Peregrine IO</h3>
                {/* Gold accent line under header */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
              </div>
            </div>

            {/* Comparison Rows */}
            {comparisons.map((item, index) => (
              <motion.div
                key={index}
                className={`grid grid-cols-3 ${
                  index !== comparisons.length - 1 ? 'border-b border-neutral-200' : ''
                }`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
                viewport={{ once: true }}
              >
                {/* Aspect Column */}
                <div className="p-6 lg:p-8 border-r border-neutral-200 bg-white">
                  <p className="font-semibold text-neutral-900 text-sm md:text-base">
                    {item.aspect}
                  </p>
                </div>

                {/* Typical Agencies Column - Muted/Gray */}
                <div className="p-6 lg:p-8 border-r border-neutral-200 bg-neutral-50/50">
                  <div className="flex items-start gap-3">
                    <X
                      className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5"
                      strokeWidth={3}
                    />
                    <p className="text-neutral-600 text-sm md:text-base">{item.typical}</p>
                  </div>
                </div>

                {/* Peregrine IO Column - Gold Highlighted */}
                <div className="p-6 lg:p-8 bg-gradient-to-br from-amber-50/80 to-amber-100/30">
                  <div className="flex items-start gap-3">
                    <Check
                      className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5"
                      strokeWidth={3.5}
                    />
                    <p className="text-neutral-900 font-medium text-sm md:text-base">
                      {item.peregrine}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA Note */}
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p className="text-base md:text-lg text-neutral-600">
              Ready to experience the difference?{' '}
              <a
                href="#contact"
                className="text-amber-600 font-semibold hover:text-amber-700 underline decoration-2 underline-offset-4 transition-colors"
              >
                Start your project
              </a>
            </p>
          </motion.div>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          className="p-8 md:p-12 lg:p-16 rounded-3xl border-2 border-amber-500/20 bg-gradient-to-r from-amber-50/50 to-amber-100/30"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex gap-4 mb-6">
            <Quote className="h-8 w-8 text-amber-600 flex-shrink-0" />
            <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">
              What Our Clients Say
            </h3>
          </div>

          <blockquote className="mb-8">
            <p className="text-base md:text-lg text-neutral-700 italic leading-relaxed mb-4">
              "We were expecting the typical 6-month nightmare with an enterprise vendor.
              Peregrine delivered our entire platform in under 3 months. But more than that,
              they made us feel like partners, not just customers. Weekly demos, constant
              communication, and honest feedback. We now own our code and can make changes
              ourselves. Incredible value for money."
            </p>
            <footer className="text-sm md:text-base">
              <strong className="text-neutral-900">Jordan Martinez</strong>
              <span className="text-neutral-600">, CEO at Dirt Free Carpet</span>
            </footer>
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pt-8 md:pt-12 border-t-2 border-amber-500/20">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-amber-600 mb-2">3 months</p>
              <p className="text-sm md:text-base text-neutral-600">To full launch</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-amber-600 mb-2">1/4</p>
              <p className="text-sm md:text-base text-neutral-600">Cost of typical agency</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-amber-600 mb-2">100%</p>
              <p className="text-sm md:text-base text-neutral-600">Code ownership</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
