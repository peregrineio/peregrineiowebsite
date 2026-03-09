'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail } from 'lucide-react';

export function PricingFinalCTA() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Gradient Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.8) 100%)',
        }}
      />

      {/* Content */}
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
            Ready to Get Started?
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
            Let's talk about your business needs. We'll create a custom plan that fits your budget
            and timeline. No pressure, no long-term commitment—just transparent pricing and honest
            partnerships.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/start" className="inline-flex items-center gap-2">
                Start Your Project
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>

            {/* Email Alternative */}
            <div className="text-primary-foreground/80 text-sm">
              or{' '}
              <a
                href="mailto:contact@peregrineio.com"
                className="inline-flex items-center gap-1 text-primary-foreground hover:text-primary-foreground/90 underline transition-colors"
              >
                <Mail className="h-4 w-4" />
                email us
              </a>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 space-y-4">
            <p className="text-sm text-primary-foreground/70">
              ✓ 30-day money-back guarantee • ✓ No long-term contracts • ✓ You own 100% of the code
            </p>
            <p className="text-sm text-primary-foreground/70">
              Questions? Check our <Link href="#faq" className="underline hover:no-underline">FAQ</Link> or reach out anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
