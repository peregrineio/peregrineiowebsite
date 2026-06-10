import Link from 'next/link';
import { BackButton } from '@/components/ui/back-button';
import { FileQuestion, Home, ArrowRight } from 'lucide-react';

const popularPages = [
  { name: 'Services & Pricing', href: '/services', description: 'Pick a tier' },
  { name: 'Case Studies', href: '/case-studies', description: 'Real work' },
  { name: 'About', href: '/about', description: 'Who we are' },
  { name: 'Resources', href: '/resources', description: 'One post per week' },
  { name: 'Start a Project', href: '/contact', description: 'Send a note' },
];

export const metadata = {
  title: '404 — Page Not Found | Peregrine IO',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-[#FAF6EE]">
      <div className="text-center max-w-2xl w-full">
        {/* 404 icon */}
        <div className="mx-auto w-20 h-20 bg-[#F4EFE0] border border-[#D8D2C2] rounded-full flex items-center justify-center mb-6">
          <FileQuestion className="w-10 h-10 text-[#F59E0B]" aria-hidden="true" />
        </div>

        <p className="num-mono text-[#C2410C] font-bold text-[64px] leading-none">404</p>

        <p className="text-eyebrow text-[#C2410C] mt-4">§ PAGE NOT FOUND</p>

        <h1 className="text-display-l text-[#1A1B1E] mt-4">This file doesn&rsquo;t exist.</h1>

        <p className="mt-6 text-body-l text-[#4A4B4F] max-w-md mx-auto">
          The page you&rsquo;re looking for has been moved, retired, or never existed. Pick a route
          below.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center mb-16">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <Home className="w-4 h-4 mr-2" aria-hidden="true" />
            Go home
          </Link>
          <BackButton
            variant="outline"
            size="lg"
            fallbackHref="/"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#1A1B1E]/25 text-[#1A1B1E] font-semibold text-sm hover:bg-[#F4EFE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            Go back
          </BackButton>
        </div>

        {/* Popular pages — hairline grid */}
        <div className="text-left max-w-xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-eyebrow text-[#C2410C]">§ POPULAR PAGES</span>
            <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          </div>
          <div className="grid sm:grid-cols-2 gap-px bg-[#D8D2C2] border border-[#D8D2C2] rounded-lg overflow-hidden">
            {popularPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group bg-[#FAF6EE] hover:bg-[#F4EFE0] p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#1A1B1E] font-semibold text-[15px] group-hover:text-[#C2410C] transition-colors">
                      {page.name}
                    </p>
                    <p className="text-spec-s text-[#6B6C70] mt-1">
                      {page.description.toUpperCase()}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#6B6C70] group-hover:text-[#F59E0B] transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-10 text-spec-s text-[#6B6C70]">
          CAN&rsquo;T FIND WHAT YOU&rsquo;RE LOOKING FOR? EMAIL{' '}
          <a
            href="mailto:admin@peregrineio.com"
            className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0"
          >
            ADMIN@PEREGRINEIO.COM
          </a>
        </p>
      </div>
    </div>
  );
}
