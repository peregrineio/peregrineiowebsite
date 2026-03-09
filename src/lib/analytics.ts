import { track } from '@vercel/analytics';

/**
 * Analytics utility for tracking user interactions and events
 */

// Event names as constants for consistency
export const ANALYTICS_EVENTS = {
  // Form events
  FORM_STARTED: 'form_started',
  FORM_STEP_COMPLETED: 'form_step_completed',
  FORM_SUBMITTED: 'form_submitted',
  FORM_ABANDONED: 'form_abandoned',

  // CTA events
  CTA_CLICKED: 'cta_clicked',

  // Navigation events
  NAV_LINK_CLICKED: 'nav_link_clicked',

  // Engagement events
  SCROLL_DEPTH: 'scroll_depth',
  TIME_ON_PAGE: 'time_on_page',

  // Case study events
  CASE_STUDY_VIEWED: 'case_study_viewed',

  // Pricing events
  PRICING_VIEWED: 'pricing_viewed',
  ROI_CALCULATOR_USED: 'roi_calculator_used',
} as const;

export interface AnalyticsEvent {
  name: string;
  data?: Record<string, string | number | boolean>;
}

/**
 * Track a custom event
 */
export function trackAnalyticsEvent(event: AnalyticsEvent) {
  try {
    track(event.name, event.data);
  } catch (error) {
    // Silently fail if analytics fails - don't impact user experience
    console.debug('Analytics tracking failed:', error);
  }
}

/**
 * Form Events
 */
