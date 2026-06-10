import { Check, AlertTriangle } from 'lucide-react';

export function CalloutCO({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg bg-[#FAF6EE] border border-[#D8D2C2] border-l-[3px] border-l-[#06B6D4] p-5 text-[#1A1B1E]">
      <p className="text-eyebrow text-[#06B6D4] mb-3">§ COLORADO RESIDENTS</p>
      <div className="text-[15px] leading-relaxed text-[#4A4B4F]">{children}</div>
    </div>
  );
}

export function CalloutTX({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg bg-[#F4EFE0] border border-[#D8D2C2] border-l-[3px] border-l-[#1A1B1E] p-5 text-[#1A1B1E]">
      <p className="text-eyebrow text-[#1A1B1E] mb-3">§ TEXAS RESIDENTS</p>
      <div className="text-[15px] leading-relaxed text-[#4A4B4F]">{children}</div>
    </div>
  );
}

export function CalloutGPC({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg bg-[#FAF6EE] border-2 border-[#06B6D4] p-5">
      <div className="flex items-start gap-3">
        <Check className="w-5 h-5 text-[#06B6D4] mt-0.5 shrink-0" aria-hidden="true" />
        <div className="flex-1">
          <p className="text-eyebrow text-[#06B6D4] mb-3">§ GLOBAL PRIVACY CONTROL</p>
          <div className="text-[15px] leading-relaxed text-[#1A1B1E]">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function CalloutLiability({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg bg-[#FAF6EE] border-2 border-[#F59E0B] p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
        <div className="flex-1 text-[#1A1B1E] uppercase font-semibold text-[14px] leading-relaxed tracking-wide">
          {children}
        </div>
      </div>
    </div>
  );
}
