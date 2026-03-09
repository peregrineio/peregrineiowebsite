// Questionnaire Types for Multi-Step Form

// Step 1: Business Basics
export interface BusinessBasics {
  companyName: string;
  industry: string;
  otherIndustry?: string;
  teamSize: string;
  annualRevenue: string;
  location: string;
  websiteUrl?: string;
}

// Step 2: Current Situation
export interface CurrentSituation {
  currentTools: string[];
  otherCurrentTools?: string;
  whatsWorking?: string;
  whatsNotWorking: string;
  painPoints: string[];
  otherPainPoints?: string;
}

// Step 3: Platform Needs
export interface PlatformNeeds {
  platforms: string[];
}

// Step 4: Feature Priorities
export interface FeaturePriorities {
  crmFeatures: string[];
  portalFeatures: string[];
  websiteFeatures: string[];
}

// Step 5: Integrations
export interface Integrations {
  accounting: string[];
  accountingOther?: string;
  paymentProcessing: string[];
  paymentProcessingOther?: string;
  emailMarketing: string[];
  emailMarketingOther?: string;
  communication: string[];
  communicationOther?: string;
  otherTools?: string;
}

// Step 6: Timeline & Budget
export interface TimelineBudget {
  desiredTimeline: string;
  budgetRange: string;
  monthlySubscription: string;
}

// Step 7: Contact Info
export interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bestTimeToCall: string;
  howDidYouHear: string;
}

// Complete Questionnaire Data
export interface QuestionnaireData {
  businessBasics: BusinessBasics;
  currentSituation: CurrentSituation;
  platformNeeds: PlatformNeeds;
  featurePriorities: FeaturePriorities;
  integrations: Integrations;
  timelineBudget: TimelineBudget;
  contactInfo: ContactInfo;
}

// Form step configuration
export interface FormStep {
  id: number;
  title: string;
  description: string;
}

export const FORM_STEPS: FormStep[] = [
  { id: 1, title: 'Business Basics', description: 'Tell us about your company' },
  { id: 2, title: 'Current Situation', description: 'What tools are you using now?' },
  { id: 3, title: 'Platform Needs', description: 'What do you need to build?' },
  { id: 4, title: 'Feature Priorities', description: 'What features matter most?' },
  { id: 5, title: 'Integrations', description: 'What do you need to connect?' },
  { id: 6, title: 'Timeline & Budget', description: 'When and how much?' },
  { id: 7, title: 'Contact Info', description: 'How can we reach you?' },
];

// Industry options
export const INDUSTRY_OPTIONS = [
  { value: 'home-services', label: 'Home Services (HVAC, Plumbing, Electrical, etc.)' },
  { value: 'healthcare', label: 'Healthcare & Medical' },
  { value: 'professional-services', label: 'Professional Services (Legal, Accounting, Consulting)' },
  { value: 'construction', label: 'Construction & Trades' },
  { value: 'field-services', label: 'Field Services' },
  { value: 'manufacturing', label: 'Manufacturing & Distribution' },
  { value: 'other', label: 'Other' },
];

// Team size options
export const TEAM_SIZE_OPTIONS = [
  { value: 'just-me', label: 'Just me' },
  { value: '2-5', label: '2-5' },
  { value: '6-15', label: '6-15' },
  { value: '16-50', label: '16-50' },
  { value: '50+', label: '50+' },
];

