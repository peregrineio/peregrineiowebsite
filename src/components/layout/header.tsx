'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { CTAEvents } from '@/lib/analytics';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleEscapeKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) setIsOpen(false);
    },
    [isOpen],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [handleEscapeKey]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-200',
        'bg-[#FAF6EE]/92 backdrop-blur-[8px]',
        isScrolled ? 'border-b border-[#D8D2C2]' : 'border-b border-transparent',
      )}
      role="banner"
    >
      <div className="container h-full">
        <div className="flex items-center justify-between h-full">
          {/* Wordmark — amber dot + Space Grotesk */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
            aria-label="Peregrine IO — Home"
          >
            <span
              aria-hidden="true"
              className="block w-2 h-2 rounded-full bg-[#F59E0B]"
            />
            <span
              className="font-display text-[#1A1B1E]"
              style={{ fontWeight: 600, fontSize: '18px', letterSpacing: '0.06em' }}
            >
              PEREGRINE IO
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => CTAEvents.navigationClicked(link.label, 'header')}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group relative text-[15px] font-medium transition-colors min-h-0 min-w-0 py-1',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm',
                    active ? 'text-[#1A1B1E]' : 'text-[#4A4B4F] hover:text-[#1A1B1E]',
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -bottom-1 left-0 h-[1.5px] bg-[#F59E0B] transition-all duration-200',
                      active ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA cluster */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://ops.peregrineio.com/login"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => CTAEvents.ctaClicked('Sign In', 'header')}
              className="group relative text-[15px] font-medium text-[#06B6D4] hover:text-[#0891B2] transition-colors py-1 px-1 min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm"
            >
              Sign In
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-1 right-1 h-[1.5px] bg-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              />
            </a>
            <Link
              href="/contact"
              onClick={() => CTAEvents.ctaClicked('Get Started', 'header')}
              className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 min-h-0 min-w-0"
            >
              Start a project →
            </Link>
          </div>

          {/* Mobile menu */}
          <div className="flex md:hidden items-center">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1A1B1E] hover:bg-[#F4EFE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                  aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={isOpen}
                  aria-controls="mobile-navigation"
                >
                  <Menu className="h-6 w-6" aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md bg-[#FAF6EE] border-l border-[#D8D2C2] p-0"
                aria-label="Mobile navigation menu"
              >
                <div className="flex items-center justify-between h-[72px] px-6 border-b border-[#D8D2C2]">
                  <span aria-hidden="true" className="flex items-center gap-2.5">
                    <span className="block w-2 h-2 rounded-full bg-[#F59E0B]" />
                    <span
                      className="font-display text-[#1A1B1E]"
                      style={{ fontWeight: 600, fontSize: '18px', letterSpacing: '0.06em' }}
                    >
                      PEREGRINE IO
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#1A1B1E] hover:bg-[#F4EFE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <nav
                  id="mobile-navigation"
                  className="flex flex-col px-6 py-2"
                  aria-label="Mobile navigation"
                >
                  {navLinks.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => {
                          setIsOpen(false);
                          CTAEvents.navigationClicked(link.label, 'mobile_menu');
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'font-display py-4 transition-colors min-h-[56px] flex items-center border-b border-[#D8D2C2] last:border-b-0',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm',
                          active ? 'text-[#F59E0B]' : 'text-[#1A1B1E] hover:text-[#F59E0B]',
                        )}
                        style={{ fontWeight: 600, fontSize: '24px', letterSpacing: '-0.02em' }}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="flex flex-col gap-3 px-6 pb-8 pt-6">
                  <a
                    href="https://ops.peregrineio.com/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setIsOpen(false);
                      CTAEvents.ctaClicked('Sign In', 'mobile_menu');
                    }}
                    className="inline-flex items-center justify-center h-12 rounded-lg border border-[#06B6D4] text-[#06B6D4] hover:bg-[#CFFAFE]/30 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                  >
                    Sign In to ops platform →
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => {
                      setIsOpen(false);
                      CTAEvents.ctaClicked('Get Started', 'mobile_menu');
                    }}
                    className="inline-flex items-center justify-center h-12 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                  >
                    Start a project →
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
