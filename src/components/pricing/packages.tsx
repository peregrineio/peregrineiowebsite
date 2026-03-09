'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface PackageFeature {
  section: string;
  features: string[];
}

interface PricingPackage {
  name: string;
  setupCost: string;
  monthlyCost: string;
  bestFor: string;
  crmFeatures: string[];
  portalFeatures: string[];
  websiteFeatures: string[];
  plusFeatures: string[];
  featured?: boolean;
  popular?: boolean;
}

const packages: PricingPackage[] = [
  {
    name: 'Essentials',
    setupCost: '$5,000',
    monthlyCost: '$750',
    bestFor: 'Small teams',
    crmFeatures: [
      'Customer database',
      'Basic scheduling',
      'Invoice generation',
      'Team access (up to 5)',
    ],
    portalFeatures: [
      'Self-service booking',
      'Basic payments',
      'Service history',
      'Email support',
    ],
    websiteFeatures: [
      'Service pages',
      'Contact forms',
      'Mobile responsive',
      'Basic SEO',
    ],
    plusFeatures: ['Setup & onboarding', '30 days of support', 'Documentation'],
  },
  {
    name: 'Professional',
    setupCost: '$15,000',
    monthlyCost: '$1,500',
    bestFor: 'Growing businesses',
    crmFeatures: [
      'Everything in Essentials',
      'Advanced scheduling',
      'Invoicing & automation',
      'Team access (up to 15)',
      'Analytics dashboard',
      'Custom workflows',
    ],
    portalFeatures: [
      'Everything in Essentials',
      'Loyalty programs',
      'Reviews & testimonials',
      'Payment plans',
      'Customer messaging',
      'Advanced reporting',
    ],
    websiteFeatures: [
      'Everything in Essentials',
      'Blog platform',
      'Portfolio gallery',
      'SEO optimization',
      'Lead capture forms',
      'Google reviews integration',
    ],
    plusFeatures: ['Priority support', '90 days of training', 'API access', 'Custom integrations'],
    popular: true,
  },
  {
    name: 'Enterprise',
    setupCost: 'Custom',
    monthlyCost: 'Custom',
    bestFor: 'Large teams',
    crmFeatures: [
      'Everything in Professional',
      'Unlimited customization',
      'Advanced automation',
      'Unlimited team members',
      'White-label options',
      'Custom fields & workflows',
    ],
    portalFeatures: [
      'Everything in Professional',
      'Multi-location support',
      'Advanced permissions',
      'Custom branding',
      'SSO integration',
      'Unlimited customization',
    ],
    websiteFeatures: [
      'Everything in Professional',
      'Advanced customization',
      'Multi-language support',
      'Custom domain/CDN',
      'Advanced analytics',
      'E-commerce features',
    ],
    plusFeatures: ['Dedicated account manager', 'Unlimited support', 'Custom development', 'SLA guarantee'],
  },
];

export function PricingPackages() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, Transparent Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the package that fits your business needs. All packages include full access to
            the Trio Platform.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative flex flex-col overflow-hidden transition-all duration-300 ${
                pkg.popular
                  ? 'lg:scale-105 border-2 border-primary shadow-lg'
                  : 'border-border/50 hover:border-primary hover:shadow-lg'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground py-2 text-center text-sm font-bold">
                  Most Popular
                </div>
              )}

              {/* Pricing Header */}
              <div className={`p-8 ${pkg.popular ? 'pt-16' : ''}`}>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {pkg.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">{pkg.bestFor}</p>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-primary">
                      {pkg.setupCost}
                    </span>
                    <span className="text-muted-foreground">setup</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">
                      {pkg.monthlyCost}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className={`w-full mb-8 ${
                    pkg.popular
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      : 'bg-foreground/10 hover:bg-foreground/20 text-foreground'
                  }`}
                >
                  <Link href="/start">Get Started</Link>
                </Button>
              </div>

              {/* Features */}
              <div className="flex-grow px-8 pb-8 space-y-8 border-t border-border">
                {/* CRM Features */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Operations CRM</h4>
                  <ul className="space-y-2">
                    {pkg.crmFeatures.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Portal Features */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Customer Portal</h4>
                  <ul className="space-y-2">
                    {pkg.portalFeatures.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Website Features */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Marketing Website</h4>
                  <ul className="space-y-2">
                    {pkg.websiteFeatures.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plus Features */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Plus</h4>
                  <ul className="space-y-2">
                    {pkg.plusFeatures.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto p-8 rounded-lg bg-muted border border-border/50">
          <h3 className="text-xl font-bold text-foreground mb-4">
            Not sure which package is right for you?
          </h3>
          <p className="text-muted-foreground mb-6">
            All packages include the same core technology. We scale features based on your business
            needs. Let's talk about your specific requirements and find the perfect fit.
          </p>
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link href="/start">Schedule a consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
