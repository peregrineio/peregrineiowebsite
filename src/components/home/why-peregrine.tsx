'use client';

import { TrendingDown, DollarSign, CheckCircle2, Zap, Users, Lock, Rocket, Building2 } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function WhyPeregrine() {
  return (
    <section className="py-24 md:py-32 relative bg-gradient-to-b from-background to-background/95">
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none opacity-3">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(245, 158, 11, 0.5) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-in fade-in duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B]">
              The Goldilocks Solution
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Growing businesses face a choice: Limited tools or expensive agencies. We&apos;re the third way.
          </p>
        </div>

        {/* Problem Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
          {/* Generic SaaS Problems */}
          <div className="animate-in fade-in duration-700 delay-200">
            <Card className="h-full border-l-4 border-l-red-500 border-red-100 bg-gradient-to-br from-background to-red-50/15 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-default">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-red-100/30 rounded-lg group-hover:bg-red-100/40 transition-colors">
                  <TrendingDown className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Generic SaaS Can&apos;t Keep Up</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Hit feature limits when you need to scale',
                  "Can't customize to your unique workflow",
                  'Lack dedicated support when issues arise',
                  'Outgrow the tool as your business grows'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="text-red-500 font-bold text-lg leading-none mt-0.5">×</span>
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
                <h3 className="text-xl font-bold text-foreground">Enterprise Agencies Cost Too Much</h3>
              </div>
              <ul className="space-y-4">
                {[
                  '$50K-$200K+ upfront investment',
                  '6-12 month timelines delay your launch',
                  'Ongoing retainers drain monthly budgets',
                  "You don't own your code or systems"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="text-red-500 font-bold text-lg leading-none mt-0.5">×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Connecting Element */}
        <div className="text-center my-20 animate-in fade-in duration-700 delay-400">
          <p className="text-muted-foreground font-semibold mb-4 text-lg">There&apos;s a better way</p>
          <div className="flex justify-center">
            <div className="h-12 w-1 bg-gradient-to-b from-[#F59E0B] via-[#F59E0B]/50 to-transparent mx-auto animate-pulse" />
          </div>
        </div>

        {/* Solution Hero Section */}
        <div className="animate-in fade-in duration-700 delay-500 mb-12">
          <Card className="border-2 border-[#F59E0B] bg-gradient-to-br from-background via-background to-[#F59E0B]/5 p-12 shadow-2xl relative">
            {/* Maroon accent border indicator */}
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-block mb-4 px-4 py-2 bg-[#F59E0B]/10 rounded-full border border-[#F59E0B]/20">
                <span className="text-sm font-bold text-[#F59E0B]">✓ THE SOLUTION</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Why Growing Businesses Choose Peregrine IO
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Enterprise power. Startup affordability. 100% ownership.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Building2,
                  title: 'Fully Customizable',
                  description: 'Built specifically for your unique business process, not a one-size-fits-all template.'
                },
                {
                  icon: DollarSign,
                  title: 'Affordable from Day One',
                  description: '$2K setup. $500-$1,500/month. No surprise fees or hidden costs.'
                },
                {
                  icon: Rocket,
                  title: 'Launch in Weeks',
                  description: '4-12 week timeline. Get live and generating value while agencies are still planning.'
                },
                {
                  icon: Lock,
                  title: 'You Own Everything',
                  description: '100% of your code. All your data. Forever. No vendor lock-in or dependency.'
                },
                {
                  icon: Users,
                  title: 'Dedicated Support',
                  description: 'Real people, not chatbots. Priority response times and monthly strategy calls.'
                },
                {
                  icon: Zap,
                  title: 'Scale Without Limits',
                  description: 'Add unlimited users, features, and data. No overage fees or throttling.'
                },
                {
                  icon: CheckCircle2,
                  title: 'Modern Tech Stack',
                  description: 'Built with latest technologies. Easy to extend, integrate, and maintain.'
                },
                {
                  icon: Building2,
                  title: 'Three Systems, One Platform',
                  description: 'CRM + Customer Portal + Marketing Website. Fully integrated, no third-party juggling.'
                }
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-lg border border-[#F59E0B]/10 bg-[#F59E0B]/2 hover:bg-[#F59E0B]/5 hover:border-[#F59E0B]/30 hover:shadow-md hover:-translate-y-[2px] transition-all duration-300 group cursor-pointer"
                  >
                    <div className="p-2 bg-[#F59E0B]/10 rounded-lg h-fit group-hover:bg-[#F59E0B]/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-5 w-5 text-[#F59E0B] flex-shrink-0" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <div className="mt-12 text-center pt-8 border-t border-[#F59E0B]/10">
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Stop compromising. Get the power of enterprise software with the simplicity and affordability growing businesses deserve.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-[#F59E0B]/40 transition-all duration-300 hover:scale-105 text-lg">
                See Our Pricing
              </button>
            </div>
          </Card>
        </div>

        {/* Trust Statement */}
        <div className="text-center animate-in fade-in duration-700 delay-700">
          <p className="text-sm text-muted-foreground">
            Used by growing businesses across professional services, e-commerce, education, and more. Built to scale with you.
          </p>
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

        .delay-700 {
          animation-delay: 700ms;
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
