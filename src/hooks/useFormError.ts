'use client';

import { useState, useCallback } from 'react';
import { ErrorEvents } from '@/lib/analytics';

export interface FormError {
  field?: string;
  message: string;
  type: 'validation' | 'network' | 'server';
}

export function useFormError(formName: string) {
  const [error, setError] = useState<FormError | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const setFieldError = useCallback(
    (fieldName: string, message: string, type: 'validation' | 'network' | 'server' = 'validation') => {
      const formError: FormError = {
        field: fieldName,
        message,
        type,
      };

      setError(formError);

      // Track the error in analytics
      ErrorEvents.formError(formName, fieldName, type);
    },
    [formName]
  );

  const setNetworkError = useCallback(
    (message: string = 'Network error. Please check your connection and try again.') => {
      const formError: FormError = {
        message,
        type: 'network',
      };

      setError(formError);
      ErrorEvents.formError(formName, 'network', 'network');
    },
    [formName]
  );

  const setServerError = useCallback(
    (message: string = 'Server error. Please try again later.') => {
      const formError: FormError = {
        message,
        type: 'server',
      };

      setError(formError);
      ErrorEvents.formError(formName, 'server', 'server');
    },
    [formName]
  );

  const clearError = useCallback(() => {
    setError(null);
    setIsRetrying(false);
  }, []);

  const retry = useCallback(() => {
    setIsRetrying(true);
    setError(null);
  }, []);

  return {
    error,
    setFieldError,
    setNetworkError,
    setServerError,
    clearError,
    retry,
    isRetrying,
    hasError: error !== null,
  };
}
