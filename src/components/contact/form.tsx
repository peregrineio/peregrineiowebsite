'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TCPAConsent } from '@/components/compliance/tcpa-consent';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';

const industries = [
  { value: 'carpet-floor-care', label: 'Carpet & Floor Care' },
  { value: 'lawn-landscape', label: 'Lawn & Landscape' },
  { value: 'hvac', label: 'HVAC' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'tax-accounting', label: 'Tax / Accounting' },
  { value: 'other', label: 'Other' },
];

const budgets = [
  { value: 'under-5k', label: 'Under $5K setup' },
  { value: '5k-15k', label: '$5K – $15K' },
  { value: '15k-50k', label: '$15K – $50K' },
  { value: '50k-plus', label: '$50K+' },
  { value: 'not-sure', label: 'Not sure yet' },
];

const tierLabel: Record<string, string> = {
  ops: 'Operations platform engagement',
  portal: 'Client portal engagement',
  marketing: 'Marketing system engagement',
  custom: 'Custom full-stack engagement',
};

const fieldClass =
  'w-full rounded-md border border-[#D8D2C2] bg-[#FAF6EE] px-4 py-3 text-[#1A1B1E] text-[15px] transition-colors placeholder:text-[#6B6C70] focus:border-[#F59E0B] focus:outline-none focus:ring-4 focus:ring-[#F59E0B]/15';

const labelClass = 'block text-eyebrow text-[#C2410C] mb-2';
const errorClass = 'mt-1 text-spec-s text-[#B91C1C]';
const helperClass = 'mt-1 text-spec-s text-[#6B6C70]';

export function ContactForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tierParam = searchParams?.get('tier') ?? undefined;
  const tierLabelText = tierParam ? tierLabel[tierParam] : undefined;

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      businessName: '',
      industry: '',
      budgetRange: '',
      message: '',
      tcpaConsent: false,
      tier: tierParam,
    },
  });

  const tcpaValue = form.watch('tcpaConsent');

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: 'Submission failed' }));
        throw new Error(body.error ?? 'Submission failed');
      }
      router.push('/contact/thank-you');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed');
      setSubmitting(false);
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {tierLabelText && (
        <div className="bg-[#F4EFE0] border border-[#D8D2C2] border-l-[3px] border-l-[#F59E0B] rounded-md px-4 py-3 text-[#1A1B1E] text-[14px]">
          <span className="text-eyebrow text-[#C2410C]">§ SELECTED &nbsp;·&nbsp; </span>
          <strong>{tierLabelText}</strong>
        </div>
      )}

      <div>
        <label htmlFor="name" className={labelClass}>
          § YOUR NAME <span className="text-[#B91C1C]">*</span>
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className={fieldClass}
          aria-invalid={form.formState.errors.name ? true : undefined}
          {...form.register('name')}
        />
        {form.formState.errors.name && (
          <p className={errorClass}>{form.formState.errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          § WORK EMAIL <span className="text-[#B91C1C]">*</span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={fieldClass}
          aria-invalid={form.formState.errors.email ? true : undefined}
          {...form.register('email')}
        />
        {form.formState.errors.email && (
          <p className={errorClass}>{form.formState.errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          § PHONE <span className="text-[#6B6C70] font-normal">(OPTIONAL)</span>
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          className={fieldClass}
          {...form.register('phone')}
        />
        <p className={helperClass}>ONLY IF YOU&rsquo;D PREFER A CALL BACK INSTEAD OF EMAIL</p>
      </div>

      <div>
        <label htmlFor="businessName" className={labelClass}>
          § BUSINESS NAME <span className="text-[#B91C1C]">*</span>
        </label>
        <input
          id="businessName"
          type="text"
          autoComplete="organization"
          className={fieldClass}
          aria-invalid={form.formState.errors.businessName ? true : undefined}
          {...form.register('businessName')}
        />
        {form.formState.errors.businessName && (
          <p className={errorClass}>{form.formState.errors.businessName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="industry" className={labelClass}>
          § WHAT&rsquo;S YOUR BUSINESS? <span className="text-[#B91C1C]">*</span>
        </label>
        <Controller
          control={form.control}
          name="industry"
          render={({ field }) => (
            <Select value={field.value || undefined} onValueChange={(v) => field.onChange(v ?? '')}>
              <SelectTrigger
                id="industry"
                className="w-full h-12 rounded-md border-[#D8D2C2] bg-[#FAF6EE] text-[#1A1B1E] text-[15px] focus-visible:border-[#F59E0B] focus-visible:ring-[#F59E0B]/15 [&_svg]:text-[#F59E0B]"
                aria-invalid={form.formState.errors.industry ? true : undefined}
              >
                <SelectValue placeholder="Select your industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {form.formState.errors.industry && (
          <p className={errorClass}>{form.formState.errors.industry.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="budgetRange" className={labelClass}>
          § BUDGET RANGE <span className="text-[#B91C1C]">*</span>
        </label>
        <Controller
          control={form.control}
          name="budgetRange"
          render={({ field }) => (
            <Select value={field.value || undefined} onValueChange={(v) => field.onChange(v ?? '')}>
              <SelectTrigger
                id="budgetRange"
                className="w-full h-12 rounded-md border-[#D8D2C2] bg-[#FAF6EE] text-[#1A1B1E] text-[15px] focus-visible:border-[#F59E0B] focus-visible:ring-[#F59E0B]/15 [&_svg]:text-[#F59E0B]"
                aria-invalid={form.formState.errors.budgetRange ? true : undefined}
              >
                <SelectValue placeholder="Select a budget range" />
              </SelectTrigger>
              <SelectContent>
                {budgets.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {form.formState.errors.budgetRange && (
          <p className={errorClass}>{form.formState.errors.budgetRange.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          § TELL US ABOUT YOUR OPERATION <span className="text-[#B91C1C]">*</span>
        </label>
        <textarea
          id="message"
          rows={6}
          className={fieldClass + ' resize-y'}
          placeholder="What software/tools are you using today? What's broken? What would 'better' look like?"
          aria-invalid={form.formState.errors.message ? true : undefined}
          {...form.register('message')}
        />
        {form.formState.errors.message && (
          <p className={errorClass}>{form.formState.errors.message.message}</p>
        )}
      </div>

      <Controller
        control={form.control}
        name="tcpaConsent"
        render={({ field }) => (
          <TCPAConsent
            id="tcpa-consent"
            checked={field.value}
            onChange={field.onChange}
            error={form.formState.errors.tcpaConsent?.message}
          />
        )}
      />

      <input type="hidden" {...form.register('tier')} />

      {submitError && (
        <div role="alert" className="bg-[#FEE2E2] border border-[#B91C1C]/30 text-[#B91C1C] rounded-md px-4 py-3 text-sm">
          {submitError}
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={!tcpaValue || submitting}
          title={!tcpaValue ? 'Please accept the communications consent above' : undefined}
          aria-disabled={!tcpaValue || submitting}
          className={[
            'inline-flex items-center justify-center w-full sm:w-auto h-14 px-8 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2',
            (!tcpaValue || submitting) && 'opacity-50 cursor-not-allowed hover:bg-[#F59E0B]',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>Send my project inquiry →</>
          )}
        </button>
        <p className="mt-4 text-spec-s text-[#6B6C70]">
          SUBMITTING ACKNOWLEDGES YOU&rsquo;VE READ OUR{' '}
          <a
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0"
          >
            PRIVACY POLICY
          </a>{' '}
          AND{' '}
          <a
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0"
          >
            TERMS OF SERVICE
          </a>
        </p>
      </div>
    </form>
  );
}
