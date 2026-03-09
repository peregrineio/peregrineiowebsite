'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { CTAEvents } from '@/lib/analytics';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Platform', href: '/platform' },
  { label: 'Marketing', href: '/marketing' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Process', href: '/process' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle escape key to close mobile menu
  const handleEscapeKey = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [handleEscapeKey]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-md'
          : 'bg-white border-b border-gray-50'
      )}
      role="banner"
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-bold text-xl text-gray-900 hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm"
            aria-label="Peregrine IO - Home"
          >
            Peregrine <span className="text-[#F59E0B]">IO</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => CTAEvents.navigationClicked(link.label, 'header')}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm px-2 py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] group-hover:w-full transition-all duration-300" aria-hidden="true"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex">
            <div className="relative inline-block group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full opacity-0 group-hover:opacity-100 blur transition duration-300" />
              <Button
                asChild
                className="relative bg-[#F59E0B] hover:bg-[#D97706] text-black font-semibold px-6 py-2.5 transition-all duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(245,158,11,0.3)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F59E0B]"
              >
                <Link href="/start" onClick={() => CTAEvents.ctaClicked('Start Your Project', 'header')}>
                  Start Your Project
                </Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="flex md:hidden items-center gap-4">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-900 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10 focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 transition-colors"
                  aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={isOpen}
                  aria-controls="mobile-navigation"
                >
                  <Menu className="h-6 w-6" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:w-80"
                aria-label="Mobile navigation menu"
              >
                <div className="flex flex-col gap-6 mt-8">
                  <h2 id="mobile-nav-heading" className="font-semibold text-lg text-gray-900">Navigation</h2>
                  <nav
                    id="mobile-navigation"
                    className="flex flex-col gap-4"
                    aria-labelledby="mobile-nav-heading"
                  >
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm font-medium text-gray-600 hover:text-[#F59E0B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm px-2 py-2 relative group"
                        onClick={() => {
                          setIsOpen(false);
                          CTAEvents.navigationClicked(link.label, 'mobile_menu');
                        }}
                      >
                        {link.label}
                        <span className="absolute bottom-1 left-2 w-0 h-0.5 bg-[#F59E0B] group-hover:w-[calc(100%-1rem)] transition-all duration-300" aria-hidden="true"></span>
                      </Link>
                    ))}
                  </nav>
                  <div className="border-t border-gray-200 pt-6">
                    <div className="relative inline-block w-full group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-lg opacity-0 group-hover:opacity-100 blur transition duration-300" aria-hidden="true" />
                      <Button
                        asChild
                        className="relative w-full bg-[#F59E0B] hover:bg-[#D97706] text-black font-semibold transition-all duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(245,158,11,0.3)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F59E0B]"
                        onClick={() => {
                          setIsOpen(false);
                          CTAEvents.ctaClicked('Start Your Project', 'mobile_menu');
                        }}
                      >
                        <Link href="/start">Start Your Project</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
