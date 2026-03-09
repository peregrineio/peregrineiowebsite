'use client';

import { Card } from '@/components/ui/card';

export function CaseStudyHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Radial Gradient Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.05) 0%, transparent 70%)',
        }}
      />

      {/* Content Container */}
      <div className="container relative z-10 py-16 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-8 animate-in fade-in duration-1000">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                Case Study
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mt-4">
                How We Transformed a Houston Service Business
              </h1>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Dirt Free Carpet was struggling with outdated operations, manual processes, and
              unhappy customers. In just 8 months, we built a complete platform that transformed
              their business—automating workflows, accelerating cash flow, and delighting customers.
            </p>

            {/* Key Stats Preview */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-3xl font-bold text-primary">$991K</p>
                <p className="text-sm text-muted-foreground">Annual value</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">3-5x</p>
                <p className="text-sm text-muted-foreground">Faster payments</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">70%</p>
                <p className="text-sm text-muted-foreground">Fewer phone calls</p>
              </div>
            </div>
          </div>

          {/* Right: Project Details Card */}
          <div className="animate-in fade-in duration-1000 delay-200">
            <Card className="p-8 border-primary/20 bg-primary/5 sticky top-32">
              <h3 className="text-lg font-bold text-foreground mb-6">Project Overview</h3>

              <div className="space-y-6">
                {/* Client */}
                <div>
                  <p className="text-sm font-semibold text-primary uppercase mb-2">Client</p>
                  <p className="text-foreground">Dirt Free Carpet</p>
                  <p className="text-sm text-muted-foreground">Houston-based carpet cleaning service</p>
                </div>

                {/* Industry */}
                <div>
                  <p className="text-sm font-semibold text-primary uppercase mb-2">Industry</p>
                  <p className="text-foreground">Service-Based (Home Services)</p>
                </div>

                {/* Package */}
                <div>
                  <p className="text-sm font-semibold text-primary uppercase mb-2">Package</p>
                  <p className="text-foreground">Professional (Complete Trio)</p>
                </div>

                {/* Timeline */}
                <div>
                  <p className="text-sm font-semibold text-primary uppercase mb-2">Timeline</p>
                  <p className="text-foreground">8 months (Discovery + Development + Launch)</p>
                </div>

                {/* Solutions */}
                <div>
                  <p className="text-sm font-semibold text-primary uppercase mb-2">Solutions</p>
                  <ul className="space-y-1 text-sm text-foreground">
                    <li>✓ Operations CRM</li>
                    <li>✓ Customer Portal</li>
                    <li>✓ Marketing Website</li>
                  </ul>
                </div>

                {/* Results */}
                <div className="pt-6 border-t border-primary/20">
                  <p className="text-sm font-semibold text-primary uppercase mb-2">Key Results</p>
                  <ul className="space-y-1 text-sm text-foreground">
                    <li>✓ $991,000/year business value</li>
                    <li>✓ 60-70% reduction in phone calls</li>
                    <li>✓ 3-5x faster payment collection</li>
                    <li>✓ 20-30% increase in retention</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Add CSS for animations */}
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
          animation: fadeIn 1s ease-out forwards;
          opacity: 0;
        }

        .delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </section>
  );
}
