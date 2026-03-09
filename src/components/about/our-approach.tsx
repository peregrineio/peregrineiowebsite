'use client';

import { Code, Cpu, CreditCard, Handshake } from 'lucide-react';
import { Card } from '@/components/ui/card';

const approaches = [
  {
    icon: Code,
    title: "We're Developers, Not an Agency",
    description: 'No sales team overhead. No account managers. No bloated processes. Just skilled developers who build what you need.',
    points: [
      'Direct communication with builders',
      'Lower costs, faster delivery',
      'Technical expertise in every conversation'
    ]
  },
  {
    icon: Cpu,
    title: 'Modern Development Methods',
    description: 'We use the latest frameworks and AI-assisted development to build faster without sacrificing quality.',
    points: [
      'Next.js, React, TypeScript stack',
      'Reusable component libraries',
      'AI-assisted development for speed'
    ]
  },
  {
    icon: CreditCard,
    title: 'Subscription Model',
    description: 'No massive upfront investment. Accessible setup fees and affordable monthly payments that include everything.',
    points: [
      'Setup from $2,000 (not $50K+)',
      'Monthly from $500 (includes hosting)',
      'Ongoing support included'
    ]
  },
  {
    icon: Handshake,
    title: 'True Partnership',
    description: "We don't build and disappear. We're invested in your success and grow alongside your business.",
    points: [
      'Monthly strategy calls',
      'Priority support when you need it',
      'Platform evolves with your needs'
    ]
  }
];

export function OurApproach() {
  return (
    <section className="py-20 md:py-32 relative bg-muted/30">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Approach
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How we deliver enterprise-quality software at SMB-friendly prices
          </p>
        </div>

        {/* Approach Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {approaches.map((approach, idx) => {
            const Icon = approach.icon;
            return (
              <div
                key={idx}
                className="animate-in fade-in duration-700"
                style={{ animationDelay: `${200 + idx * 100}ms` }}
              >
                <Card className="h-full p-8 border border-border hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  {/* Icon and Title */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground pt-2">{approach.title}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {approach.description}
                  </p>

                  {/* Points */}
                  <ul className="space-y-3">
                    {approach.points.map((point, pointIdx) => (
                      <li key={pointIdx} className="flex items-start gap-3 text-sm">
                        <span className="text-primary font-bold mt-0.5">-</span>
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            );
          })}
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-in {
          animation: fadeIn 0.7s ease-out forwards;
          opacity: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
