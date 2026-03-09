'use client';

import { Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function Guarantee() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Guarantee Card */}
          <Card className="p-10 border-2 border-green-500/30 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 p-3 bg-green-100 dark:bg-green-900/40 rounded-lg">
                <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-grow">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  30-Day Money-Back Guarantee
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  We're confident you'll love working with us. If for any reason you're not
                  completely satisfied with Peregrine IO within your first 30 days, we'll refund
                  your setup costs. No questions asked.
                </p>
                <div className="space-y-3">
                  <p className="font-semibold text-foreground">
                    This guarantee covers:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                      <span>Full setup cost refund if you cancel within 30 days</span>
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                      <span>Data export in standard formats</span>
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                      <span>Assistance with transition to another platform</span>
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                      <span>All source code remains yours</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
