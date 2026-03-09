'use client';

import { MessageSquare, Award, HeadphonesIcon, TrendingUp } from 'lucide-react';

const commitments = [
  {
    icon: MessageSquare,
    title: 'Honest Communication',
    description: "We'll tell you if something won't work, suggest alternatives, and keep you informed every step of the way. No surprises, no runaround."
  },
  {
    icon: Award,
    title: 'Quality Work',
    description: 'Every line of code we write meets enterprise standards. We test thoroughly, document clearly, and build to last.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Ongoing Support',
    description: "We don't disappear after launch. Monthly calls, priority support, and continuous platform improvements are part of the deal."
  },
  {
    icon: TrendingUp,
    title: 'Your Success',
    description: "Your business growth is our success metric. We're invested in building something that genuinely helps you operate better."
  }
];

export function OurCommitment() {
  return (
    <section className="py-20 md:py-32 relative bg-muted/30">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Commitment
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            What you can expect when working with us
          </p>
        </div>

        {/* Commitments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {commitments.map((commitment, idx) => {
            const Icon = commitment.icon;
            return (
              <div
                key={idx}
                className="animate-in fade-in duration-700 flex gap-4 p-6 rounded-lg border border-border bg-background hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
                style={{ animationDelay: `${200 + idx * 100}ms` }}
              >
                <div className="p-3 bg-primary/10 rounded-lg h-fit group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{commitment.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{commitment.description}</p>
                </div>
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
