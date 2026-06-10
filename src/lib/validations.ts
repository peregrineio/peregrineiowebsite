import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  businessName: z.string().min(1, 'Business name is required'),
  industry: z.string().min(1, 'Please select your business type'),
  budgetRange: z.string().min(1, 'Please select a budget range'),
  message: z.string().min(10, 'Please tell us a bit more (10 characters minimum)'),
  tcpaConsent: z.boolean().refine((v) => v === true, {
    message: 'You must accept to proceed',
  }),
  tier: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const privacyRequestSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  requestType: z.enum(
    [
      'access',
      'correct',
      'delete',
      'port',
      'opt-out-sale',
      'opt-out-targeted-ads',
    ],
    { message: 'Please choose a request type' },
  ),
  state: z.enum(['CO', 'TX', 'other'], { message: 'Please select your state' }),
  details: z.string().optional(),
});

export type PrivacyRequestData = z.infer<typeof privacyRequestSchema>;
