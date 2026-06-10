'use client';

import { Check } from 'lucide-react';

interface TCPAConsentProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export function TCPAConsent({ id = 'tcpa-consent', checked, onChange, error }: TCPAConsentProps) {
  return (
    <div
      className={[
        'bg-[#F4EFE0] rounded-lg p-6 border border-[#D8D2C2] border-l-[3px]',
        error ? 'border-l-[#B91C1C]' : 'border-l-[#F59E0B]',
      ].join(' ')}
    >
      <label htmlFor={id} className="flex items-start gap-3 cursor-pointer">
        {/* Visually styled checkbox */}
        <span className="relative inline-flex items-center justify-center mt-0.5 shrink-0">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-helper${error ? ` ${id}-error` : ''}`}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={[
              'block w-5 h-5 rounded border-2 transition-colors',
              checked ? 'bg-[#F59E0B] border-[#F59E0B]' : 'bg-[#FAF6EE] border-[#D8D2C2]',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-[#F59E0B] peer-focus-visible:ring-offset-2',
            ].join(' ')}
          />
          {checked && (
            <Check
              className="absolute w-3.5 h-3.5 text-[#1A1B1E] pointer-events-none"
              aria-hidden="true"
              strokeWidth={3}
            />
          )}
        </span>

        <span className="text-[#1A1B1E] text-[14px] leading-relaxed">
          I agree to receive communications from Peregrine IO, including emails and SMS messages
          related to my project inquiry. Message and data rates may apply. I can opt out at any
          time by replying STOP or following unsubscribe links. My contact information will be
          handled per Peregrine IO&rsquo;s{' '}
          <a
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C2410C] underline underline-offset-2 hover:text-[#9A3412] min-h-0 min-w-0"
          >
            Privacy Policy
          </a>
          .
        </span>
      </label>

      <p id={`${id}-helper`} className="text-spec-s text-[#6B6C70] mt-3 ml-8">
        REQUIRED · WE CAN&rsquo;T REACH OUT UNLESS YOU OPT IN HERE
      </p>

      {error && (
        <p id={`${id}-error`} role="alert" className="text-spec-s text-[#B91C1C] mt-2 ml-8">
          {error}
        </p>
      )}
    </div>
  );
}
