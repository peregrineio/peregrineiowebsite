'use client';

import { Card } from '@/components/ui/card';
import { Check, MessageSquare, Zap, Users } from 'lucide-react';

export function Phase2() {
  const sprints = [
    { number: 1, focus: 'CRM Foundations', items: ['User management', 'Customer database', 'Basic scheduling'] },
    { number: 2, focus: 'Portal Setup', items: ['Portal authentication', 'Booking interface', 'Payment integration'] },
    { number: 3, focus: 'Website Build', items: ['Homepage design', 'Service pages', 'Contact forms'] },
    { number: 4, focus: 'Integration & Testing', items: ['System integration', 'Quality assurance', 'Performance tuning'] },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">Phase 2</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Development (6-10 Weeks)</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We bring your vision to life using agile development practices. Regular sprints, weekly
            check-ins, and continuous collaboration ensure we stay aligned.
          </p>
        </div>

        {/* Agile Sprints */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Typical Sprint Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sprints.map((sprint, index) => (
              <Card
                key={index}
                className="p-6 border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {sprint.number}
                  </div>
                  <h4 className="font-semibold text-foreground">{sprint.focus}</h4>
                </div>
                <ul className="space-y-2">
                  {sprint.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Check-Ins */}
        <Card className="p-8 border-primary/20 bg-primary/5 mb-16">
          <div className="flex gap-4 mb-6">
            <MessageSquare className="h-8 w-8 text-primary flex-shrink-0" />
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Weekly Check-Ins</h3>
              <p className="text-muted-foreground">
                Every Wednesday, we have a 30-minute call with your team to review progress,
                discuss blockers, and make decisions on the fly.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">What We Cover</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Sprint progress</li>
                <li>• Completed features</li>
                <li>• Upcoming work</li>
                <li>• Any questions or concerns</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">How We Share</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Live demos of new features</li>
                <li>• Screen sharing for feedback</li>
                <li>• Recorded sessions available</li>
                <li>• Documentation updates</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Your Role</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Provide feedback on builds</li>
                <li>• Approve design decisions</li>
                <li>• Report any issues found</li>
                <li>• Answer implementation questions</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* What You'll See */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 border-border/50">
            <div className="flex gap-3 mb-6">
              <Zap className="h-6 w-6 text-primary flex-shrink-0" />
              <h3 className="text-xl font-bold text-foreground">What You'll See</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Working prototypes every 1-2 weeks',
                'Live testing environment you can access',
                'Progress dashboard tracking feature completion',
                'Documented API endpoints',
                'Feature toggles for gradual rollout',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-8 bg-muted border-border/50">
            <div className="flex gap-3 mb-6">
              <Users className="h-6 w-6 text-primary flex-shrink-0" />
              <h3 className="text-xl font-bold text-foreground">Our Commitment</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Responsive to your feedback',
                'Proactive communication about blockers',
                'Code quality & best practices',
                'Regular security & performance reviews',
                'Flexible to scope adjustments',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Collaboration & Tools */}
        <Card className="p-8 border-border/50">
          <h3 className="text-xl font-bold text-foreground mb-6">How We Collaborate</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Daily Communication</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Slack channel for quick questions</li>
                <li>Email for formal updates</li>
                <li>GitHub for code reviews</li>
                <li>Documentation wiki</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Your Involvement</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Weekly demo & feedback sessions</li>
                <li>Ad-hoc calls for critical decisions</li>
                <li>Access to testing environment</li>
                <li>User acceptance testing (UAT)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">What We Handle</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Technical implementation</li>
                <li>Code quality & testing</li>
                <li>Infrastructure & DevOps</li>
                <li>Documentation & knowledge transfer</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
