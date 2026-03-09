'use client';

import { CheckCircle2, Code2, Database, Layers } from 'lucide-react';
import { Card } from '@/components/ui/card';

const techChoices = [
  {
    icon: Code2,
    title: 'Why Next.js & React',
    points: [
      'Industry-standard framework used by Netflix, TikTok, Notion',
      'Optimal performance with server-side rendering',
      'Massive ecosystem of pre-built components',
      'Easy to find developers if you ever need to hire'
    ]
  },
  {
    icon: Layers,
    title: 'Why TypeScript',
    points: [
      'Catches errors before they reach production',
      'Self-documenting code that is easier to maintain',
      'Better developer experience for future updates',
      'Industry standard for professional applications'
    ]
  },
  {
    icon: Database,
    title: 'Why Supabase',
    points: [
      'PostgreSQL database - proven, reliable, scalable',
      'Built-in authentication and security',
      'Real-time data synchronization',
      'Open source with no vendor lock-in'
    ]
  }
];

const benefits = [
  'Future-proof technology that will be supported for years',
  'Easy to find developers who know these tools',
  'Excellent documentation and community support',
  'No proprietary systems that trap you',
  'Scales from startup to enterprise'
];

export function TechPhilosophy() {
  return (
    <section className="py-20 md:py-32 relative bg-muted/30">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Technology Philosophy
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We choose proven, maintainable technology - not trendy frameworks that disappear in 2 years
          </p>
        </div>

        {/* Tech Stack Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {techChoices.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={idx}
                className="animate-in fade-in duration-700"
                style={{ animationDelay: `${200 + idx * 100}ms` }}
              >
                <Card className="h-full p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group">
                  {/* Icon and Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground">{tech.title}</h3>
                  </div>

                  {/* Points */}
                  <ul className="space-y-3">
                    {tech.points.map((point, pointIdx) => (
                      <li key={pointIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Why This Matters Section */}
        <div className="animate-in fade-in duration-700 delay-500">
          <Card className="max-w-3xl mx-auto p-8 border-2 border-primary/20 bg-gradient-to-br from-background to-primary/5">
            <h3 className="text-xl md:text-2xl font-bold text-center mb-6">
              Why This Matters to You
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </Card>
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

        .delay-500 {
          animation-delay: 500ms;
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
