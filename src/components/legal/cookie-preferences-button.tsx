'use client';

import { openCookiePreferences } from '@/components/compliance/cookie-consent';

export function ManageCookiesButton() {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
    >
      Manage cookie preferences
    </button>
  );
}
