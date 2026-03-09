'use client';

import { UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { QuestionnaireFormData } from '@/lib/validations';
import { CURRENT_TOOLS_OPTIONS, PAIN_POINTS_OPTIONS } from '@/types/questionnaire';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface CurrentSituationProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

export function CurrentSituation({ form }: CurrentSituationProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const currentSituationErrors = errors.currentSituation;
  const watchedValues = watch('currentSituation');

  const toggleArrayValue = (
    field: 'currentTools' | 'painPoints',
    value: string
  ) => {
    const currentValues = watchedValues?.[field] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setValue(`currentSituation.${field}`, newValues, { shouldValidate: true });
  };

  const hasOtherCurrentTools = watchedValues?.currentTools?.includes('other');
  const hasOtherPainPoints = watchedValues?.painPoints?.includes('other');

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Current Situation</h2>
        <p className="text-muted-foreground">Help us understand your current tools and challenges.</p>
      </div>

      {/* Current Setup */}
      <div className="space-y-3">
        <Label>
          How do you currently manage operations? <span className="text-destructive">*</span>
        </Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {CURRENT_TOOLS_OPTIONS.map((option) => {
            const isSelected = watchedValues?.currentTools?.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => toggleArrayValue('currentTools', option.value)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-all',
                  isSelected
                    ? 'bg-primary/10 border-primary text-foreground'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                <div
                  className={cn(
                    'w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors',
                    isSelected
                      ? 'bg-primary border-primary'
                      : 'border-muted-foreground/30'
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />}
                </div>
                <span className="font-medium">{option.label}</span>
              </button>
            );
          })}
        </div>
        {currentSituationErrors?.currentTools && (
          <p className="text-sm text-destructive">
            {currentSituationErrors.currentTools.message}
          </p>
        )}
        {/* Other Current Tools Text Input */}
        {hasOtherCurrentTools && (
          <div className="pt-2">
            <Input
              id="otherCurrentTools"
              placeholder="Please specify what tools you use"
              {...register('currentSituation.otherCurrentTools')}
              aria-invalid={!!currentSituationErrors?.otherCurrentTools}
              className={cn(
                currentSituationErrors?.otherCurrentTools && 'border-destructive'
              )}
            />
            {currentSituationErrors?.otherCurrentTools && (
              <p className="text-sm text-destructive">
                {currentSituationErrors.otherCurrentTools.message}
              </p>
            )}
          </div>
        )}
      </div>

      {/* What's Working */}
      <div className="space-y-2">
        <Label htmlFor="whatsWorking">What&apos;s working well? (optional)</Label>
        <p className="text-sm text-muted-foreground">Help us understand what you want to keep</p>
        <Textarea
          id="whatsWorking"
          placeholder="Tell us about the tools or processes that are working for you..."
          rows={3}
          {...register('currentSituation.whatsWorking')}
        />
      </div>

      {/* What's Not Working */}
      <div className="space-y-2">
        <Label htmlFor="whatsNotWorking">
          What&apos;s not working? <span className="text-destructive">*</span>
        </Label>
        <p className="text-sm text-muted-foreground">What problems are you trying to solve?</p>
        <Textarea
          id="whatsNotWorking"
          placeholder="Describe the challenges you're facing..."
          rows={4}
          {...register('currentSituation.whatsNotWorking')}
          aria-invalid={!!currentSituationErrors?.whatsNotWorking}
          className={cn(
            currentSituationErrors?.whatsNotWorking && 'border-destructive'
          )}
        />
        {currentSituationErrors?.whatsNotWorking && (
          <p className="text-sm text-destructive">
            {currentSituationErrors.whatsNotWorking.message}
          </p>
        )}
      </div>

      {/* Pain Points */}
      <div className="space-y-3">
        <Label>
          Biggest pain points <span className="text-destructive">*</span>
        </Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {PAIN_POINTS_OPTIONS.map((option) => {
            const isSelected = watchedValues?.painPoints?.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => toggleArrayValue('painPoints', option.value)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-all',
                  isSelected
                    ? 'bg-primary/10 border-primary text-foreground'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                <div
                  className={cn(
                    'w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors',
                    isSelected
                      ? 'bg-primary border-primary'
                      : 'border-muted-foreground/30'
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />}
                </div>
                <span className="font-medium">{option.label}</span>
              </button>
            );
          })}
        </div>
        {currentSituationErrors?.painPoints && (
          <p className="text-sm text-destructive">
            {currentSituationErrors.painPoints.message}
          </p>
        )}
        {/* Other Pain Points Text Input */}
        {hasOtherPainPoints && (
          <div className="pt-2">
            <Input
              id="otherPainPoints"
              placeholder="Please specify your other pain points"
              {...register('currentSituation.otherPainPoints')}
              aria-invalid={!!currentSituationErrors?.otherPainPoints}
              className={cn(
                currentSituationErrors?.otherPainPoints && 'border-destructive'
              )}
            />
            {currentSituationErrors?.otherPainPoints && (
              <p className="text-sm text-destructive">
                {currentSituationErrors.otherPainPoints.message}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
