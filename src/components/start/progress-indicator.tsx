'use client';

import { cn } from '@/lib/utils';
import { FORM_STEPS } from '@/types/questionnaire';
import { Check } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number;
  className?: string;
}

export function ProgressIndicator({ currentStep, className }: ProgressIndicatorProps) {
  const progress = ((currentStep - 1) / (FORM_STEPS.length - 1)) * 100;

  return (
    <div
      className={cn('w-full', className)}
      role="progressbar"
      aria-valuenow={currentStep}
      aria-valuemin={1}
      aria-valuemax={FORM_STEPS.length}
      aria-label={`Form progress: Step ${currentStep} of ${FORM_STEPS.length} - ${FORM_STEPS[currentStep - 1]?.title}`}
    >
      {/* Progress bar */}
      <div className="relative mb-4">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Step indicators - Desktop */}
        <div className="hidden md:flex justify-between absolute -top-1 left-0 right-0" aria-hidden="true">
          {FORM_STEPS.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center"
              style={{
                left: `${((step.id - 1) / (FORM_STEPS.length - 1)) * 100}%`,
                transform: step.id === 1 ? 'none' : step.id === FORM_STEPS.length ? 'translateX(-100%)' : 'translateX(-50%)',
                position: 'absolute',
              }}
            >
              <div
                className={cn(
                  'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300',
                  step.id < currentStep
                    ? 'bg-primary border-primary'
                    : step.id === currentStep
                    ? 'bg-primary border-primary'
                    : 'bg-background border-muted-foreground/30'
                )}
              >
                {step.id < currentStep && (
                  <Check className="w-2.5 h-2.5 text-primary-foreground" strokeWidth={3} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current step info */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          Step {currentStep} of {FORM_STEPS.length}
        </span>
        <span className="font-medium text-foreground">
          {FORM_STEPS[currentStep - 1]?.title}
        </span>
      </div>
    </div>
  );
}
