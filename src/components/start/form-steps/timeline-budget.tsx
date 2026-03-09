'use client';

import { UseFormReturn } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { QuestionnaireFormData } from '@/lib/validations';
import {
  TIMELINE_OPTIONS,
  BUDGET_RANGE_OPTIONS,
  MONTHLY_SUBSCRIPTION_OPTIONS,
} from '@/types/questionnaire';
import { cn } from '@/lib/utils';
import { Clock, DollarSign, Calendar } from 'lucide-react';

interface TimelineBudgetProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

export function TimelineBudget({ form }: TimelineBudgetProps) {
  const {
    formState: { errors },
    setValue,
    watch,
  } = form;

  const timelineBudgetErrors = errors.timelineBudget;
  const watchedValues = watch('timelineBudget');

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Timeline & Budget</h2>
        <p className="text-muted-foreground">
          Help us understand your timeline and budget expectations. This ensures we provide accurate recommendations.
        </p>
      </div>

      {/* Desired Timeline */}
      <div className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <Label className="text-base font-medium">
              When do you want to launch? <span className="text-destructive">*</span>
            </Label>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TIMELINE_OPTIONS.map((option) => {
            const isSelected = watchedValues?.desiredTimeline === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setValue('timelineBudget.desiredTimeline', option.value, {
                    shouldValidate: true,
                  })
                }
                className={cn(
                  'flex items-center justify-center px-4 py-3 rounded-lg border text-sm font-medium transition-all',
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        {timelineBudgetErrors?.desiredTimeline && (
          <p className="text-sm text-destructive">
            {timelineBudgetErrors.desiredTimeline.message}
          </p>
        )}
      </div>

      {/* Budget Range */}
      <div className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10">
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <Label className="text-base font-medium">
              Budget Range (Setup + First Year) <span className="text-destructive">*</span>
            </Label>
          </div>
          <p className="text-sm text-muted-foreground ml-8">
            This helps us recommend the right package for you
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BUDGET_RANGE_OPTIONS.map((option) => {
            const isSelected = watchedValues?.budgetRange === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setValue('timelineBudget.budgetRange', option.value, {
                    shouldValidate: true,
                  })
                }
                className={cn(
                  'relative flex items-center justify-center px-4 py-3 rounded-lg border text-sm font-medium transition-all',
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                {option.label}
                {option.recommended && (
                  <span
                    className={cn(
                      'absolute -top-2 right-2 text-xs px-2 py-0.5 rounded-full',
                      isSelected
                        ? 'bg-primary-foreground text-primary'
                        : 'bg-primary text-primary-foreground'
                    )}
                  >
                    Most Common
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {timelineBudgetErrors?.budgetRange && (
          <p className="text-sm text-destructive">
            {timelineBudgetErrors.budgetRange.message}
          </p>
        )}
      </div>

      {/* Monthly Subscription */}
      <div className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <Label className="text-base font-medium">
              Monthly Subscription Comfort Level <span className="text-destructive">*</span>
            </Label>
          </div>
          <p className="text-sm text-muted-foreground ml-8">
            Ongoing monthly cost after setup
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {MONTHLY_SUBSCRIPTION_OPTIONS.map((option) => {
            const isSelected = watchedValues?.monthlySubscription === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setValue('timelineBudget.monthlySubscription', option.value, {
                    shouldValidate: true,
                  })
                }
                className={cn(
                  'relative flex items-center justify-center px-4 py-3 rounded-lg border text-sm font-medium transition-all',
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                {option.label}
                {option.recommended && (
                  <span
                    className={cn(
                      'absolute -top-2 right-2 text-xs px-2 py-0.5 rounded-full',
                      isSelected
                        ? 'bg-primary-foreground text-primary'
                        : 'bg-primary text-primary-foreground'
                    )}
                  >
                    Recommended
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {timelineBudgetErrors?.monthlySubscription && (
          <p className="text-sm text-destructive">
            {timelineBudgetErrors.monthlySubscription.message}
          </p>
        )}
      </div>

      {/* Helpful note */}
      <div className="p-4 rounded-lg bg-muted/50 border border-muted">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Note:</strong> These are estimates to help us understand your expectations.
          Final pricing will be provided after our discovery call based on your specific needs.
        </p>
      </div>
    </div>
  );
}
