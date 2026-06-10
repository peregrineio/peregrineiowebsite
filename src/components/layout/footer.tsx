'use client';

import Link from 'next/link';
import { Linkedin, Github, Twitter } from 'lucide-react';
import { openCookiePreferences } from '@/components/compliance/cookie-consent';

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const servicesLinks: FooterLink[] = [
  { label: 'Operations Platforms', href: '/services' },
  { label: 'Client Portals', href: '/services' },
  { label: 'Marketing Systems', href: '/services' },
  { label: 'Integrations', href: '/services' },
];

const companyLinks: FooterLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
];

const complianceLinks: FooterLink[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Guarantee', href: '/guarantee' },
  { label: 'Accessibility', href: '/accessibility' },
];

const externalLinks: FooterLink[] = [
  { label: 'Ops Platform ↗', href: 'https://ops.peregrineio.com', external: true },
  { label: 'Client Portal ↗', href: 'https://portal.peregrineio.com', external: true },
];

function ColumnHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h4
      id={id}
      className="text-eyebrow text-[#C2410C]"
    >
      {children}
    </h4>
  );
}

function FooterAnchor({ link }: { link: FooterLink }) {
  const base =
    'group relative inline-flex items-center text-[14px] text-[#1A1B1E] hover:text-[#1A1B1E] transition-colors min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm w-fit';

  const inner = (
    <>
      {link.label}
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 left-0 h-[1.5px] bg-[#F59E0B] w-0 group-hover:w-full transition-all duration-180"
      />
    </>
  );

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={base}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={link.href} className={base}>
      {inner}
    </Link>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF6EE] text-[#1A1B1E] border-t border-[#D8D2C2]" role="contentinfo">
      <div className="container py-16 md:py-20">
        {/* Top: brand + 4-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Brand block — 4 cols */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="block w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span
                className="font-display text-[#1A1B1E]"
                style={{ fontWeight: 600, fontSize: '18px', letterSpacing: '0.06em' }}
              >
                PEREGRINE IO
              </span>
            </span>
            <p className="text-[14px] text-[#4A4B4F] leading-relaxed max-w-[280px]">
              Custom software for service-business operators. Built around how you actually work.
            </p>

            <div className="mt-2 flex flex-col gap-2 text-[14px] text-[#1A1B1E]">
              <a
                href="tel:+18325260300"
                className="num-mono text-[15px] hover:text-[#C2410C] transition-colors w-fit"
              >
                832.526.0300
              </a>
              <a
                href="mailto:admin@peregrineio.com"
                className="hover:text-[#C2410C] transition-colors w-fit"
              >
                admin@peregrineio.com
              </a>
            </div>

            <div className="mt-1 text-spec text-[#6B6C70] flex flex-col gap-1">
              <span>AURORA, CO &nbsp;·&nbsp; HOUSTON, TX</span>
              <span>MON–FRI &nbsp;·&nbsp; 9:00–18:00 LOCAL</span>
            </div>

            <div className="flex items-center gap-3 mt-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-[#4A4B4F] hover:text-[#F59E0B] transition-colors inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D8D2C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="text-[#4A4B4F] hover:text-[#F59E0B] transition-colors inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D8D2C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="text-[#4A4B4F] hover:text-[#F59E0B] transition-colors inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D8D2C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <ColumnHeading id="footer-services-heading">§ Services</ColumnHeading>
            <nav
              aria-labelledby="footer-services-heading"
              className="flex flex-col gap-3"
            >
              {servicesLinks.map((link) => (
                <FooterAnchor key={link.label} link={link} />
              ))}
            </nav>
          </div>

          {/* Company */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <ColumnHeading id="footer-company-heading">§ Company</ColumnHeading>
            <nav
              aria-labelledby="footer-company-heading"
              className="flex flex-col gap-3"
            >
              {companyLinks.map((link) => (
                <FooterAnchor key={link.label} link={link} />
              ))}
            </nav>
          </div>

          {/* Compliance */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <ColumnHeading id="footer-compliance-heading">§ Compliance</ColumnHeading>
            <nav
              aria-labelledby="footer-compliance-heading"
              className="flex flex-col gap-3"
            >
              {complianceLinks.map((link) => (
                <FooterAnchor key={link.label} link={link} />
              ))}
              <button
                type="button"
                onClick={openCookiePreferences}
                className="group relative inline-flex items-center text-left text-[14px] text-[#06B6D4] hover:text-[#0891B2] transition-colors min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm w-fit"
              >
                Your privacy controls ⚙
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-[1.5px] bg-[#06B6D4] w-0 group-hover:w-full transition-all duration-180"
                />
              </button>
            </nav>
          </div>

          {/* Bridge (the dark ops product) */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <ColumnHeading id="footer-bridge-heading">§ The Product</ColumnHeading>
            <nav
              aria-labelledby="footer-bridge-heading"
              className="flex flex-col gap-3"
            >
              {externalLinks.map((link) => (
                <FooterAnchor key={link.label} link={link} />
              ))}
            </nav>
            <p className="text-spec-s text-[#6B6C70] mt-1 leading-relaxed">
              The dark ops platform is the working tool we build for clients. Pricing varies by
              build.
            </p>
          </div>
        </div>

        {/* Hairline rule */}
        <div className="mt-14 border-t border-[#D8D2C2]" />

        {/* Bottom: colophon */}
        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-spec-s text-[#6B6C70]">
            © {currentYear.toString().padStart(4, '0')} &nbsp;PEREGRINE IO &nbsp;·&nbsp;
            AURORA · HOUSTON &nbsp;·&nbsp; ALL RIGHTS RESERVED
          </p>
          <p className="text-spec-s text-[#6B6C70]">
            CO REGISTRATION: PENDING &nbsp;·&nbsp; GPC HONORED
          </p>
        </div>
      </div>
    </footer>
  );
}
