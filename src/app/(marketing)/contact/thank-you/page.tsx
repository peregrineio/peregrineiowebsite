import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'We received your project inquiry.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://peregrineio.com/contact/thank-you' },
};

export default function ThankYouPage() {
  return (
    <section className="bg-[#FAF6EE]">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center py-16 md:py-24">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F4EFE0] border border-[#D8D2C2] text-[#F59E0B]">
            <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
          </div>

          <p className="text-eyebrow text-[#C2410C] mt-8">§ INQUIRY RECEIVED</p>

          <h1 className="text-display-l text-[#1A1B1E] mt-4">We got your inquiry.</h1>

          <p className="mt-6 text-body-l text-[#4A4B4F]">
            A real human at Peregrine will review your submission and reply within{' '}
            <span className="text-[#1A1B1E] font-semibold num-mono">48 business hours</span>. Check
            your email for a confirmation.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#1A1B1E]/25 text-[#1A1B1E] font-semibold text-sm hover:bg-[#F4EFE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Back to homepage
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              View our case studies →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
