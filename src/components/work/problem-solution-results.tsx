'use client';

import { motion } from 'framer-motion';

export function ProblemSolutionResults() {
  return (
    <>
      {/* PROBLEM SECTION */}
      <section className="relative min-h-screen flex items-center">
        <div className="w-full">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch min-h-screen">
            {/* Dark Side */}
            <div className="relative bg-neutral-900 p-8 md:p-12 lg:p-20 flex flex-col justify-center order-2 lg:order-1 min-h-64 lg:h-screen">
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-amber-500 via-amber-600 to-amber-500" />

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <span className="text-amber-500 font-bold text-base md:text-lg mb-4 block">01</span>
                <h3 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                  The Problem
                </h3>
                <div className="h-px w-12 bg-amber-500 mb-8" />
              </motion.div>
            </div>

            {/* Light Side */}
            <div className="relative bg-white p-8 md:p-12 lg:p-20 flex flex-col justify-center order-1 lg:order-2 min-h-64 lg:h-screen border-t-4 lg:border-t-0 lg:border-l-4 border-neutral-100">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <ul className="space-y-4 md:space-y-6 text-base md:text-lg text-neutral-700">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 md:mt-3 flex-shrink-0" />
                    <span>Manual booking process losing customers to competitors with online booking</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 md:mt-3 flex-shrink-0" />
                    <span>No centralized customer management - spreadsheets and paper notes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 md:mt-3 flex-shrink-0" />
                    <span>Outdated website not generating quality leads</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 md:mt-3 flex-shrink-0" />
                    <span>No visibility into business metrics or customer history</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 md:mt-3 flex-shrink-0" />
                    <span>Spending too much time on admin instead of growing the business</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section className="relative min-h-screen flex items-center">
        <div className="w-full">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch min-h-screen">
            {/* Light Side */}
            <div className="relative bg-white p-8 md:p-12 lg:p-20 flex flex-col justify-center order-1 min-h-64 lg:h-screen border-t-4 lg:border-t-0 lg:border-r-4 border-neutral-100">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h4 className="text-base md:text-lg font-bold text-amber-600 mb-4 md:mb-6 uppercase tracking-wide">
                  Trio Platform Package
                </h4>
                <ul className="space-y-6 md:space-y-8 text-base md:text-lg text-neutral-700">
                  <li>
                    <p className="font-bold text-neutral-900 mb-2">Custom CRM System</p>
                    <p className="text-neutral-600 text-sm md:text-base">
                      Lead tracking, job scheduling, customer history, automated workflows, and business analytics all in one place.
                    </p>
                  </li>
                  <li>
                    <p className="font-bold text-neutral-900 mb-2">Customer Portal</p>
                    <p className="text-neutral-600 text-sm md:text-base">
                      Online booking, payment processing, job history, and direct communication - available 24/7.
                    </p>
                  </li>
                  <li>
                    <p className="font-bold text-neutral-900 mb-2">Modern Website</p>
                    <p className="text-neutral-600 text-sm md:text-base">
                      SEO-optimized, mobile-responsive, with integrated lead capture and service showcase.
                    </p>
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Dark Side */}
            <div className="relative bg-neutral-900 p-8 md:p-12 lg:p-20 flex flex-col justify-center order-2 min-h-64 lg:h-screen">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-500 via-amber-600 to-amber-500" />

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <span className="text-amber-500 font-bold text-base md:text-lg mb-4 block">02</span>
                <h3 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                  The Solution
                </h3>
                <div className="h-px w-12 bg-amber-500 mb-8" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS SECTION */}
      <section className="relative min-h-screen flex items-center">
        <div className="w-full">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch min-h-screen">
            {/* Dark Side */}
            <div className="relative bg-neutral-900 p-8 md:p-12 lg:p-20 flex flex-col justify-center order-2 lg:order-1 min-h-64 lg:h-screen">
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-amber-500 via-amber-600 to-amber-500" />

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <span className="text-amber-500 font-bold text-base md:text-lg mb-4 block">03</span>
                <h3 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                  The Results
                </h3>
                <div className="h-px w-12 bg-amber-500 mb-8" />
              </motion.div>
            </div>

            {/* Light Side - Results Stats */}
            <div className="relative bg-white p-8 md:p-12 lg:p-20 flex flex-col justify-center order-1 lg:order-2 min-h-64 lg:h-screen border-t-4 lg:border-t-0 lg:border-l-4 border-neutral-100">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-6 md:space-y-8"
              >
                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-500 to-amber-600 mb-2 md:mb-3">
                    40%+
                  </div>
                  <p className="text-base md:text-lg text-neutral-700">
                    Increase in bookings within first 3 months
                  </p>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-500 to-amber-600 mb-2 md:mb-3">
                    60%
                  </div>
                  <p className="text-base md:text-lg text-neutral-700">Reduction in administrative time</p>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-500 to-amber-600 mb-2 md:mb-3">
                    5x ROI
                  </div>
                  <p className="text-base md:text-lg text-neutral-700">
                    Return on investment in first year
                  </p>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-500 to-amber-600 mb-2 md:mb-3">
                    100%
                  </div>
                  <p className="text-base md:text-lg text-neutral-700">
                    Code ownership with no vendor lock-in
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
