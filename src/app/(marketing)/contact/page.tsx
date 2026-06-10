import { Metadata } from 'next';
import { Suspense } from 'react';
import { Check } from 'lucide-react';
import { ContactForm } from '@/components/contact/form';

export const metadata: Metadata = {
  title: 'Start a Project',
  description:
    'Tell us about your operation. We respond within 48 business hours — a real engineer or strategist, never a bot.',
  alternates: { canonical: 'https://peregrineio.com/contact' },
};

const trustSignals = [
  'Free 30-minute scoping call',
  'No spam, no drip sequences',
  'Reply from a real engineer or strategist — never a bot',
];

export default function ContactPage() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] bg-[#FAF6EE]">
        {/* Left intro — cream surface */}
        <div className="bg-[#F4EFE0] px-6 sm:px-10 lg:px-14 py-16 lg:py-24 border-r border-[#D8D2C2]">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-eyebrow text-[#C2410C]">§ START A PROJECT</span>
            <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          </div>

          <h1 className="text-display-l text-[#1A1B1E]">Tell us about your operation.</h1>

          <p className="mt-6 text-body-l text-[#4A4B4F]">
            We respond within <span className="text-[#1A1B1E] font-semibold num-mono">48 business hours</span>. No drip sequences, no chatbots.
            Just a real engineer or strategist reading what you wrote.
          </p>

          <ul className="mt-8 space-y-3">
            {trustSignals.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-[#1A1B1E] text-[15px]">
                <Check className="w-4 h-4 mt-1 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-10 pt-8 border-t border-[#D8D2C2] grid grid-cols-1 gap-5">
            <div>
              <dt className="text-eyebrow text-[#C2410C]">§ EMAIL</dt>
              <dd className="mt-2">
                <a
                  href="mailto:admin@peregrineio.com"
                  className="link-amber text-[#1A1B1E] font-semibold text-[15px] min-h-0 min-w-0"
                >
                  admin@peregrineio.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow text-[#C2410C]">§ PHONE</dt>
              <dd className="mt-2">
                <a
                  href="tel:+18325260300"
                  className="link-amber num-mono text-[#1A1B1E] font-semibold text-[15px] min-h-0 min-w-0"
                >
                  832.526.0300
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow text-[#C2410C]">§ OFFICES</dt>
              <dd className="mt-2 text-[15px] text-[#1A1B1E]">Aurora, CO &nbsp;·&nbsp; Houston, TX</dd>
              <dd className="mt-1 text-spec-s text-[#6B6C70]">MON–FRI · 9:00–18:00 LOCAL</dd>
            </div>
          </dl>
        </div>

        {/* Right form */}
        <div className="bg-[#FAF6EE] px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
          <Suspense fallback={<div className="text-[#6B6C70] text-spec">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>

      {/* In-person strip */}
      <section className="bg-[#F4EFE0] border-t border-[#D8D2C2] !py-10">
        <div className="container text-center">
          <p className="text-[15px] text-[#1A1B1E]">
            Prefer to talk in person? Coffee in Aurora or Houston —{' '}
            <a
              href="mailto:admin@peregrineio.com"
              className="link-amber text-[#1A1B1E] font-semibold min-h-0 min-w-0"
            >
              email us
            </a>{' '}
            to set it up.
          </p>
        </div>
      </section>
    </>
  );
}
