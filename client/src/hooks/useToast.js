import { useEffect, useState } from 'react';

export const useToast = () => {
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setToast('');
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [toast]);

  return {
    toast,
    showToast: setToast,
    clearToast: () => setToast(''),
  };
};
