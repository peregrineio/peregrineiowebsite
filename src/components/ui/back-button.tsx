'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button, buttonVariants } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { type VariantProps } from 'class-variance-authority';

interface BackButtonProps
  extends React.ComponentPropsWithoutRef<'button'>,
    VariantProps<typeof buttonVariants> {
  fallbackHref?: string;
  asChild?: boolean;
}

export function BackButton({
  fallbackHref = '/',
  children,
  ...props
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    // Check if there's history to go back to
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <Button onClick={handleBack} {...props}>
      <ArrowLeft className="w-4 h-4 mr-2" />
      {children || 'Go Back'}
    </Button>
  );
}
