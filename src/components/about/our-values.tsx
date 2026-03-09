'use client';

import { Eye, Key, Shield, Rocket, Users } from 'lucide-react';

const values = [
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Clear pricing, no hidden fees, open communication. What you see is what you get.',
    color: 'primary'
  },
  {
    icon: Key,
    title: 'Ownership',
    description: 'You own 100% of your code. Full source provided. No vendor lock-in, ever.',
    color: 'primary'
  },
  {
    icon: Shield,
    title: 'Quality',
    description: 'Enterprise-grade code standards. Modern technology. Security-first development.',
    color: 'primary'
  },
  {
    icon: Rocket,
    title: 'Speed',
    description: '4-12 week delivery. Weekly demos. Fast feedback loops. No bureaucracy.',
    color: 'primary'
  },
  {
    icon: Users,
    title: 'Accessibility',
    description: 'Affordable pricing for SMBs. Clear communication. No technical jargon walls.',
    color: 'primary'
  }
];

export function OurValues() {
  return (
    <section className="py-20 md:py-32 relative">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          background: 'radial-gradient(circle at 50% 50%, hsl(var(--primary)) 0%, transparent 70%)',
        }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {values.map((value, idx) => {
            const Icon = value.icon;
            return (
              <div
                key={idx}
                className="animate-in fade-in duration-700 text-center group"
                style={{ animationDelay: `${200 + idx * 100}ms` }}
              >
                {/* Icon Container */}
                <div className="mb-4 flex justify-center">
                  <div className="p-4 bg-primary/10 rounded-xl group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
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
