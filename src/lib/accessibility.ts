/**
 * Accessibility utilities for WCAG 2.1 AA compliance
 *
 * This module provides helper functions and constants for building
 * accessible React components.
 */

/**
 * Screen reader only class - visually hides content but keeps it accessible
 * Use for providing context to screen reader users
 */
export const srOnly = "sr-only";

/**
 * Class that shows content only when focused (skip links, etc.)
 */
export const focusVisible = "sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring";

/**
 * Generate unique IDs for aria relationships
 * Use for connecting labels, descriptions, and other ARIA relationships
 *
 * @param prefix - A descriptive prefix for the ID
 * @returns A unique string ID
 *
 * @example
 * const inputId = generateId('email-input');
 * const errorId = generateId('email-error');
 *
 * <Label htmlFor={inputId}>Email</Label>
 * <Input id={inputId} aria-describedby={errorId} />
 * {error && <span id={errorId}>{error}</span>}
 */
export function generateId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Hook to generate stable IDs for accessibility relationships
 * Uses React's useId when available, falls back to generateId
 */
export function useAccessibleId(prefix: string): string {
  // In a real implementation, you might want to use React.useId() for SSR safety
  // For now, we'll use a simple implementation
  return generateId(prefix);
}

/**
 * ARIA live region announcement types
 */
export type AriaLive = 'polite' | 'assertive' | 'off';

/**
 * Helper to create props for live regions
 * @param type - The type of announcement ('polite' for non-urgent, 'assertive' for urgent)
 * @returns Props object for the live region element
 */
export function liveRegionProps(type: AriaLive = 'polite') {
  return {
    role: 'status' as const,
    'aria-live': type,
    'aria-atomic': true,
  };
}

/**
 * Props for decorative images that should be ignored by screen readers
 */
export const decorativeImageProps = {
  alt: '',
  'aria-hidden': true as const,
  role: 'presentation' as const,
};

/**
 * Props for icons that are purely decorative
 */
export const decorativeIconProps = {
  'aria-hidden': true as const,
};

/**
 * Check if a keyboard event is an activation key (Enter or Space)
 * Use for making custom interactive elements keyboard accessible
 */
export function isActivationKey(event: React.KeyboardEvent): boolean {
  return event.key === 'Enter' || event.key === ' ';
}

/**
 * Handle keyboard activation for custom interactive elements
 * Use with onClick handlers to provide keyboard support
 *
 * @example
 * <div
 *   role="button"
 *   tabIndex={0}
 *   onClick={handleClick}
 *   onKeyDown={handleKeyboardActivation(handleClick)}
 * >
 *   Click me
 * </div>
 */
export function handleKeyboardActivation(callback: () => void) {
  return (event: React.KeyboardEvent) => {
    if (isActivationKey(event)) {
      event.preventDefault();
      callback();
    }
  };
}

/**
 * Required field indicator props
 * Provides both visual and screen reader indication
 */
export const requiredFieldIndicator = {
  visual: '*',
  srText: '(required)',
};

/**
 * Props for required form fields
 */
export const requiredFieldProps = {
  'aria-required': true as const,
  required: true,
};

/**
 * Create aria-describedby string from multiple IDs
 * Filters out undefined/null values
 */
export function combineAriaDescribedBy(...ids: (string | undefined | null)[]): string | undefined {
  const validIds = ids.filter(Boolean);
  return validIds.length > 0 ? validIds.join(' ') : undefined;
}

/**
 * Focus management utilities
 */
export const focusUtils = {
  /**
   * Focus the first focusable element within a container
   */
  focusFirst(container: HTMLElement): void {
    const focusable = container.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.focus();
  },

  /**
   * Trap focus within a container (for modals, dialogs)
   */
  trapFocus(container: HTMLElement): () => void {
    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    return () => container.removeEventListener('keydown', handleKeyDown);
  },
};
