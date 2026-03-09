'use client';

import { Card } from '@/components/ui/card';
import { Check, Rocket } from 'lucide-react';

interface ChecklistItem {
  category: string;
  items: string[];
}

const launchChecklists: ChecklistItem[] = [
  {
    category: 'Technical',
    items: [
      'Final security audit',
      'Performance optimization',
      'SSL certificate installation',
      'DNS configuration',
      'Database backup verification',
    ],
  },
  {
    category: 'Data',
    items: [
      'Data migration validation',
      'Legacy system decommissioning',
      'Backup and recovery testing',
      'Data integrity verification',
      'Archive setup',
    ],
  },
  {
    category: 'Training',
    items: [
      'Final team training session',
      'Admin access setup',
      'Documentation handoff',
      'Quick-start guides',
      'Support contact info shared',
    ],
  },
  {
    category: 'Go-Live',
    items: [
      'Production deployment',
      'System monitoring activated',
      'Support team on standby',
      'Communication to customers',
      'Success celebration!',
    ],
  },
];

export function Phase3() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">Phase 3</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Launch (1 Week)</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The final push to get your platform live. We handle all the technical details while
            keeping you informed every step of the way.
          </p>
        </div>

        {/* Launch Checklists */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {launchChecklists.map((checklist, index) => (
            <Card
              key={index}
              className="p-6 border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-semibold text-foreground mb-4">{checklist.category}</h3>
              <ul className="space-y-2">
                {checklist.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Launch Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Deliverables */}
          <Card className="p-8 border-primary/20 bg-primary/5">
            <div className="flex gap-3 mb-6">
              <Rocket className="h-6 w-6 text-primary flex-shrink-0" />
              <h3 className="text-xl font-bold text-foreground">What You Receive</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Live production platform',
                'Complete documentation',
                'Admin training & handoff',
                'Team access credentials',
                '30 days of launch support',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Support */}
          <Card className="p-8 bg-muted border-border/50">
            <h3 className="text-xl font-bold text-foreground mb-6">Launch Week Support</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">During Launch</p>
                <p className="text-sm text-muted-foreground">
                  Our team is available 24/7 to monitor systems and respond to any issues immediately.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">After Go-Live</p>
                <p className="text-sm text-muted-foreground">
                  30 days of complimentary support for questions, training, and minor adjustments.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Transition</p>
                <p className="text-sm text-muted-foreground">
                  Smooth handoff to your ongoing support plan (included in your package).
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
