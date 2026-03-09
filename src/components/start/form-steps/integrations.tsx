'use client';

import { UseFormReturn } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { QuestionnaireFormData } from '@/lib/validations';
import {
  ACCOUNTING_OPTIONS,
  PAYMENT_PROCESSING_OPTIONS,
  EMAIL_MARKETING_OPTIONS,
  COMMUNICATION_OPTIONS,
} from '@/types/questionnaire';
import { cn } from '@/lib/utils';
import { Check, Calculator, CreditCard, Mail, MessageSquare } from 'lucide-react';

interface IntegrationsProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

type IntegrationField = 'accounting' | 'paymentProcessing' | 'emailMarketing' | 'communication';
type OtherField = 'accountingOther' | 'paymentProcessingOther' | 'emailMarketingOther' | 'communicationOther';

interface IntegrationOption {
  value: string;
  label: string;
  recommended?: boolean;
}

export function Integrations({ form }: IntegrationsProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const watchedIntegrations = watch('integrations');
  const integrationsErrors = errors.integrations;

  const toggleIntegration = (
    field: IntegrationField,
    value: string
  ) => {
    const currentValues = watchedIntegrations?.[field] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setValue(`integrations.${field}`, newValues, { shouldValidate: true });
  };

  const IntegrationSection = ({
    title,
    icon: Icon,
    options,
    field,
    otherField,
    selectedValues,
    helperText,
  }: {
    title: string;
    icon: typeof Calculator;
    options: IntegrationOption[];
    field: IntegrationField;
    otherField: OtherField;
    selectedValues: string[];
    helperText?: string;
  }) => {
    const showOtherInput = selectedValues.includes('other');
    const otherError = integrationsErrors?.[otherField];

    return (
      <div className="space-y-3 p-4 rounded-xl border bg-card">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10">
            <Icon className="w-4 h-4 text-primary" />
          </div>
          <Label className="text-base font-medium">{title}</Label>
        </div>
        {helperText && (
          <p className="text-sm text-muted-foreground">{helperText}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {options.map((option) => {
            const isSelected = selectedValues.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => toggleIntegration(field, option.value)}
                className={cn(
                  'relative flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all',
                  isSelected
                    ? 'bg-primary/10 border-primary text-foreground'
                    : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                )}
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors',
                    isSelected
                      ? 'bg-primary border-primary'
                      : 'border-muted-foreground/30'
                  )}
                >
                  {isSelected && (
                    <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />
                  )}
                </div>
                {option.label}
                {option.recommended && (
                  <span
                    className={cn(
                      'absolute -top-2 -right-1 text-[10px] px-1.5 py-0.5 rounded-full whitespace-nowrap',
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
        {showOtherInput && (
          <div className="pt-2">
            <Input
              placeholder={`Specify your other ${title.toLowerCase()}...`}
              {...register(`integrations.${otherField}`)}
              className={cn(
                otherError && 'border-destructive'
              )}
            />
            {otherError && (
              <p className="text-sm text-destructive mt-1">
                {otherError.message}
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Integrations</h2>
        <p className="text-muted-foreground">
          Let us know what tools you&apos;re currently using so we can plan for seamless integrations.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <IntegrationSection
          title="Accounting Software"
          icon={Calculator}
          options={ACCOUNTING_OPTIONS}
          field="accounting"
          otherField="accountingOther"
          selectedValues={watchedIntegrations?.accounting || []}
        />

        <IntegrationSection
          title="Payment Processing"
          icon={CreditCard}
          options={PAYMENT_PROCESSING_OPTIONS}
          field="paymentProcessing"
          otherField="paymentProcessingOther"
          selectedValues={watchedIntegrations?.paymentProcessing || []}
          helperText="Stripe is recommended for best integration"
        />

        <IntegrationSection
          title="Email Marketing"
          icon={Mail}
          options={EMAIL_MARKETING_OPTIONS}
          field="emailMarketing"
          otherField="emailMarketingOther"
          selectedValues={watchedIntegrations?.emailMarketing || []}
        />

        <IntegrationSection
          title="Communication Tools"
          icon={MessageSquare}
          options={COMMUNICATION_OPTIONS}
          field="communication"
          otherField="communicationOther"
          selectedValues={watchedIntegrations?.communication || []}
        />
      </div>

      {/* Other Tools */}
      <div className="space-y-2 pt-4 border-t">
        <Label htmlFor="otherTools">Other Tools</Label>
        <p className="text-sm text-muted-foreground">
          Any other software we should integrate with?
        </p>
        <Textarea
          id="otherTools"
          placeholder="List any other tools you use that should connect to your new platform..."
          rows={3}
          {...register('integrations.otherTools')}
        />
      </div>
    </div>
  );
}
