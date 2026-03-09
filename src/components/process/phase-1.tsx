'use client';

import { Card } from '@/components/ui/card';
import { Check, AlertCircle } from 'lucide-react';

interface WeekContent {
  week: number;
  title: string;
  points: string[];
}

const discoveryWeeks: WeekContent[] = [
  {
    week: 1,
    title: 'Understanding',
    points: [
      'Deep dive into your business model and goals',
      'Review current workflows and pain points',
      'Identify key stakeholders and decision makers',
      'Discuss team structure and access requirements',
      'Begin technical discovery and integrations',
    ],
  },
  {
    week: 2,
    title: 'Planning',
    points: [
      'Create detailed project roadmap and timeline',
      'Design wireframes for CRM, Portal, and Website',
      'Finalize feature set for your package tier',
      'Document requirements and acceptance criteria',
      'Establish communication cadence and processes',
    ],
  },
];

export function Phase1() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">Phase 1</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Discovery (2 Weeks)</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We start by understanding your business, goals, and technical requirements. This
            foundation ensures everything we build aligns perfectly with your vision.
          </p>
        </div>

        {/* Weekly Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {discoveryWeeks.map((week, index) => (
            <Card key={index} className="p-8 border-border/50 hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="mb-6">
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                  Week {week.week}
                </span>
                <h3 className="text-2xl font-bold text-foreground mt-2">{week.title}</h3>
              </div>

              <ul className="space-y-3">
                {week.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Deliverables & Investment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Deliverables */}
          <Card className="p-8 border-primary/20 bg-primary/5">
            <h3 className="text-xl font-bold text-foreground mb-6">What You'll Receive</h3>
            <ul className="space-y-3">
              {[
                'Detailed project roadmap',
                'UI/UX wireframes for all three platforms',
                'Technical architecture documentation',
                'Feature specifications & requirements',
                'Implementation timeline & milestones',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Investment */}
          <Card className="p-8 border-muted/50 bg-muted">
            <h3 className="text-xl font-bold text-foreground mb-6">Your Investment</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Time Commitment</p>
                <p className="text-2xl font-bold text-foreground">10-15 hours</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Your Team</p>
                <p className="text-foreground">Key stakeholders and decision makers</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Our Team</p>
                <p className="text-foreground">Project manager + technical lead</p>
              </div>
            </div>
          </Card>
        </div>

        {/* What to Expect */}
        <Card className="p-8 bg-muted border-border/50 mb-8">
          <h3 className="text-xl font-bold text-foreground mb-4">What to Expect During Discovery</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-foreground">
              <span className="text-primary font-bold mt-0.5">→</span>
              <span>
                <strong>Initial kickoff call:</strong> We'll meet your team, discuss goals, and walk
                through the process
              </span>
            </li>
            <li className="flex items-start gap-3 text-foreground">
              <span className="text-primary font-bold mt-0.5">→</span>
              <span>
                <strong>Collaborative workshops:</strong> Interactive sessions to understand your
                workflows and design preferences
              </span>
            </li>
            <li className="flex items-start gap-3 text-foreground">
              <span className="text-primary font-bold mt-0.5">→</span>
              <span>
                <strong>Documentation:</strong> Clear, organized documentation of all requirements
                and decisions
              </span>
            </li>
            <li className="flex items-start gap-3 text-foreground">
              <span className="text-primary font-bold mt-0.5">→</span>
              <span>
                <strong>Daily communication:</strong> Regular updates via Slack and scheduled check-ins
              </span>
            </li>
          </ul>
        </Card>

        {/* Decision Point */}
        <div className="p-8 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex gap-4">
          <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
              Go/No-Go Decision Point
            </h4>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              At the end of Phase 1, we review all findings together. You'll have complete visibility
              into scope, timeline, and investment. If everything looks good, we move forward to
              Development. If you need adjustments, we'll work with you to refine the plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
