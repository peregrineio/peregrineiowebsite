'use client';

import { AlertCircle, Clock, DollarSign, Users, X } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface ProblemArea {
  title: string;
  icon: React.ReactNode;
  description: string;
  issues: string[];
}

const problems: ProblemArea[] = [
  {
    title: 'Operations Chaos',
    icon: <Clock className="h-8 w-8" />,
    description: 'Manual processes and fragmented systems created inefficiencies across the business.',
    issues: [
      'Jobs tracked in multiple spreadsheets',
      'Scheduling conflicts and double-bookings',
      'No real-time visibility into operations',
      'Team wasting time on administrative tasks',
      'Inconsistent job documentation',
    ],
  },
  {
    title: 'Payment Delays',
    icon: <DollarSign className="h-8 w-8" />,
    description: 'Slow cash flow hurt business growth and created cash flow problems.',
    issues: [
      'Invoices sent manually weeks after service',
      'No online payment options available',
      'Customers paying 30-60 days late',
      'Manual payment chasing and follow-ups',
      'Poor financial visibility and forecasting',
    ],
  },
  {
    title: 'Poor Customer Experience',
    icon: <Users className="h-8 w-8" />,
    description: 'Customers had no visibility into service status or self-service options.',
    issues: [
      'No booking system—all calls required',
      'Customers calling constantly for status',
      'No way to reschedule or manage appointments',
      'No service history or documentation',
      'Low online reviews and reputation',
    ],
  },
  {
    title: 'Staff Burden',
    icon: <AlertCircle className="h-8 w-8" />,
    description: 'Team was burned out handling manual work instead of serving customers.',
    issues: [
      'Admin staff overwhelmed by data entry',
      'Field staff calling office constantly',
      'No mobile access to job information',
      'Repetitive tasks stealing focus',
      'High turnover due to frustration',
    ],
  },
];

export function Problem() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Problem</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Before Peregrine IO, Dirt Free Carpet faced significant operational challenges that were
            limiting growth and frustrating both customers and staff.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {problems.map((problem, index) => (
            <Card
              key={index}
              className="p-8 border-red-200/50 hover:border-red-300 hover:shadow-lg transition-all duration-300 bg-red-50/30"
            >
              {/* Icon */}
              <div className="mb-6 p-3 w-fit bg-red-100/50 rounded-lg">
                <div className="text-red-600">{problem.icon}</div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-3">{problem.title}</h3>

              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">{problem.description}</p>

              {/* Issues List */}
              <ul className="space-y-2">
                {problem.issues.map((issue, issueIndex) => (
                  <li
                    key={issueIndex}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <X className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Impact Summary */}
        <Card className="p-8 border-red-200/50 bg-red-50/50">
          <div className="flex gap-4 mb-6">
            <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
            <h3 className="text-xl font-bold text-foreground">The Impact</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Business Impact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✗ Limited growth potential due to operational constraints</li>
                <li>✗ Poor cash flow management</li>
                <li>✗ Difficult to scale without major restructuring</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Customer Impact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✗ Poor booking experience (phone-only)</li>
                <li>✗ No visibility into service status</li>
                <li>✗ Difficult to pay or manage account</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Staff Impact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✗ Burnout from manual administrative work</li>
                <li>✗ Lack of data and visibility</li>
                <li>✗ High turnover and training costs</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-red-200/50">
            <p className="text-foreground font-semibold mb-2">
              The situation was unsustainable. Without significant changes, the business would
              struggle to grow.
            </p>
            <p className="text-muted-foreground text-sm">
              Dirt Free Carpet needed a comprehensive solution that could transform operations,
              accelerate cash flow, and delight customers—all while keeping costs reasonable.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
