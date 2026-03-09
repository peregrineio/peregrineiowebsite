'use client';

import { CheckCircle2, XCircle, Building2, Stethoscope, Briefcase, HardHat, Truck, Factory } from 'lucide-react';
import { Card } from '@/components/ui/card';

const idealClients = [
  'Small to medium businesses (2-50 employees)',
  'Service-based businesses with complex workflows',
  'Growing companies hitting limits of current tools',
  'Teams ready to automate manual processes',
  'Businesses that value owning their systems'
];

const industries = [
  { icon: Building2, name: 'Home Services' },
  { icon: Stethoscope, name: 'Healthcare' },
  { icon: Briefcase, name: 'Professional Services' },
  { icon: HardHat, name: 'Construction' },
  { icon: Truck, name: 'Field Services' },
  { icon: Factory, name: 'Manufacturing' }
];

const notForUs = [
  'Businesses happy with generic SaaS (and we respect that!)',
  'Simple needs that Notion or Airtable can handle',
  'Large enterprises (50+ employees) with dedicated IT',
  'One-time projects without ongoing partnership'
];

export function WhoWeServe() {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Who We Serve
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We work best with certain types of businesses - and we&apos;re honest about it
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {/* Ideal Clients */}
          <div className="animate-in fade-in duration-700 delay-200">
            <Card className="h-full p-8 border-2 border-primary/20 bg-gradient-to-br from-background to-primary/5">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                Ideal Clients
              </h3>

              <ul className="space-y-4">
                {idealClients.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Not For Us */}
          <div className="animate-in fade-in duration-700 delay-300">
            <Card className="h-full p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <XCircle className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                Who We&apos;re NOT For
              </h3>

              <ul className="space-y-4">
                {notForUs.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Industries Section */}
        <div className="animate-in fade-in duration-700 delay-400">
          <h3 className="text-xl font-bold text-center mb-8">
            Industries We Specialize In
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
                >
                  <div className="p-3 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-sm font-medium text-foreground text-center">{industry.name}</span>
                </div>
              );
            })}
          </div>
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

        .delay-200 {
          animation-delay: 200ms;
        }

        .delay-300 {
          animation-delay: 300ms;
        }

        .delay-400 {
          animation-delay: 400ms;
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
