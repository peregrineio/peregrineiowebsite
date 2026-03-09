'use client';

import { UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { QuestionnaireFormData } from '@/lib/validations';
import { BEST_TIME_OPTIONS, HOW_DID_YOU_HEAR_OPTIONS } from '@/types/questionnaire';
import { cn } from '@/lib/utils';
import { User, Mail, Phone, Clock, HelpCircle } from 'lucide-react';

interface ContactInfoProps {
  form: UseFormReturn<QuestionnaireFormData>;
}

export function ContactInfo({ form }: ContactInfoProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const contactInfoErrors = errors.contactInfo;
  const watchedValues = watch('contactInfo');

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Contact Information</h2>
        <p className="text-muted-foreground">
          Almost done! Let us know how to reach you so we can schedule your discovery call.
        </p>
      </div>

      {/* Personal Info Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10">
            <User className="w-4 h-4 text-primary" />
          </div>
          <Label className="text-base font-medium">Personal Information</Label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* First Name */}
          <div className="space-y-2">
            <Label htmlFor="firstName">
              First Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder="John"
              {...register('contactInfo.firstName')}
              aria-invalid={!!contactInfoErrors?.firstName}
              className={cn(
                contactInfoErrors?.firstName && 'border-destructive'
              )}
            />
            {contactInfoErrors?.firstName && (
              <p className="text-sm text-destructive">
                {contactInfoErrors.firstName.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <Label htmlFor="lastName">
              Last Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder="Smith"
              {...register('contactInfo.lastName')}
              aria-invalid={!!contactInfoErrors?.lastName}
              className={cn(
                contactInfoErrors?.lastName && 'border-destructive'
              )}
            />
            {contactInfoErrors?.lastName && (
              <p className="text-sm text-destructive">
                {contactInfoErrors.lastName.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Contact Details Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10">
            <Mail className="w-4 h-4 text-primary" />
          </div>
          <Label className="text-base font-medium">Contact Details</Label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@company.com"
              {...register('contactInfo.email')}
              aria-invalid={!!contactInfoErrors?.email}
              className={cn(
                contactInfoErrors?.email && 'border-destructive'
              )}
            />
            <p className="text-xs text-muted-foreground">
              We&apos;ll send your confirmation here
            </p>
            {contactInfoErrors?.email && (
              <p className="text-sm text-destructive">
                {contactInfoErrors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                {...register('contactInfo.phone')}
                aria-invalid={!!contactInfoErrors?.phone}
                className={cn(
                  'pl-10',
                  contactInfoErrors?.phone && 'border-destructive'
                )}
              />
            </div>
            {contactInfoErrors?.phone && (
              <p className="text-sm text-destructive">
                {contactInfoErrors.phone.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10">
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <Label className="text-base font-medium">Preferences</Label>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Best Time to Call */}
          <div className="space-y-3">
            <Label>
              Best time to call <span className="text-destructive">*</span>
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {BEST_TIME_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setValue('contactInfo.bestTimeToCall', option.value, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    'px-3 py-2.5 rounded-lg border text-sm font-medium transition-all',
                    watchedValues?.bestTimeToCall === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-input hover:border-primary/50 hover:bg-muted'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {contactInfoErrors?.bestTimeToCall && (
              <p className="text-sm text-destructive">
                {contactInfoErrors.bestTimeToCall.message}
              </p>
            )}
          </div>

          {/* How Did You Hear */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label htmlFor="howDidYouHear">
                How did you hear about us? <span className="text-destructive">*</span>
              </Label>
            </div>
            <Select
              value={watchedValues?.howDidYouHear || ''}
              onValueChange={(value) =>
                setValue('contactInfo.howDidYouHear', value, { shouldValidate: true })
              }
            >
              <SelectTrigger
                id="howDidYouHear"
                className={cn(
                  'w-full',
                  contactInfoErrors?.howDidYouHear && 'border-destructive'
                )}
              >
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {HOW_DID_YOU_HEAR_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {contactInfoErrors?.howDidYouHear && (
              <p className="text-sm text-destructive">
                {contactInfoErrors.howDidYouHear.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Privacy Note */}
      <div className="p-4 rounded-lg bg-muted/50 border border-muted">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            By submitting, you agree to our Privacy Policy. We&apos;ll never share your information.
            Your data is secure and will only be used to contact you about your project inquiry.
          </p>
        </div>
      </div>
    </div>
  );
}