export const FormEvents = {
  /**
   * Track when user starts the questionnaire form
   */
  formStarted: () => {
    trackAnalyticsEvent({
      name: 'form_started',
      data: {
        form_type: 'questionnaire',
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track when user completes a form step
   */
  stepCompleted: (stepNumber: number, stepName: string) => {
    trackAnalyticsEvent({
      name: 'step_completed',
      data: {
        step_number: stepNumber,
        step_name: stepName,
        form_type: 'questionnaire',
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track when user goes back to previous step
   */
  stepPrevious: (stepNumber: number, stepName: string) => {
    trackAnalyticsEvent({
      name: 'step_previous',
      data: {
        step_number: stepNumber,
        step_name: stepName,
        form_type: 'questionnaire',
      },
    });
  },

  /**
   * Track form submission
   */
  formSubmitted: (totalSteps: number) => {
    trackAnalyticsEvent({
      name: 'form_submitted',
      data: {
        form_type: 'questionnaire',
        total_steps: totalSteps,
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track form abandonment
   */
  formAbandoned: (currentStep: number, totalSteps: number) => {
    trackAnalyticsEvent({
      name: 'form_abandoned',
      data: {
        form_type: 'questionnaire',
        current_step: currentStep,
        total_steps: totalSteps,
        completion_percentage: (currentStep / totalSteps) * 100,
      },
    });
  },
};

/**
 * CTA (Call-to-Action) Events
 */
export const CTAEvents = {
  /**
   * Track CTA clicks for lead generation
   */
  ctaClicked: (ctaName: string, location: string) => {
    trackAnalyticsEvent({
      name: 'cta_clicked',
      data: {
        cta_name: ctaName,
        location: location, // e.g., 'hero', 'pricing_section', 'footer'
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track navigation clicks
   */
  navigationClicked: (navItem: string, section: string) => {
    trackAnalyticsEvent({
      name: 'navigation_clicked',
      data: {
        nav_item: navItem,
        section: section, // 'header', 'mobile_menu', 'footer'
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track link clicks for conversion tracking
   */
  linkClicked: (linkText: string, linkHref: string) => {
    trackAnalyticsEvent({
      name: 'link_clicked',
      data: {
        link_text: linkText,
        link_href: linkHref,
        timestamp: new Date().getTime(),
      },
    });
  },
};

/**
 * Engagement Events
 */
export const EngagementEvents = {
  /**
   * Track scroll depth
   * Fires when user scrolls to specific percentage of page
   */
  scrollDepth: (percentageViewed: number) => {
    trackAnalyticsEvent({
      name: 'scroll_depth',
      data: {
        percentage_viewed: percentageViewed,
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track time on page
   */
  pageEngagement: (pagePath: string, timeOnPageSeconds: number) => {
    trackAnalyticsEvent({
      name: 'page_engagement',
      data: {
        page_path: pagePath,
        time_on_page_seconds: timeOnPageSeconds,
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track section view (when user scrolls to a section)
   */
  sectionViewed: (sectionName: string) => {
    trackAnalyticsEvent({
      name: 'section_viewed',
      data: {
        section_name: sectionName,
        timestamp: new Date().getTime(),
      },
    });
  },
};

/**
 * Page View Events
 */
export const PageEvents = {
  /**
   * Track page views with page metadata
   */
  pageViewed: (pagePath: string, pageTitle: string) => {
    trackAnalyticsEvent({
      name: 'page_viewed',
      data: {
        page_path: pagePath,
        page_title: pageTitle,
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track product interest (when user views specific platform capability)
   */
  productViewed: (productName: string, category: string) => {
    trackAnalyticsEvent({
      name: 'product_viewed',
      data: {
        product_name: productName,
        category: category, // 'crm', 'portal', 'website'
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track pricing interest
   */
  pricingViewed: (pricingTier: string) => {
    trackAnalyticsEvent({
      name: 'pricing_viewed',
      data: {
        pricing_tier: pricingTier, // 'essentials', 'professional', 'enterprise'
        timestamp: new Date().getTime(),
      },
    });
  },
};

/**
 * Error & Exception Events
 */
export const ErrorEvents = {
  /**
   * Track form validation errors
   */
  formError: (formName: string, fieldName: string, errorType: string) => {
    trackAnalyticsEvent({
      name: 'form_error',
      data: {
        form_name: formName,
        field_name: fieldName,
        error_type: errorType, // 'validation', 'network', 'server'
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track general exceptions
   */
  exception: (errorMessage: string, errorStack?: string) => {
    trackAnalyticsEvent({
      name: 'exception',
      data: {
        error_message: errorMessage,
        error_stack: errorStack || 'not provided',
        timestamp: new Date().getTime(),
      },
    });
  },
};

/**
 * Search & Discovery Events
 */
export const DiscoveryEvents = {
  /**
   * Track search (if search functionality exists)
   */
  search: (query: string, resultsCount: number) => {
    trackAnalyticsEvent({
      name: 'search',
      data: {
        query: query,
        results_count: resultsCount,
        timestamp: new Date().getTime(),
      },
    });
  },

  /**
   * Track filter usage
   */
  filterApplied: (filterType: string, filterValue: string) => {
    trackAnalyticsEvent({
      name: 'filter_applied',
      data: {
        filter_type: filterType,
        filter_value: filterValue,
        timestamp: new Date().getTime(),
      },
    });
  },
};

// ============================================
// Simplified Tracking Functions (Task 3 style)
// ============================================

/**
 * Track when form starts
 */
export function trackFormStarted() {
  track(ANALYTICS_EVENTS.FORM_STARTED, {
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track form step completion
 */
export function trackFormStepCompleted(step: number, stepName: string) {
  track(ANALYTICS_EVENTS.FORM_STEP_COMPLETED, {
    step,
    stepName,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track form submission with detailed data
 */
export function trackFormSubmitted(data: {
  industry?: string;
  teamSize?: string;
  platforms?: string[];
  budget?: string;
}) {
  track(ANALYTICS_EVENTS.FORM_SUBMITTED, {
    industry: data.industry || 'not_specified',
    teamSize: data.teamSize || 'not_specified',
    platforms: data.platforms?.join(',') || 'not_specified',
    budget: data.budget || 'not_specified',
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track form abandonment
 */
export function trackFormAbandoned(lastStep: number, lastStepName: string) {
  track(ANALYTICS_EVENTS.FORM_ABANDONED, {
    lastStep,
    lastStepName,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track CTA clicks
 */
export function trackCTAClicked(ctaName: string, location: string, destination?: string) {
  track(ANALYTICS_EVENTS.CTA_CLICKED, {
    ctaName,
    location,
    destination: destination || 'not_specified',
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track navigation clicks
 */
export function trackNavLinkClicked(linkName: string, destination: string) {
  track(ANALYTICS_EVENTS.NAV_LINK_CLICKED, {
    linkName,
    destination,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track scroll depth with page context
 */
export function trackScrollDepth(depth: number, page: string) {
  track(ANALYTICS_EVENTS.SCROLL_DEPTH, {
    depth, // 25, 50, 75, 100
    page,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track case study view
 */
export function trackCaseStudyViewed() {
  track(ANALYTICS_EVENTS.CASE_STUDY_VIEWED, {
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track pricing page view
 */
export function trackPricingViewed() {
  track(ANALYTICS_EVENTS.PRICING_VIEWED, {
    timestamp: new Date().toISOString(),
  });
}

/**
 * Track ROI calculator usage
 */
export function trackROICalculatorUsed(inputs: {
  saasSpend?: number;
  manualHours?: number;
  hourlyRate?: number;
}) {
  track(ANALYTICS_EVENTS.ROI_CALCULATOR_USED, {
    saasSpend: inputs.saasSpend || 0,
    manualHours: inputs.manualHours || 0,
    hourlyRate: inputs.hourlyRate || 0,
    timestamp: new Date().toISOString(),
  });
}
