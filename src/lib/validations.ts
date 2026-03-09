import { z } from 'zod';

// Step 1: Business Basics Schema
export const businessBasicsSchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  industry: z.string().min(1, 'Please select an industry'),
  otherIndustry: z.string().optional(),
  teamSize: z.string().min(1, 'Please select your team size'),
  annualRevenue: z.string().min(1, 'Please select your annual revenue'),
  location: z.string().min(1, 'Location is required'),
  websiteUrl: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
}).refine(
  (data) => {
    // If industry is "other", otherIndustry must be filled
    if (data.industry === 'other') {
      return data.otherIndustry && data.otherIndustry.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your industry',
    path: ['otherIndustry'],
  }
);

// Step 2: Current Situation Schema
export const currentSituationSchema = z.object({
  currentTools: z.array(z.string()).min(1, 'Please select at least one option'),
  otherCurrentTools: z.string().optional(),
  whatsWorking: z.string().optional(),
  whatsNotWorking: z.string().min(1, "Please describe what's not working"),
  painPoints: z.array(z.string()).min(1, 'Please select at least one pain point'),
  otherPainPoints: z.string().optional(),
}).refine(
  (data) => {
    // If currentTools includes "other", otherCurrentTools should be filled
    if (data.currentTools.includes('other')) {
      return data.otherCurrentTools && data.otherCurrentTools.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your other tools',
    path: ['otherCurrentTools'],
  }
).refine(
  (data) => {
    // If painPoints includes "other", otherPainPoints should be filled
    if (data.painPoints.includes('other')) {
      return data.otherPainPoints && data.otherPainPoints.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your other pain points',
    path: ['otherPainPoints'],
  }
);

// Step 3: Platform Needs Schema
export const platformNeedsSchema = z.object({
  platforms: z.array(z.string()).min(1, 'Please select at least one platform'),
});

// Step 4: Feature Priorities Schema
export const featurePrioritiesSchema = z.object({
  crmFeatures: z.array(z.string()),
  portalFeatures: z.array(z.string()),
  websiteFeatures: z.array(z.string()),
});

// Step 5: Integrations Schema
export const integrationsSchema = z.object({
  accounting: z.array(z.string()),
  accountingOther: z.string().optional(),
  paymentProcessing: z.array(z.string()),
  paymentProcessingOther: z.string().optional(),
  emailMarketing: z.array(z.string()),
  emailMarketingOther: z.string().optional(),
  communication: z.array(z.string()),
  communicationOther: z.string().optional(),
  otherTools: z.string().optional(),
}).refine(
  (data) => {
    // If accounting includes "other", accountingOther should be filled
    if (data.accounting.includes('other')) {
      return data.accountingOther && data.accountingOther.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your other accounting software',
    path: ['accountingOther'],
  }
).refine(
  (data) => {
    // If paymentProcessing includes "other", paymentProcessingOther should be filled
    if (data.paymentProcessing.includes('other')) {
      return data.paymentProcessingOther && data.paymentProcessingOther.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your other payment processor',
    path: ['paymentProcessingOther'],
  }
).refine(
  (data) => {
    // If emailMarketing includes "other", emailMarketingOther should be filled
    if (data.emailMarketing.includes('other')) {
      return data.emailMarketingOther && data.emailMarketingOther.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your other email marketing tool',
    path: ['emailMarketingOther'],
  }
).refine(
  (data) => {
    // If communication includes "other", communicationOther should be filled
    if (data.communication.includes('other')) {
      return data.communicationOther && data.communicationOther.trim().length > 0;
    }
    return true;
  },
  {
    message: 'Please specify your other communication tool',
    path: ['communicationOther'],
  }
);

// Step 6: Timeline & Budget Schema
export const timelineBudgetSchema = z.object({
  desiredTimeline: z.string().min(1, 'Please select a timeline'),
  budgetRange: z.string().min(1, 'Please select a budget range'),
  monthlySubscription: z.string().min(1, 'Please select a monthly subscription range'),
});

// Step 7: Contact Info Schema
export const contactInfoSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(
      /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/,
      'Please enter a valid phone number'
    ),
  bestTimeToCall: z.string().min(1, 'Please select the best time to call'),
  howDidYouHear: z.string().min(1, 'Please let us know how you heard about us'),
});

// Complete Questionnaire Schema
export const questionnaireSchema = z.object({
  businessBasics: businessBasicsSchema,
  currentSituation: currentSituationSchema,
  platformNeeds: platformNeedsSchema,
  featurePriorities: featurePrioritiesSchema,
  integrations: integrationsSchema,
  timelineBudget: timelineBudgetSchema,
  contactInfo: contactInfoSchema,
});

// Type inference from schemas
export type BusinessBasicsFormData = z.infer<typeof businessBasicsSchema>;
export type CurrentSituationFormData = z.infer<typeof currentSituationSchema>;
export type PlatformNeedsFormData = z.infer<typeof platformNeedsSchema>;
export type FeaturePrioritiesFormData = z.infer<typeof featurePrioritiesSchema>;
export type IntegrationsFormData = z.infer<typeof integrationsSchema>;
export type TimelineBudgetFormData = z.infer<typeof timelineBudgetSchema>;
export type ContactInfoFormData = z.infer<typeof contactInfoSchema>;
export type QuestionnaireFormData = z.infer<typeof questionnaireSchema>;

// Schema array for step validation
export const stepSchemas = [
  businessBasicsSchema,
  currentSituationSchema,
  platformNeedsSchema,
  featurePrioritiesSchema,
  integrationsSchema,
  timelineBudgetSchema,
  contactInfoSchema,
] as const;

// Step field names for form validation
export const stepFieldNames = [
  ['companyName', 'industry', 'otherIndustry', 'teamSize', 'annualRevenue', 'location', 'websiteUrl'],
  ['currentTools', 'otherCurrentTools', 'whatsWorking', 'whatsNotWorking', 'painPoints', 'otherPainPoints'],
  ['platforms'],
  ['crmFeatures', 'portalFeatures', 'websiteFeatures'],
  ['accounting', 'accountingOther', 'paymentProcessing', 'paymentProcessingOther', 'emailMarketing', 'emailMarketingOther', 'communication', 'communicationOther', 'otherTools'],
  ['desiredTimeline', 'budgetRange', 'monthlySubscription'],
  ['firstName', 'lastName', 'email', 'phone', 'bestTimeToCall', 'howDidYouHear'],
] as const;
