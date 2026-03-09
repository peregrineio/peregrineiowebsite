'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need a website to run ads?',
    answer: "Not necessarily. We can run lead gen ads that capture contact info directly on Facebook. However, a website significantly improves results and allows for retargeting. We can discuss building a website as part of our Trio Platform Package.",
  },
  {
    question: 'How much should I spend on ads?',
    answer: "We recommend a minimum of $300-500/month to start. This gives us enough data to optimize effectively. As we prove ROI, most clients scale to $1,000-3,000/month.",
  },
  {
    question: 'How quickly will I see results?',
    answer: "Most clients see their first leads within 1-2 weeks of launch. It typically takes 4-6 weeks to fully optimize campaigns and establish consistent lead flow.",
  },
  {
    question: 'What industries do you work with?',
    answer: "We specialize in local service businesses: HVAC, lawn care, carpet cleaning, plumbing, electrical, remodeling, and similar home services. Our frameworks are built specifically for these industries.",
  },
  {
    question: 'Do you require long-term contracts?',
    answer: "No. All our marketing services are month-to-month. We believe in earning your business every month, not locking you into contracts.",
  },
  {
    question: 'What if I already have someone running my ads?',
    answer: "We can do a free audit of your current campaigns and show you where there's room for improvement. No obligation—just helpful insights.",
  },
  {
    question: 'Can I combine marketing with your software platform?',
    answer: "Absolutely! Many clients start with marketing and add our Operations CRM, Customer Portal, and Website later. The platforms integrate seamlessly, and you get a discount when bundling.",
  },
];

export function MarketingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-500" />
              <span className="font-mono text-sm text-amber-600 tracking-wider uppercase">
                FAQ
              </span>
              <div className="h-px w-12 bg-amber-500" />
            </div>
            <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl font-bold text-neutral-900 leading-[1.1]">
              Questions?
              <br />
              <span className="text-neutral-400">Answers.</span>
            </h2>
          </div>

          {/* FAQ List */}
          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-neutral-200 last:border-b-0"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex items-start justify-between gap-4 text-left group"
                >
                  <span className="font-[family-name:var(--font-sora)] text-lg font-medium text-neutral-900 group-hover:text-amber-600 transition-colors duration-200">
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 w-8 h-8 bg-neutral-100 group-hover:bg-amber-500/10 flex items-center justify-center transition-colors duration-200">
                    {openIndex === index ? (
                      <Minus className="w-4 h-4 text-amber-600" />
                    ) : (
                      <Plus className="w-4 h-4 text-neutral-400 group-hover:text-amber-600" />
                    )}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}
                >
                  <p className="text-neutral-600 leading-relaxed pr-12">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions */}
          <div className="mt-16 text-center">
            <p className="text-neutral-600 mb-4">
              Still have questions?
            </p>
            <a
              href="mailto:marketing@peregrineio.com"
              className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium transition-colors"
            >
              Email us at marketing@peregrineio.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
