'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader2, RefreshCw, ChevronRight, AlertTriangle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ProgressIndicator } from './progress-indicator';
import {
  BusinessBasics,
  CurrentSituation,
  PlatformNeeds,
  FeaturePriorities,
  Integrations,
  TimelineBudget,
  ContactInfo,
} from './form-steps';

import {
  questionnaireSchema,
  QuestionnaireFormData,
  businessBasicsSchema,
  currentSituationSchema,
  platformNeedsSchema,
  featurePrioritiesSchema,
  integrationsSchema,
  timelineBudgetSchema,
  contactInfoSchema,
} from '@/lib/validations';
import {
  trackFormStarted,
  trackFormStepCompleted,
  trackFormSubmitted,
  trackFormAbandoned,
} from '@/lib/analytics';
import { FORM_STEPS } from '@/types/questionnaire';

const STORAGE_KEY = 'peregrine-questionnaire-draft';
const TOTAL_STEPS = 7;

// Step validation schemas
const stepSchemas = [
  businessBasicsSchema,
  currentSituationSchema,
  platformNeedsSchema,
  featurePrioritiesSchema,
  integrationsSchema,
  timelineBudgetSchema,
  contactInfoSchema,
];

// Default form values
const defaultValues: QuestionnaireFormData = {
  businessBasics: {
    companyName: '',
    industry: '',
    otherIndustry: '',
    teamSize: '',
    annualRevenue: '',
    location: '',
    websiteUrl: '',
  },
  currentSituation: {
    currentTools: [],
    otherCurrentTools: '',
    whatsWorking: '',
    whatsNotWorking: '',
    painPoints: [],
    otherPainPoints: '',
  },
  platformNeeds: {
    platforms: [],
  },
  featurePriorities: {
    crmFeatures: [],
    portalFeatures: [],
    websiteFeatures: [],
  },
  integrations: {
    accounting: [],
    accountingOther: '',
    paymentProcessing: [],
    paymentProcessingOther: '',
    emailMarketing: [],
    emailMarketingOther: '',
    communication: [],
    communicationOther: '',
    otherTools: '',
  },
  timelineBudget: {
    desiredTimeline: '',
    budgetRange: '',
    monthlySubscription: '',
  },
  contactInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bestTimeToCall: '',
    howDidYouHear: '',
  },
};

interface QuestionnaireFormProps {
  onComplete?: (data: QuestionnaireFormData) => void;
}

export function QuestionnaireForm({ onComplete }: QuestionnaireFormProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [restoredFromStorage, setRestoredFromStorage] = useState(false);
  const [direction, setDirection] = useState(0); // -1 for back, 1 for forward

  const form = useForm<QuestionnaireFormData>({
    resolver: zodResolver(questionnaireSchema),
    defaultValues,
    mode: 'onChange',
  });

  const { handleSubmit, trigger, getValues, reset, watch } = form;

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.data && parsed.step) {
          reset(parsed.data);
          setCurrentStep(parsed.step);
          setRestoredFromStorage(true);
        }
      } catch (error) {
        console.error('Error restoring form data:', error);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, [reset]);

  // Save to localStorage when form values change
  const saveToStorage = useCallback(() => {
    const data = getValues();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ data, step: currentStep })
    );
  }, [getValues, currentStep]);

  // Watch for changes and save
  useEffect(() => {
    const subscription = watch(() => {
      saveToStorage();
    });
    return () => subscription.unsubscribe();
  }, [watch, saveToStorage]);

  // Also save when step changes
  useEffect(() => {
    saveToStorage();
  }, [currentStep, saveToStorage]);

  // Track form started on mount
  useEffect(() => {
    trackFormStarted();
  }, []);

  // Track form abandonment on page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Only track abandonment if form is in progress (not completed)
      if (currentStep < TOTAL_STEPS) {
        trackFormAbandoned(currentStep, FORM_STEPS[currentStep - 1]?.title || `Step ${currentStep}`);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [currentStep]);

  // Get step data key for validation
  const getStepDataKey = (step: number): keyof QuestionnaireFormData => {
    const keys: (keyof QuestionnaireFormData)[] = [
      'businessBasics',
      'currentSituation',
      'platformNeeds',
      'featurePriorities',
      'integrations',
      'timelineBudget',
      'contactInfo',
    ];
    return keys[step - 1];
  };

  // Validate current step
  const validateCurrentStep = async (): Promise<boolean> => {
    const stepKey = getStepDataKey(currentStep);
    const stepData = getValues(stepKey);
    const schema = stepSchemas[currentStep - 1];

    try {
      await schema.parseAsync(stepData);
      return true;
    } catch {
      // Trigger validation to show errors
      await trigger(stepKey);
      return false;
    }
  };

  // Handle next step
  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < TOTAL_STEPS) {
      // Track step completion
      trackFormStepCompleted(currentStep, FORM_STEPS[currentStep - 1]?.title || `Step ${currentStep}`);
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
      // Scroll to top of form
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle previous step
  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle form submission
  const onSubmit = async (data: QuestionnaireFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Track form submission with key data
      trackFormSubmitted({
        industry: data.businessBasics?.industry,
        teamSize: data.businessBasics?.teamSize,
        platforms: data.platformNeeds?.platforms,
        budget: data.timelineBudget?.budgetRange,
      });

      const response = await fetch('/api/questionnaire/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server error: ${response.status}`);
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Failed to submit application');
      }

      // Clear localStorage on successful submission
      localStorage.removeItem(STORAGE_KEY);

      if (onComplete) {
        onComplete(data);
      }

      // Redirect to thank you page
      router.push('/start/thank-you');
    } catch (error) {
      console.error('Form submission error:', error);

      // Handle different error types
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        setSubmitError('Network error. Please check your connection and try again.');
      } else if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        setSubmitError('An unexpected error occurred. Please try again.');
      }
      setIsSubmitting(false);
    }
  };

  // Start fresh
  const handleStartFresh = () => {
    localStorage.removeItem(STORAGE_KEY);
    reset(defaultValues);
    setCurrentStep(1);
    setRestoredFromStorage(false);
  };

  // Render current step component
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <BusinessBasics form={form} />;
      case 2:
        return <CurrentSituation form={form} />;
      case 3:
        return <PlatformNeeds form={form} />;
      case 4:
        return <FeaturePriorities form={form} />;
      case 5:
        return <Integrations form={form} />;
      case 6:
        return <TimelineBudget form={form} />;
      case 7:
        return <ContactInfo form={form} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Restored from storage message */}
      {restoredFromStorage && (
        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
          <p className="text-sm text-muted-foreground">
            Continuing where you left off...
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleStartFresh}
            className="text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Start Fresh
          </Button>
        </div>
      )}

      {/* Progress indicator */}
      <ProgressIndicator currentStep={currentStep} />

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step content with animation */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        {/* Submit error */}
        {submitError && (
          <div
            className="mt-6 bg-destructive/10 border border-destructive/20 rounded-lg p-4"
            role="alert"
            aria-live="assertive"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-destructive">Submission Failed</p>
                <p className="text-sm text-destructive/80 mt-1">{submitError}</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => {
                    setSubmitError(null);
                    handleSubmit(onSubmit)();
                  }}
                >
                  <RefreshCw className="w-3 h-3 mr-2" />
                  Try Again
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-8 mt-8 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          {currentStep < TOTAL_STEPS ? (
            <Button type="button" onClick={handleNext} className="gap-2">
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={isSubmitting}
              className="gap-2 w-full sm:w-auto"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
