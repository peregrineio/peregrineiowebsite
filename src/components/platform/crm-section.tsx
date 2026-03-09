'use client';

import {
  Users,
  Calendar,
  DollarSign,
  Users2,
  BarChart3,
  Zap,
} from 'lucide-react';
import { Card } from '@/components/ui/card';

interface Capability {
  title: string;
  icon: React.ReactNode;
  features: string[];
}

const capabilities: Capability[] = [
  {
    title: 'Customer Management',
    icon: <Users className="h-6 w-6" />,
    features: [
      'Centralized customer database',
      'Contact history & notes',
      'Segmentation & filtering',
      'Custom fields & metadata',
      'Customer health scoring',
    ],
  },
  {
    title: 'Scheduling & Dispatch',
    icon: <Calendar className="h-6 w-6" />,
    features: [
      'Calendar & appointment booking',
      'Resource scheduling',
      'Team assignment & routing',
      'Automated reminders',
      'Route optimization',
    ],
  },
  {
    title: 'Invoicing & Payments',
    icon: <DollarSign className="h-6 w-6" />,
    features: [
      'Automated invoicing',
      'Multiple payment methods',
      'Payment tracking',
      'Recurring billing',
      'Financial reporting',
    ],
  },
  {
    title: 'Team Collaboration',
    icon: <Users2 className="h-6 w-6" />,
    features: [
      'Task assignment & tracking',
      'Internal messaging',
      'Team calendar',
      'Role-based permissions',
      'Activity timeline',
    ],
  },
  {
    title: 'Analytics & Reporting',
    icon: <BarChart3 className="h-6 w-6" />,
    features: [
      'Customizable dashboards',
      'Real-time metrics',
      'Revenue reporting',
      'Team performance tracking',
      'Export capabilities',
    ],
  },
  {
    title: 'Automation & Workflows',
    icon: <Zap className="h-6 w-6" />,
    features: [
      'Trigger-based workflows',
      'Email automation',
      'SMS notifications',
      'Integration automation',
      'Custom rules engine',
    ],
  },
];

export function CRMSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="mb-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Operations CRM</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full"></div>
          </div>
          <p className="text-lg text-muted-foreground">
            A comprehensive business management system designed to centralize all your operations,
            from customer relationships to team coordination and financial tracking. Streamline your
            workflow and scale your business without losing control.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <Card
              key={index}
              className="p-8 flex flex-col border border-gray-200 border-l-4 border-l-[#F59E0B] shadow-md hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 hover:border-l-[#D97706] group"
            >
              {/* Icon */}
              <div className="mb-4 p-3 w-fit bg-[#F59E0B]/10 rounded-lg group-hover:bg-[#F59E0B]/15 transition-colors duration-300">
                <div className="text-[#F59E0B]">{capability.icon}</div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {capability.title}
              </h3>

              {/* Features */}
              <ul className="space-y-2 flex-grow">
                {capability.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-[#F59E0B] font-bold mt-1">•</span>
                    <span>{feature}</span>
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
