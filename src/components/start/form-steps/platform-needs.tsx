'use client';

import { UseFormReturn } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { QuestionnaireFormData } from '@/lib/validations';
import { PLATFORM_OPTIONS } from '@/types/questionnaire';
import { cn } from '@/lib/utils';
import { Check, Database, Users, Globe, HelpCircle } from 'lucide-react';

interface PlatformNeedsProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

const PLATFORM_ICONS = {
  'operations-crm': Database,
  'customer-portal': Users,
  'marketing-website': Globe,
  'not-sure': HelpCircle,
};

export function PlatformNeeds({ form }: PlatformNeedsProps) {
  const {
    formState: { errors },
    setValue,
    watch,
  } = form;

  const platformNeedsErrors = errors.platformNeeds;
  const watchedValues = watch('platformNeeds');

  const togglePlatform = (value: string) => {
    const currentValues = watchedValues?.platforms || [];
    let newValues: string[];

    if (value === 'not-sure') {
      // If selecting "not sure", clear other selections
      newValues = currentValues.includes(value) ? [] : [value];
    } else {
      // If selecting a specific platform, remove "not sure" if present
      const filteredValues = currentValues.filter((v) => v !== 'not-sure');
      newValues = filteredValues.includes(value)
        ? filteredValues.filter((v) => v !== value)
        : [...filteredValues, value];
    }

    setValue('platformNeeds.platforms', newValues, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Platform Needs</h2>
        <p className="text-muted-foreground">
          Select the platforms you need. You can choose multiple options or let us help you decide.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <Label>
            Which platforms do you need? <span className="text-destructive">*</span>
          </Label>
          <p className="text-sm text-muted-foreground mt-1">Select all that apply</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PLATFORM_OPTIONS.map((platform) => {
            const isSelected = watchedValues?.platforms?.includes(platform.value);
            const Icon = PLATFORM_ICONS[platform.value as keyof typeof PLATFORM_ICONS];
            const isNotSure = platform.value === 'not-sure';

            return (
              <button
                key={platform.value}
                type="button"
                onClick={() => togglePlatform(platform.value)}
                className={cn(
                  'relative flex flex-col items-start gap-3 p-5 rounded-xl border text-left transition-all',
                  isSelected
                    ? 'bg-primary/5 border-primary shadow-sm'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted/50',
                  isNotSure && 'md:col-span-2'
                )}
              >
                {/* Selection indicator */}
                <div
                  className={cn(
                    'absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
                    isSelected
                      ? 'bg-primary border-primary'
                      : 'border-muted-foreground/30'
                  )}
                >
                  {isSelected && <Check className="w-4 h-4 text-primary-foreground" strokeWidth={3} />}
                </div>

                {/* Icon */}
                <div
                  className={cn(
                    'p-3 rounded-lg transition-colors',
                    isSelected ? 'bg-primary/10' : 'bg-muted'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-6 h-6 transition-colors',
                      isSelected ? 'text-primary' : 'text-muted-foreground'
                    )}
                  />
                </div>

                {/* Content */}
                <div className="space-y-2 pr-8">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-foreground">{platform.label}</h3>
                    {platform.badge && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                        {platform.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{platform.description}</p>

                  {/* Features - only show if there are features */}
                  {platform.features.length > 0 && (
                    <ul className="space-y-1 pt-2">
                      {platform.features.map((feature) => (
                        <li
                          key={feature}
                          className={cn(
                            'flex items-center gap-2 text-sm transition-colors',
                            isSelected ? 'text-foreground' : 'text-muted-foreground'
                          )}
                        >
                          <Check
                            className={cn(
                              'w-4 h-4 shrink-0',
                              isSelected ? 'text-primary' : 'text-muted-foreground/50'
                            )}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {platformNeedsErrors?.platforms && (
          <p className="text-sm text-destructive">
            {platformNeedsErrors.platforms.message}
          </p>
        )}
      </div>
    </div>
  );
}
