'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { trackCTAClicked } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import type { VariantProps } from 'class-variance-authority';

interface TrackedButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  ctaName: string;
  location: string;
  href?: string;
  asChild?: boolean;
}

/**
 * A button component that automatically tracks CTA clicks via Vercel Analytics
 * Use this for important conversion points like "Start Your Project", "Get Started", etc.
 */
export function TrackedButton({
  ctaName,
  location,
  href,
  onClick,
  children,
  className,
  variant,
  size,
  asChild = false,
  ...props
}: TrackedButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    trackCTAClicked(ctaName, location, href);
    onClick?.(e);
  };

  if (href) {
    return (
      <Link
        href={href}
        className={cn(buttonVariants({ variant, size, className }))}
        onClick={() => trackCTAClicked(ctaName, location, href)}
      >
        {children}
      </Link>
    );
  }

  return (
    <Button
      onClick={handleClick}
      className={className}
      variant={variant}
      size={size}
      asChild={asChild}
      {...props}
    >
      {children}
    </Button>
  );
}
