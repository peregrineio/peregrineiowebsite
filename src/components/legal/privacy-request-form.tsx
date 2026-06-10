'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { PrivacyRequestData } from '@/lib/validations';

const requestTypes: { value: PrivacyRequestData['requestType']; label: string }[] = [
  { value: 'access', label: 'Access my data' },
  { value: 'correct', label: 'Correct my data' },
  { value: 'delete', label: 'Delete my data' },
  { value: 'port', label: 'Port my data' },
  { value: 'opt-out-sale', label: 'Opt out of data sales' },
  { value: 'opt-out-targeted-ads', label: 'Opt out of targeted advertising' },
];

const fieldClass =
  'w-full rounded-md border border-[#D8D2C2] bg-[#FAF6EE] px-4 py-3 text-[#1A1B1E] text-[15px] transition-colors placeholder:text-[#6B6C70] focus:border-[#F59E0B] focus:outline-none focus:ring-4 focus:ring-[#F59E0B]/15';

const labelClass = 'block text-eyebrow text-[#C2410C] mb-2';

interface SuccessState {
  deadline: '30 days' | '45 days';
  jurisdiction: 'CPA' | 'TDPSA' | 'state law';
}

export function PrivacyRequestForm() {
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState<PrivacyRequestData['requestType'] | ''>('');
  const [state, setState] = useState<PrivacyRequestData['state'] | ''>('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<SuccessState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !requestType || !state) {
      setError('Please complete the required fields above.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/privacy-request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, requestType, state, details }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: 'Submission failed' }));
        throw new Error(body.error ?? 'Submission failed');
      }
      const body = (await res.json()) as { responseDeadline: string };
      const deadline = body.responseDeadline === '30 days' ? '30 days' : '45 days';
      const jurisdiction = state === 'CO' ? 'CPA' : state === 'TX' ? 'TDPSA' : 'state law';
      setSuccess({ deadline, jurisdiction });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div
        className="rounded-lg border border-[#06B6D4] bg-[#CFFAFE]/40 p-6 text-[#1A1B1E]"
        role="status"
        aria-live="polite"
      >
        <p className="text-eyebrow text-[#06B6D4] mb-3">§ REQUEST RECEIVED</p>
        <h3 className="text-display-s text-[#1A1B1E]" style={{ fontSize: '20px' }}>
          Your request has been received.
        </h3>
        <p className="mt-3 text-body-s text-[#4A4B4F]">
          We will respond within{' '}
          <strong className="num-mono text-[#1A1B1E]">{success.deadline}</strong> per{' '}
          {success.jurisdiction} requirements. Keep an eye on your inbox for a verification step.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="pr-email" className={labelClass}>
          § EMAIL <span className="text-[#B91C1C]">*</span>
        </label>
        <input
          id="pr-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={fieldClass}
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="pr-type" className={labelClass}>
          § REQUEST TYPE <span className="text-[#B91C1C]">*</span>
        </label>
        <Select
          value={requestType || undefined}
          onValueChange={(v) => setRequestType((v ?? '') as typeof requestType)}
        >
          <SelectTrigger
            id="pr-type"
            className="w-full h-12 rounded-md border-[#D8D2C2] bg-[#FAF6EE] text-[#1A1B1E] text-[15px] focus-visible:border-[#F59E0B] focus-visible:ring-[#F59E0B]/15 [&_svg]:text-[#F59E0B]"
          >
            <SelectValue placeholder="Choose a request type" />
          </SelectTrigger>
          <SelectContent>
            {requestTypes.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label htmlFor="pr-state" className={labelClass}>
          § STATE <span className="text-[#B91C1C]">*</span>
        </label>
        <Select value={state || undefined} onValueChange={(v) => setState((v ?? '') as typeof state)}>
          <SelectTrigger
            id="pr-state"
            className="w-full h-12 rounded-md border-[#D8D2C2] bg-[#FAF6EE] text-[#1A1B1E] text-[15px] focus-visible:border-[#F59E0B] focus-visible:ring-[#F59E0B]/15 [&_svg]:text-[#F59E0B]"
          >
            <SelectValue placeholder="Select your state of residency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="CO">Colorado</SelectItem>
            <SelectItem value="TX">Texas</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label htmlFor="pr-details" className={labelClass}>
          § ADDITIONAL DETAILS <span className="text-[#6B6C70] font-normal">(OPTIONAL)</span>
        </label>
        <textarea
          id="pr-details"
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className={fieldClass + ' resize-y'}
          placeholder="Anything that helps us locate your data or verify your identity."
        />
      </div>

      {error && (
        <div role="alert" className="bg-[#FEE2E2] border border-[#B91C1C]/30 text-[#B91C1C] rounded-md px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-disabled={submitting}
        className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>Submit privacy request →</>
        )}
      </button>
    </form>
  );
}
