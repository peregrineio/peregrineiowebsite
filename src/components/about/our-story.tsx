'use client';

import { TrendingDown, DollarSign, CheckCircle2, Clock, Key } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function OurStory() {
  return (
    <section className="py-20 md:py-32 relative bg-gradient-to-b from-background to-background/95">
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none opacity-3">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.03) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Story
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We saw a gap in the market and decided to fill it
          </p>
        </div>

        {/* The Problem Section */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">
            The Problem We Saw
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Generic SaaS Problems */}
            <div className="animate-in fade-in duration-700 delay-200">
              <Card className="h-full border-l-4 border-l-red-500 border-red-100 bg-gradient-to-br from-background to-red-50/15 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-default">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-100/30 rounded-lg group-hover:bg-red-100/40 transition-colors">
                    <TrendingDown className="h-8 w-8 text-red-500" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-red-500 uppercase tracking-wider">Option 1</span>
                    <h4 className="text-xl font-bold text-foreground">Generic SaaS Tools</h4>
                  </div>
                </div>
                <ul className="space-y-4">
                  {[
                    'One-size-fits-all approach',
                    "Can't adapt to your unique workflow",
                    'Feature limitations as you grow',
                    "You don't own your data or system"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-red-500 font-bold text-lg leading-none mt-0.5">x</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Enterprise Agencies Problems */}
            <div className="animate-in fade-in duration-700 delay-300">
              <Card className="h-full border-l-4 border-l-red-500 border-red-100 bg-gradient-to-br from-background to-red-50/15 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-default">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-100/30 rounded-lg group-hover:bg-red-100/40 transition-colors">
                    <DollarSign className="h-8 w-8 text-red-500" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-red-500 uppercase tracking-wider">Option 2</span>
                    <h4 className="text-xl font-bold text-foreground">Enterprise Agencies</h4>
                  </div>
                </div>
                <ul className="space-y-4">
                  {[
                    '$50K-$200K+ upfront investment',
                    '6-12 month timelines',
                    'Ongoing expensive retainers',
                    'Built for Fortune 500, not SMBs'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-red-500 font-bold text-lg leading-none mt-0.5">x</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>

        {/* Connecting Element */}
        <div className="text-center my-16 animate-in fade-in duration-700 delay-400">
          <p className="text-muted-foreground font-semibold mb-4 text-lg">So we built a third way</p>
          <div className="flex justify-center">
            <div className="h-12 w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent mx-auto animate-pulse" />
          </div>
        </div>

        {/* The Solution Section */}
        <div className="animate-in fade-in duration-700 delay-500">
          <Card className="border-2 border-primary bg-gradient-to-br from-background via-background to-primary/5 p-8 md:p-12 shadow-2xl relative max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                <span className="text-sm font-bold text-primary">OUR SOLUTION</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Custom Software, Accessible Pricing
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Enterprise-quality platforms built for your workflow, delivered in weeks, at prices small businesses can actually afford.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: CheckCircle2,
                  title: 'Built for Your Workflow',
                  description: 'Custom software that matches how you work, not the other way around.'
                },
                {
                  icon: Clock,
                  title: 'Delivered in Weeks',
                  description: '4-12 week delivery, not 6-12 month enterprise timelines.'
                },
                {
                  icon: DollarSign,
                  title: 'Subscription Pricing',
                  description: 'Affordable monthly payments instead of massive upfront costs.'
                },
                {
                  icon: Key,
                  title: 'You Own Everything',
                  description: '100% code ownership. Full source code. No vendor lock-in.'
                }
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-lg border border-primary/10 bg-primary/2 hover:bg-primary/5 hover:border-primary/30 hover:shadow-md hover:-translate-y-[2px] transition-all duration-300 group cursor-pointer"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg h-fit group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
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

        .delay-200 {
          animation-delay: 200ms;
        }

        .delay-300 {
          animation-delay: 300ms;
        }

        .delay-400 {
          animation-delay: 400ms;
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