// Annual revenue options
export const ANNUAL_REVENUE_OPTIONS = [
  { value: 'under-100k', label: 'Under $100K' },
  { value: '100k-500k', label: '$100K - $500K' },
  { value: '500k-1m', label: '$500K - $1M' },
  { value: '1m-5m', label: '$1M - $5M' },
  { value: '5m+', label: '$5M+' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

// Current tools options
export const CURRENT_TOOLS_OPTIONS = [
  { value: 'spreadsheets', label: 'Spreadsheets (Excel, Google Sheets)' },
  { value: 'generic-saas', label: 'Generic SaaS (HubSpot, Salesforce, etc.)' },
  { value: 'industry-software', label: 'Industry-specific software' },
  { value: 'paper-pen', label: 'Paper & pen' },
  { value: 'multiple-disconnected', label: 'Multiple disconnected tools' },
  { value: 'no-formal-system', label: 'No formal system' },
  { value: 'other', label: 'Other' },
];

// Pain points options
export const PAIN_POINTS_OPTIONS = [
  { value: 'manual-data-entry', label: 'Manual data entry' },
  { value: 'phone-based-booking', label: 'Phone-based booking only' },
  { value: 'scheduling-conflicts', label: 'Scheduling conflicts' },
  { value: 'payment-delays', label: 'Payment delays' },
  { value: 'no-customer-self-service', label: 'No customer self-service' },
  { value: 'limited-reporting', label: 'Limited reporting' },
  { value: 'too-much-admin', label: 'Staff spending too much time on admin' },
  { value: 'cant-scale', label: "Can't scale current processes" },
  { value: 'tools-dont-integrate', label: "Multiple tools don't talk to each other" },
  { value: 'other', label: 'Other' },
];

// Platform options
export const PLATFORM_OPTIONS = [
  {
    value: 'operations-crm',
    label: 'Operations CRM',
    description: 'Internal system for your team',
    features: ['Customer management', 'Scheduling & dispatch', 'Invoicing & payments', 'Team collaboration', 'Reporting & analytics'],
    badge: null,
  },
  {
    value: 'customer-portal',
    label: 'Customer Portal',
    description: 'Self-service for your customers',
    features: ['Online booking', 'Payment processing', 'Loyalty program', 'Account management', 'Communication tools'],
    badge: '(Recommended with CRM)',
  },
  {
    value: 'marketing-website',
    label: 'Marketing Website',
    description: 'Public-facing website',
    features: ['Lead generation', 'Service showcases', 'SEO optimization', 'Online booking', 'Review integration'],
    badge: null,
  },
  {
    value: 'not-sure',
    label: 'Not sure yet',
    description: "We'll help you decide during our discovery call",
    features: [],
    badge: null,
  },
];

// CRM feature options
export const CRM_FEATURE_OPTIONS = [
  { value: 'customer-database', label: 'Customer database & tracking' },
  { value: 'scheduling', label: 'Scheduling & calendar' },
  { value: 'invoicing', label: 'Invoicing & payments' },
  { value: 'team-management', label: 'Team management & roles' },
  { value: 'reporting', label: 'Reporting & analytics' },
  { value: 'automation', label: 'Workflow automation' },
  { value: 'mobile-access', label: 'Mobile access' },
  { value: 'integrations', label: 'Integrations with other tools' },
];

// Portal feature options
export const PORTAL_FEATURE_OPTIONS = [
  { value: 'online-booking', label: 'Online booking' },
  { value: 'payments', label: 'Payment processing' },
  { value: 'loyalty-program', label: 'Loyalty/rewards program' },
  { value: 'self-service', label: 'Self-service account management' },
  { value: 'messaging', label: 'Messaging with staff' },
  { value: 'documents', label: 'Document access' },
  { value: 'mobile-app', label: 'Mobile app experience' },
];

// Website feature options
export const WEBSITE_FEATURE_OPTIONS = [
  { value: 'lead-capture', label: 'Lead capture forms' },
  { value: 'booking-integration', label: 'Online booking integration' },
  { value: 'blog', label: 'Blog/content management' },
  { value: 'seo', label: 'SEO optimization' },
  { value: 'reviews', label: 'Review showcase' },
  { value: 'galleries', label: 'Before/after galleries' },
  { value: 'multi-location', label: 'Multi-location support' },
];

// Accounting options
export const ACCOUNTING_OPTIONS = [
  { value: 'quickbooks', label: 'QuickBooks' },
  { value: 'xero', label: 'Xero' },
  { value: 'freshbooks', label: 'FreshBooks' },
  { value: 'none', label: 'None' },
  { value: 'other', label: 'Other' },
];

// Payment processing options
export const PAYMENT_PROCESSING_OPTIONS = [
  { value: 'stripe', label: 'Stripe', recommended: true },
  { value: 'square', label: 'Square' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'other', label: 'Other' },
];

// Email marketing options
export const EMAIL_MARKETING_OPTIONS = [
  { value: 'mailchimp', label: 'Mailchimp' },
  { value: 'constant-contact', label: 'Constant Contact' },
  { value: 'none', label: 'None' },
  { value: 'other', label: 'Other' },
];

// Communication options
export const COMMUNICATION_OPTIONS = [
  { value: 'twilio-sms', label: 'Twilio SMS' },
  { value: 'slack', label: 'Slack' },
  { value: 'microsoft-teams', label: 'Microsoft Teams' },
  { value: 'none', label: 'None' },
  { value: 'other', label: 'Other' },
];

// Timeline options
export const TIMELINE_OPTIONS = [
  { value: 'asap', label: 'ASAP (4-6 weeks)' },
  { value: '2-3-months', label: '2-3 months' },
  { value: '3-6-months', label: '3-6 months' },
  { value: 'flexible', label: 'Flexible' },
  { value: 'just-exploring', label: 'Just exploring' },
];

// Budget range options
export const BUDGET_RANGE_OPTIONS = [
  { value: 'under-10k', label: 'Under $10K' },
  { value: '10k-25k', label: '$10K - $25K', recommended: true },
  { value: '25k-50k', label: '$25K - $50K' },
  { value: '50k-100k', label: '$50K - $100K' },
  { value: '100k+', label: '$100K+' },
  { value: 'not-sure', label: 'Not sure' },
];

// Monthly subscription options
export const MONTHLY_SUBSCRIPTION_OPTIONS = [
  { value: 'under-500', label: 'Under $500' },
  { value: '500-1000', label: '$500 - $1,000' },
  { value: '1000-2000', label: '$1,000 - $2,000', recommended: true },
  { value: '2000+', label: '$2,000+' },
  { value: 'not-sure', label: 'Not sure' },
];

// Best time to call options
export const BEST_TIME_OPTIONS = [
  { value: 'morning', label: 'Morning (8am - 12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm - 5pm)' },
  { value: 'evening', label: 'Evening (5pm - 8pm)' },
  { value: 'anytime', label: 'Anytime' },
];

// How did you hear options
export const HOW_DID_YOU_HEAR_OPTIONS = [
  { value: 'google', label: 'Google search' },
  { value: 'referral', label: 'Referral' },
  { value: 'social-media', label: 'Social media' },
  { value: 'industry-event', label: 'Industry event' },
  { value: 'case-study', label: 'Case study (Dirt Free)' },
  { value: 'other', label: 'Other' },
];
