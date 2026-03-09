'use client';

import { Card } from '@/components/ui/card';
import { Check, TrendingUp } from 'lucide-react';

export function Phase4() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">Phase 4</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Evolution (Ongoing)</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your platform continues to improve. We provide ongoing support, monitor performance,
            and help you evolve as your business grows.
          </p>
        </div>

        {/* What's Included */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Maintenance */}
          <Card className="p-8 border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300">
            <h3 className="text-lg font-bold text-foreground mb-6">Maintenance & Monitoring</h3>
            <ul className="space-y-3">
              {[
                'Monthly performance reviews',
                'Security patches & updates',
                'Backup monitoring',
                'Uptime monitoring (99.9% SLA)',
                'Bug fixes and optimizations',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Support */}
          <Card className="p-8 border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300">
            <h3 className="text-lg font-bold text-foreground mb-6">Support & Improvements</h3>
            <ul className="space-y-3">
              {[
                'Priority support channel',
                'Feature improvement suggestions',
                'Quarterly business reviews',
                'Training & documentation updates',
                'Technology stack updates',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Your Ongoing Role */}
        <Card className="p-8 border-primary/20 bg-primary/5 mb-16">
          <div className="flex gap-3 mb-6">
            <TrendingUp className="h-6 w-6 text-primary flex-shrink-0" />
            <h3 className="text-xl font-bold text-foreground">Your Role in Evolution</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Provide Feedback</h4>
              <p className="text-sm text-muted-foreground">
                Share how your team is using the platform and what's working (or not).
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Request Features</h4>
              <p className="text-sm text-muted-foreground">
                Tell us what new capabilities would help you grow your business faster.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Stay in Touch</h4>
              <p className="text-sm text-muted-foreground">
                Quarterly reviews to discuss performance, growth, and future direction.
              </p>
            </div>
          </div>
        </Card>

        {/* Communication */}
        <Card className="p-8 bg-background border-border/50">
          <h3 className="text-xl font-bold text-foreground mb-8">How We Communicate</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Regular Updates</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Monthly maintenance reports</li>
                <li>• Quarterly business reviews</li>
                <li>• Security & compliance updates</li>
                <li>• Performance metrics & insights</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Always Available</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Dedicated support channel</li>
                <li>• Response time guarantees</li>
                <li>• Email & chat support</li>
                <li>• Ad-hoc consulting calls</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
