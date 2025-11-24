'use client';

import * as React from 'react';
import { toast as sonnerToast } from 'sonner';

type ToastProps = {
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
};

export function useToast() {
  const toast = React.useCallback((props: ToastProps) => {
    const message = props.description
      ? `${props.title}\n${props.description}`
      : props.title || '';

    if (props.variant === 'destructive') {
      sonnerToast.error(props.title, {
        description: props.description,
      });
    } else {
      sonnerToast.success(props.title, {
        description: props.description,
      });
    }
  }, []);

  return { toast };
}
