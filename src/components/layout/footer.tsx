import Link from 'next/link';
import { Mail } from 'lucide-react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const productLinks: FooterLink[] = [
  { label: 'Platform', href: '/platform' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Process', href: '/process' },
  { label: 'Case Study', href: '/work' },
];

const companyLinks: FooterLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Start Project', href: '/start' },
  { label: 'Blog', href: '/blog' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-100 border-t border-[#F59E0B]/20" role="contentinfo">
      {/* Main Footer Content */}
      <div className="container py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16">
          {/* Company Section */}
          <div className="flex flex-col gap-4 pr-4 border-r border-[#F59E0B]/20 md:border-r">
            <h3 className="font-bold text-lg text-white">Peregrine IO</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Complete platform solutions for service-based businesses. CRM, Portal, and Website—built in 8-12 weeks.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Custom software you own. No vendor lock-in. No surprises.
            </p>
          </div>

          {/* Product Section */}
          <div className="flex flex-col gap-4">
            <h4 id="footer-product-heading" className="font-bold text-[#F59E0B] mb-2">Product</h4>
            <nav aria-labelledby="footer-product-heading" className="flex flex-col gap-3">
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-[#F59E0B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-sm px-2 py-1 -mx-2"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company Section */}
          <div className="flex flex-col gap-4">
            <h4 id="footer-company-heading" className="font-bold text-[#F59E0B] mb-2">Company</h4>
            <nav aria-labelledby="footer-company-heading" className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-[#F59E0B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-sm px-2 py-1 -mx-2"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-[#F59E0B] mb-2">Contact</h4>
            <a
              href="mailto:contact@peregrineio.com"
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#F59E0B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-sm px-2 py-1 -mx-2 w-fit"
              aria-label="Email us at contact@peregrineio.com"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              contact@peregrineio.com
            </a>
            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              Have a project in mind? Let&apos;s talk about how we can help.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#F59E0B]/20">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            {/* Copyright */}
            <p>© {currentYear} Peregrine IO. All rights reserved.</p>

            {/* Links */}
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-gray-500 hover:text-[#F59E0B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-sm px-2 py-1 -mx-2"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 hover:text-[#F59E0B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded-sm px-2 py-1 -mx-2"
              >
                Terms of Service
              </Link>
            </div>

            {/* Built With */}
            <p className="text-gray-600">Built with Next.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
