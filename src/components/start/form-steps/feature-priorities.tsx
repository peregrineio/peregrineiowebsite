'use client';

import { UseFormReturn } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { QuestionnaireFormData } from '@/lib/validations';
import {
  CRM_FEATURE_OPTIONS,
  PORTAL_FEATURE_OPTIONS,
  WEBSITE_FEATURE_OPTIONS,
} from '@/types/questionnaire';
import { cn } from '@/lib/utils';
import { Check, BarChart3, Lock, Globe } from 'lucide-react';

interface FeaturePrioritiesProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

export function FeaturePriorities({ form }: FeaturePrioritiesProps) {
  const {
    formState: { errors },
    setValue,
    watch,
  } = form;

  const featurePrioritiesErrors = errors.featurePriorities;
  const watchedFeatures = watch('featurePriorities');
  const watchedPlatforms = watch('platformNeeds.platforms') || [];

  const onlyNotSureSelected =
    watchedPlatforms.length === 1 && watchedPlatforms.includes('not-sure');
  const showCRM =
    watchedPlatforms.includes('operations-crm') ||
    (watchedPlatforms.includes('not-sure') && !onlyNotSureSelected);
  const showPortal =
    watchedPlatforms.includes('customer-portal') ||
    (watchedPlatforms.includes('not-sure') && !onlyNotSureSelected);
  const showWebsite =
    watchedPlatforms.includes('marketing-website') ||
    (watchedPlatforms.includes('not-sure') && !onlyNotSureSelected);

  const toggleFeature = (
    field: 'crmFeatures' | 'portalFeatures' | 'websiteFeatures',
    value: string
  ) => {
    const currentValues = watchedFeatures?.[field] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setValue(`featurePriorities.${field}`, newValues, { shouldValidate: true });
  };

  const FeatureSection = ({
    title,
    icon: Icon,
    options,
    field,
    selectedValues,
  }: {
    title: string;
    icon: typeof BarChart3;
    options: { value: string; label: string }[];
    field: 'crmFeatures' | 'portalFeatures' | 'websiteFeatures';
    selectedValues: string[];
  }) => (
    <div className="space-y-4 p-5 rounded-xl border bg-card">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const isSelected = selectedValues.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => toggleFeature(field, option.value)}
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
                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />
                )}
              </div>
              <span className="font-medium">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  // If only "Not sure" selected, show a helpful message
  if (onlyNotSureSelected) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">Feature Priorities</h2>
          <p className="text-muted-foreground">
            Select the features that matter most to your business.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-primary/20 bg-primary/5 text-center">
          <div className="max-w-md mx-auto space-y-3">
            <p className="text-foreground font-medium">
              No worries! We&apos;ll help you identify the right features during our discovery call.
            </p>
            <p className="text-sm text-muted-foreground">
              Our team will guide you through the options and recommend the best solutions for your business needs.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // If no platforms selected, show a helpful message
  if (!showCRM && !showPortal && !showWebsite) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">Feature Priorities</h2>
          <p className="text-muted-foreground">
            Select the features that matter most to your business.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-dashed text-center">
          <p className="text-muted-foreground">
            Please go back and select at least one platform to see available features.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Feature Priorities</h2>
        <p className="text-muted-foreground">
          Select the features that matter most to your business. This helps us prioritize what to build first.
        </p>
      </div>

      <div className="space-y-6">
        {showCRM && (
          <FeatureSection
            title="Which CRM features are most important to you?"
            icon={BarChart3}
            options={CRM_FEATURE_OPTIONS}
            field="crmFeatures"
            selectedValues={watchedFeatures?.crmFeatures || []}
          />
        )}

        {showPortal && (
          <FeatureSection
            title="Which Portal features are most important to you?"
            icon={Lock}
            options={PORTAL_FEATURE_OPTIONS}
            field="portalFeatures"
            selectedValues={watchedFeatures?.portalFeatures || []}
          />
        )}

        {showWebsite && (
          <FeatureSection
            title="Which Website features are most important to you?"
            icon={Globe}
            options={WEBSITE_FEATURE_OPTIONS}
            field="websiteFeatures"
            selectedValues={watchedFeatures?.websiteFeatures || []}
          />
        )}
      </div>

      {/* Error display - though this step has no required fields */}
      {featurePrioritiesErrors && (
        <p className="text-sm text-destructive">
          Please select at least some features for your platforms.
        </p>
      )}
    </div>
  );
}
