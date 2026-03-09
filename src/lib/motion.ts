/**
 * Motion utilities for performance-optimized animations
 * Respects user's reduced motion preferences
 */

// Reduced motion variants - use transform and opacity only (GPU accelerated)
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

export const slideInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
};

export const slideInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

// Stagger children animation helper
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Fast transition presets
export const fastTransition = {
  duration: 0.2,
  ease: "easeOut",
};

export const mediumTransition = {
  duration: 0.3,
  ease: "easeInOut",
};

export const smoothTransition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
};

// Viewport settings for scroll animations
export const viewportOnce = {
  once: true,
  margin: "-50px",
};

// Reduced motion check - can be used to conditionally disable animations
export function getReducedMotionStyles(prefersReducedMotion: boolean) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.01 },
    };
  }
  return {};
}

// CSS custom property for reduced motion (use in Tailwind)
export const reducedMotionCSS = `
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
