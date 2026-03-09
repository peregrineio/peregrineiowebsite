'use client';

import { Plug, BookOpen, Code2, Database } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface AddOnCard {
  title: string;
  price: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

const addOns: AddOnCard[] = [
  {
    title: 'Custom Integrations',
    price: '$2,500 - $10,000',
    description: 'Connect your platform to external tools and services.',
    icon: <Plug className="h-8 w-8" />,
    details: [
      'API integrations',
      'Third-party tool connectivity',
      'Webhook setup',
      'Data synchronization',
      'Custom workflows',
    ],
  },
  {
    title: 'Additional Training',
    price: '$500 / session',
    description: 'Comprehensive training for your team on platform usage.',
    icon: <BookOpen className="h-8 w-8" />,
    details: [
      'Live training sessions',
      'Custom training materials',
      'Video tutorials created',
      'Q&A support',
      'Advanced feature walkthroughs',
    ],
  },
  {
    title: 'Extra Development',
    price: '$150 / hour',
    description: 'Additional development hours for custom features.',
    icon: <Code2 className="h-8 w-8" />,
    details: [
      'Custom feature development',
      'Bug fixes & optimizations',
      'UI/UX improvements',
      'Performance tuning',
      'Technical consultation',
    ],
  },
  {
    title: 'Data Migration',
    price: '$1,000 - $5,000',
    description: 'Seamless migration from your existing systems.',
    icon: <Database className="h-8 w-8" />,
    details: [
      'Data extraction & cleanup',
      'Format conversion',
      'Historical data import',
      'Testing & validation',
      'Go-live support',
    ],
  },
];

export function AddOns() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Optional Add-Ons</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enhance your platform with additional services tailored to your unique needs.
          </p>
        </div>

        {/* Add-Ons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {addOns.map((addOn, index) => (
            <Card
              key={index}
              className="p-8 flex flex-col border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-6 p-3 w-fit bg-primary/10 rounded-lg">
                <div className="text-primary">{addOn.icon}</div>
              </div>

              {/* Title & Price */}
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {addOn.title}
              </h3>
              <div className="text-primary font-bold text-lg mb-3">
                {addOn.price}
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {addOn.description}
              </p>

              {/* Details */}
              <ul className="space-y-2 flex-grow">
                {addOn.details.map((detail, detailIndex) => (
                  <li
                    key={detailIndex}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto p-8 rounded-lg bg-muted border border-border/50">
          <h3 className="text-xl font-bold text-foreground mb-4">
            Need something custom?
          </h3>
          <p className="text-muted-foreground">
            These add-ons are common requests, but we're happy to work with you on custom
            solutions. Contact us to discuss your specific needs and get a personalized quote.
          </p>
        </div>
      </div>
    </section>
  );
}
