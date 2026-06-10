'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { X, ExternalLink, Check } from 'lucide-react';
import {
  detectGPC,
  getConsent,
  setConsent,
  shouldShowBanner,
} from '@/lib/consent';

type Mode = 'hidden' | 'banner' | 'preferences';

const OPEN_EVENT = 'pio:open-cookie-preferences';

interface ToggleRowProps {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  locked?: boolean;
}

function ToggleRow({ title, description, checked, disabled, onChange, locked }: ToggleRowProps) {
  const handleClick = () => {
    if (disabled || locked) return;
    onChange?.(!checked);
  };
  return (
    <div className="flex items-start gap-4 py-4 border-b border-[#D8D2C2] last:border-b-0">
      <div className="flex-1">
        <p className="font-display text-[#1A1B1E]" style={{ fontWeight: 600, fontSize: '16px' }}>
          {title}
          {locked && (
            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded bg-[#F4EFE0] text-[#6B6C70] text-spec-s">
              Locked
            </span>
          )}
        </p>
        <p className="mt-1 text-[#4A4B4F] text-[13px] leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={`Toggle ${title}`}
        disabled={disabled || locked}
        onClick={handleClick}
        className={[
          'relative inline-flex items-center h-6 w-11 rounded-full transition-colors shrink-0 min-h-0 min-w-0',
          checked ? 'bg-[#F59E0B]' : 'bg-[#D8D2C2]',
          disabled || locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2',
        ].join(' ')}
      >
        <span
          aria-hidden="true"
          className={[
            'inline-block h-5 w-5 rounded-full bg-[#FAF6EE] shadow transition-transform',
            checked ? 'translate-x-5' : 'translate-x-0.5',
          ].join(' ')}
        />
      </button>
    </div>
  );
}

export function CookieConsent() {
  const [mode, setMode] = useState<Mode>('hidden');
  const [gpc, setGpc] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const gpcDetected = detectGPC();
    setGpc(gpcDetected);
    const stored = getConsent();
    if (stored) {
      setAnalytics(gpcDetected ? false : stored.analytics);
      setMarketing(gpcDetected ? false : stored.marketing);
    }
    setMode(shouldShowBanner() ? 'banner' : 'hidden');
  }, []);

  useEffect(() => {
    const openHandler = () => setMode('preferences');
    window.addEventListener(OPEN_EVENT, openHandler);
    return () => window.removeEventListener(OPEN_EVENT, openHandler);
  }, []);

  const handleAcceptAll = useCallback(() => {
    setConsent({ analytics: true, marketing: true });
    setAnalytics(true);
    setMarketing(true);
    setMode('hidden');
  }, []);

  const handleRejectAll = useCallback(() => {
    setConsent({ analytics: false, marketing: false });
    setAnalytics(false);
    setMarketing(false);
    setMode('hidden');
  }, []);

  const handleSave = useCallback(() => {
    setConsent({ analytics, marketing });
    setMode('hidden');
  }, [analytics, marketing]);

  const handleDoNotSell = useCallback(() => {
    setConsent({ analytics: false, marketing: false });
    setAnalytics(false);
    setMarketing(false);
    setMode('hidden');
  }, []);

  if (!mounted || mode === 'hidden') return null;

  if (mode === 'banner') {
    return (
      <div
        className="fixed bottom-0 left-0 right-0 z-50 bg-[#FAF6EE] border-t border-[#1A1B1E]/15 shadow-paper"
        role="dialog"
        aria-label="Cookie consent"
        aria-live="polite"
      >
        <div className="container py-4 md:py-5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-eyebrow text-[#C2410C]">§ Privacy</p>
            <p className="mt-2 text-[#1A1B1E] text-[14px] leading-relaxed max-w-3xl">
              We use only the cookies needed to run the site by default. Analytics and marketing
              cookies are off until you opt in. We honor Global Privacy Control.&nbsp;
              <Link
                href="/privacy#cookies"
                className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0"
              >
                Cookie details →
              </Link>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={handleRejectAll}
              className="inline-flex items-center justify-center h-10 px-4 rounded-md border border-[#1A1B1E]/20 text-[#1A1B1E] hover:bg-[#F4EFE0] text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Reject non-essential
            </button>
            <button
              type="button"
              onClick={() => setMode('preferences')}
              className="inline-flex items-center justify-center h-10 px-4 rounded-md border border-[#1A1B1E]/20 text-[#1A1B1E] hover:bg-[#F4EFE0] text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="inline-flex items-center justify-center h-10 px-4 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    );
  }

  // preferences mode — centered modal
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#1A1B1E]/40 backdrop-blur-sm p-0 md:p-6">
      <div
        className="w-full md:max-w-2xl bg-[#FAF6EE] border border-[#1A1B1E]/15 rounded-t-2xl md:rounded-2xl shadow-lift overflow-hidden"
        role="dialog"
        aria-label="Cookie preferences"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#D8D2C2]">
          <p className="text-eyebrow text-[#C2410C]">§ Cookie preferences</p>
          <button
            type="button"
            onClick={() => setMode('banner')}
            aria-label="Close cookie preferences"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#4A4B4F] hover:bg-[#F4EFE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-4 max-h-[60vh] overflow-y-auto">
          {gpc && (
            <div className="bg-[#CFFAFE]/60 border-l-[3px] border-[#06B6D4] rounded-md p-3 mb-4 flex items-start gap-3">
              <Check className="w-5 h-5 text-[#0891B2] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[#1A1B1E] text-[13px] leading-relaxed">
                  Global Privacy Control detected in your browser. Analytics and Marketing cookies
                  are off and locked for this session.
                </p>
                <a
                  href="https://globalprivacycontrol.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[#0891B2] hover:underline text-[12px] font-medium min-h-0 min-w-0"
                >
                  Learn about GPC
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          <ToggleRow
            title="Necessary"
            description="Required for the site to function — security, network routing, session integrity."
            checked={true}
            locked
          />
          <ToggleRow
            title="Analytics"
            description="Aggregate, non-identifying traffic and engagement metrics. Off by default."
            checked={analytics}
            onChange={setAnalytics}
            locked={gpc}
          />
          <ToggleRow
            title="Marketing"
            description="Ad measurement and re-targeting pixels. Off by default."
            checked={marketing}
            onChange={setMarketing}
            locked={gpc}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4 bg-[#F4EFE0] border-t border-[#D8D2C2]">
          <button
            type="button"
            onClick={handleDoNotSell}
            className="inline-flex items-center gap-1 text-[#06B6D4] hover:text-[#0891B2] text-[14px] font-medium min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm"
          >
            Do Not Sell or Share My Personal Information →
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center justify-center h-10 px-4 rounded-md border border-[#1A1B1E]/20 text-[#1A1B1E] hover:bg-[#FAF6EE] text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Save preferences
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="inline-flex items-center justify-center h-10 px-4 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function openCookiePreferences() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}
