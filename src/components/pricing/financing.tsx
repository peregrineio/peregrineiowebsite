'use client';

import Link from 'next/link';
import { CreditCard, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function Financing() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Flexible Payment Plans</h2>
            <p className="text-lg text-muted-foreground">
              We believe in making enterprise-quality solutions accessible. That's why we offer
              flexible financing options.
            </p>
          </div>

          {/* Financing Card */}
          <Card className="p-10 border-primary/20 bg-primary/5 mb-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Setup Cost Payment Plans
                </h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-3 text-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Split setup costs over 6-12 months</span>
                  </li>
                  <li className="flex items-center gap-3 text-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>No interest charges</span>
                  </li>
                  <li className="flex items-center gap-3 text-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Flexible terms based on your budget</span>
                  </li>
                  <li className="flex items-center gap-3 text-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Start building immediately—pay over time</span>
                  </li>
                </ul>
                <p className="text-muted-foreground mb-6">
                  We work with businesses of all sizes. If budget is a concern, let's discuss
                  options that work for your cash flow.
                </p>
                <a
                  href="/start"
                  className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
                >
                  Discuss Payment Options
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
