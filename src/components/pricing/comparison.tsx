'use client';

import { Check, X } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface PricingFeature {
  category: string;
  features: {
    name: string;
    generic: string | boolean;
    peregrine: string | boolean;
    enterprise: string | boolean;
  }[];
}

const pricingData: PricingFeature[] = [
  {
    category: 'Setup & Pricing',
    features: [
      {
        name: 'Initial Setup Cost',
        generic: '$0 - $500',
        peregrine: '$2,000',
        enterprise: '$10,000+',
      },
      {
        name: 'Monthly Cost',
        generic: '$100 - $500',
        peregrine: '$500 - $2,000',
        enterprise: '$3,000+',
      },
      {
        name: 'Hidden Fees',
        generic: true,
        peregrine: false,
        enterprise: true,
      },
      {
        name: 'Setup Timeline',
        generic: '2 weeks',
        peregrine: '4-12 weeks',
        enterprise: '6-12 months',
      },
    ],
  },
  {
    category: 'Features & Customization',
    features: [
      {
        name: 'Customizable Platform',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
      {
        name: 'You Own the Code',
        generic: false,
        peregrine: true,
        enterprise: false,
      },
      {
        name: 'Data Ownership',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
      {
        name: 'Integrations Included',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
      {
        name: 'Scalable as You Grow',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
    ],
  },
  {
    category: 'Support & Maintenance',
    features: [
      {
        name: 'Dedicated Support',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
      {
        name: 'Updates & Maintenance',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
      {
        name: 'Training Included',
        generic: false,
        peregrine: true,
        enterprise: true,
      },
      {
        name: 'Long-term Partnership',
        generic: false,
        peregrine: true,
        enterprise: false,
      },
    ],
  },
];

function renderValue(
  value: string | boolean
): React.ReactNode {
  if (typeof value === 'boolean') {
    return value ? (
      <Check className="h-5 w-5 text-green-600" />
    ) : (
      <X className="h-5 w-5 text-red-500" />
    );
  }
  return value;
}

export function PricingComparison() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How We Compare
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how Peregrine IO stacks up against other options.
          </p>
        </div>

        {/* Pricing Tables */}
        <div className="space-y-12">
          {pricingData.map((section, sectionIndex) => (
            <div key={sectionIndex} className="overflow-x-auto">
              <div className="inline-block w-full min-w-max">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  {section.category}
                </h3>

                <div className="grid grid-cols-4 gap-0 border border-border rounded-lg overflow-hidden">
                  {/* Header Row */}
                  <div className="p-4 bg-background font-semibold text-foreground border-r border-border">
                    Feature
                  </div>
                  <div className="p-4 bg-background/50 text-muted-foreground border-r border-border">
                    Generic SaaS
                  </div>
                  <div className="p-4 bg-primary/10 border-primary border-r">
                    <div className="font-bold text-primary">Peregrine IO</div>
                    <div className="text-xs text-primary/70">Our Approach</div>
                  </div>
                  <div className="p-4 bg-background/50 text-muted-foreground">
                    Enterprise Agencies
                  </div>

                  {/* Feature Rows */}
                  {section.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className={`contents ${
                        featureIndex % 2 === 0 ? 'bg-background' : 'bg-muted'
                      }`}
                    >
                      <div className="p-4 bg-background/50 text-sm font-medium text-foreground border-t border-r border-border">
                        {feature.name}
                      </div>
                      <div className="p-4 bg-background text-sm text-muted-foreground border-t border-r border-border flex items-center justify-center">
                        {renderValue(feature.generic)}
                      </div>
                      <div className="p-4 bg-primary/5 text-sm text-foreground font-medium border-t border-r border-primary border-y-primary flex items-center justify-center">
                        {renderValue(feature.peregrine)}
                      </div>
                      <div className="p-4 bg-background text-sm text-muted-foreground border-t border-border flex items-center justify-center">
                        {renderValue(feature.enterprise)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center p-8 rounded-lg bg-background border border-border">
          <h3 className="text-xl font-bold text-foreground mb-2">
            Ready to get started?
          </h3>
          <p className="text-muted-foreground mb-6">
            Let's discuss your business needs and create a custom pricing plan.
          </p>
          <a
            href="/start"
            className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
