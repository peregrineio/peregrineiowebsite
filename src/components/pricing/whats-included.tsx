'use client';

import { Key, Server, Headphones, Shield, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface IncludedFeature {
  title: string;
  icon: React.ReactNode;
  features: string[];
}

const includedFeatures: IncludedFeature[] = [
  {
    title: 'Ownership',
    icon: <Key className="h-8 w-8" />,
    features: [
      'You own 100% of the code',
      'Complete source code access',
      'No vendor lock-in',
      'Full data ownership',
      'Freedom to extend or modify',
      'Ability to migrate anytime',
    ],
  },
  {
    title: 'Hosting & Infrastructure',
    icon: <Server className="h-8 w-8" />,
    features: [
      'Enterprise-grade hosting',
      'Global CDN for fast delivery',
      'Automatic scaling',
      'Daily backups',
      '99.9% uptime SLA',
      'SSL/TLS encryption',
    ],
  },
  {
    title: 'Ongoing Support',
    icon: <Headphones className="h-8 w-8" />,
    features: [
      'Email & chat support',
      'Dedicated Slack channel',
      'Monthly check-ins',
      'Performance optimization',
      'Security updates',
      'Feature recommendations',
    ],
  },
  {
    title: 'Compliance & Security',
    icon: <Shield className="h-8 w-8" />,
    features: [
      'SOC 2 compliance',
      'Data encryption at rest',
      'Regular security audits',
      'GDPR compliant',
      'PCI DSS for payments',
      'Comprehensive documentation',
    ],
  },
];

export function WhatsIncluded() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What's Included in All Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every package includes the same high-quality foundation. We don't compromise on core
            features or support.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {includedFeatures.map((feature, index) => (
            <Card
              key={index}
              className="p-8 flex flex-col border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-6 p-3 w-fit bg-primary/10 rounded-lg">
                <div className="text-primary">{feature.icon}</div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-foreground mb-6">
                {feature.title}
              </h3>

              {/* Features List */}
              <ul className="space-y-3 flex-grow">
                {feature.features.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
