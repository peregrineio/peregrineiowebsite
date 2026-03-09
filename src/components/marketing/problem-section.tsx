'use client';

import { useEffect, useRef, useState } from 'react';

const problems = [
  {
    number: '01',
    title: 'Set It and Forget It',
    description: 'Agencies launch your ads, then disappear. No optimization, no reporting, no results.',
  },
  {
    number: '02',
    title: 'Generic Content',
    description: 'Stock photos and templated copy that looks like every other business in your industry.',
  },
  {
    number: '03',
    title: 'No Strategy',
    description: 'Random posts with no plan. No understanding of your customers or what makes them buy.',
  },
  {
    number: '04',
    title: 'Vanity Metrics',
    description: 'Focused on likes and followers instead of leads, calls, and actual revenue.',
  },
];

export function ProblemSection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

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
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-red-500" />
              <span className="font-mono text-sm text-red-500 tracking-wider uppercase">
                The Problem
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-sora)] text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 leading-[1.1] max-w-3xl">
              Why most local business
              <br />
              <span className="text-neutral-400">marketing fails.</span>
            </h2>
          </div>

          {/* Problem List - Editorial Style */}
          <div className="space-y-0">
            {problems.map((problem, index) => (
              <div
                key={problem.number}
                ref={(el) => { itemRefs.current[index] = el; }}
                data-index={index}
                className={`group relative border-t border-neutral-200 py-10 md:py-12 transition-all duration-700 ease-out ${
                  visibleItems.has(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="grid grid-cols-12 gap-4 md:gap-8 items-start">
                  {/* Number */}
                  <div className="col-span-2 md:col-span-1">
                    <span className="font-mono text-sm text-red-500/60">
                      {problem.number}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="col-span-10 md:col-span-4">
                    <h3 className="font-[family-name:var(--font-sora)] text-xl md:text-2xl font-semibold text-neutral-900 group-hover:text-red-600 transition-colors duration-300">
                      {problem.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="col-span-12 md:col-span-7 md:col-start-6">
                    <p className="text-neutral-600 text-lg leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>

                {/* Hover line accent */}
                <div className="absolute left-0 top-0 w-0 h-full border-l-2 border-red-500 group-hover:h-full transition-all duration-500 opacity-0 group-hover:opacity-100" />
              </div>
            ))}
            {/* Bottom border */}
            <div className="border-t border-neutral-200" />
          </div>

          {/* Transition Statement */}
          <div className="mt-20 md:mt-24 text-center">
            <p className="font-[family-name:var(--font-sora)] text-2xl md:text-3xl font-semibold text-neutral-900">
              Sound familiar?
            </p>
            <p className="mt-4 text-lg text-neutral-600">
              We built something{' '}
              <span className="text-amber-600 font-medium">different.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
