'use client';

import { UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { QuestionnaireFormData } from '@/lib/validations';
import {
  INDUSTRY_OPTIONS,
  TEAM_SIZE_OPTIONS,
  ANNUAL_REVENUE_OPTIONS,
} from '@/types/questionnaire';
import { cn } from '@/lib/utils';

interface BusinessBasicsProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

export function BusinessBasics({ form }: BusinessBasicsProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const businessBasicsErrors = errors.businessBasics;
  const watchedValues = watch('businessBasics');

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Business Basics</h2>
        <p className="text-muted-foreground">Tell us about your company so we can better understand your needs.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Company Name */}
        <div className="space-y-2">
          <Label htmlFor="companyName">
            Company Name <span className="text-destructive" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </Label>
          <Input
            id="companyName"
            placeholder="Your company name"
            {...register('businessBasics.companyName')}
            aria-invalid={!!businessBasicsErrors?.companyName}
            aria-describedby={businessBasicsErrors?.companyName ? 'companyName-error' : undefined}
            aria-required="true"
            className={cn(
              businessBasicsErrors?.companyName && 'border-destructive'
            )}
          />
          {businessBasicsErrors?.companyName && (
            <p id="companyName-error" role="alert" className="text-sm text-destructive">
              {businessBasicsErrors.companyName.message}
            </p>
          )}
        </div>

        {/* Industry */}
        <div className="space-y-2">
          <Label htmlFor="industry">
            Industry <span className="text-destructive" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </Label>
          <Select
            value={watchedValues?.industry || ''}
            onValueChange={(value) => {
              setValue('businessBasics.industry', value, { shouldValidate: true });
              // Clear otherIndustry if not selecting "other"
              if (value !== 'other') {
                setValue('businessBasics.otherIndustry', '', { shouldValidate: false });
              }
            }}
          >
            <SelectTrigger
              id="industry"
              aria-required="true"
              aria-invalid={!!businessBasicsErrors?.industry}
              aria-describedby={businessBasicsErrors?.industry ? 'industry-error' : undefined}
              className={cn(
                'w-full',
                businessBasicsErrors?.industry && 'border-destructive'
              )}
            >
              <SelectValue placeholder="Select your industry" />
            </SelectTrigger>
            <SelectContent>
              {INDUSTRY_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {businessBasicsErrors?.industry && (
            <p id="industry-error" role="alert" className="text-sm text-destructive">
              {businessBasicsErrors.industry.message}
            </p>
          )}
          {/* Other Industry Text Input */}
          {watchedValues?.industry === 'other' && (
            <div className="pt-2">
              <Label htmlFor="otherIndustry" className="sr-only">Specify your industry</Label>
              <Input
                id="otherIndustry"
                placeholder="Please specify your industry"
                {...register('businessBasics.otherIndustry')}
                aria-invalid={!!businessBasicsErrors?.otherIndustry}
                aria-describedby={businessBasicsErrors?.otherIndustry ? 'otherIndustry-error' : undefined}
                className={cn(
                  businessBasicsErrors?.otherIndustry && 'border-destructive'
                )}
              />
              {businessBasicsErrors?.otherIndustry && (
                <p id="otherIndustry-error" role="alert" className="text-sm text-destructive">
                  {businessBasicsErrors.otherIndustry.message}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Team Size */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium leading-none">
            Team Size <span className="text-destructive" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-required="true">
            {TEAM_SIZE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={watchedValues?.teamSize === option.value}
                onClick={() => setValue('businessBasics.teamSize', option.value, { shouldValidate: true })}
                className={cn(
                  'px-4 py-2 rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  watchedValues?.teamSize === option.value
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          {businessBasicsErrors?.teamSize && (
            <p role="alert" className="text-sm text-destructive">
              {businessBasicsErrors.teamSize.message}
            </p>
          )}
        </fieldset>

        {/* Annual Revenue */}
        <div className="space-y-2">
          <Label htmlFor="annualRevenue">
            Current Revenue (Annual) <span className="text-destructive" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </Label>
          <Select
            value={watchedValues?.annualRevenue || ''}
            onValueChange={(value) => setValue('businessBasics.annualRevenue', value, { shouldValidate: true })}
          >
            <SelectTrigger
              id="annualRevenue"
              aria-required="true"
              aria-invalid={!!businessBasicsErrors?.annualRevenue}
              aria-describedby={businessBasicsErrors?.annualRevenue ? 'annualRevenue-error' : undefined}
              className={cn(
                'w-full',
                businessBasicsErrors?.annualRevenue && 'border-destructive'
              )}
            >
              <SelectValue placeholder="Select revenue range" />
            </SelectTrigger>
            <SelectContent>
              {ANNUAL_REVENUE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {businessBasicsErrors?.annualRevenue && (
            <p id="annualRevenue-error" role="alert" className="text-sm text-destructive">
              {businessBasicsErrors.annualRevenue.message}
            </p>
          )}
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location">
            Location <span className="text-destructive" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </Label>
          <Input
            id="location"
            placeholder="City, State"
            {...register('businessBasics.location')}
            aria-invalid={!!businessBasicsErrors?.location}
            aria-describedby={businessBasicsErrors?.location ? 'location-error' : undefined}
            aria-required="true"
            className={cn(
              businessBasicsErrors?.location && 'border-destructive'
            )}
          />
          {businessBasicsErrors?.location && (
            <p id="location-error" role="alert" className="text-sm text-destructive">
              {businessBasicsErrors.location.message}
            </p>
          )}
        </div>

        {/* Website URL */}
        <div className="space-y-2">
          <Label htmlFor="websiteUrl">Website (if you have one)</Label>
          <Input
            id="websiteUrl"
            type="url"
            placeholder="https://yourwebsite.com"
            {...register('businessBasics.websiteUrl')}
            aria-invalid={!!businessBasicsErrors?.websiteUrl}
            aria-describedby={businessBasicsErrors?.websiteUrl ? 'websiteUrl-error' : undefined}
            className={cn(
              businessBasicsErrors?.websiteUrl && 'border-destructive'
            )}
          />
          {businessBasicsErrors?.websiteUrl && (
            <p id="websiteUrl-error" role="alert" className="text-sm text-destructive">
              {businessBasicsErrors.websiteUrl.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
