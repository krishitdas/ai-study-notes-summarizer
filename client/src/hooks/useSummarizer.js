import { useEffect, useMemo, useState } from 'react';
import { summarizeNotes } from '../services/api.js';

const textMessages = ['Understanding Notes', 'Generating Summary', 'Generating Quiz', 'Almost Finished'];
const pdfMessages = ['Uploading PDF', 'Extracting Text', 'Understanding Notes', 'Generating Summary', 'Generating Quiz', 'Almost Finished'];

export const useSummarizer = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [messageSet, setMessageSet] = useState(textMessages);
  const [error, setError] = useState('');

  const progressMessage = useMemo(() => messageSet[Math.min(phaseIndex, messageSet.length - 1)], [messageSet, phaseIndex]);

  useEffect(() => {
    if (!isLoading) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setPhaseIndex((current) => Math.min(current + 1, messageSet.length - 1));
    }, 1400);

    return () => window.clearInterval(timer);
  }, [isLoading, messageSet.length]);

  const summarize = async (payload) => {
    setIsLoading(true);
    setError('');
    setPhaseIndex(0);
    setMessageSet(payload.mode === 'pdf' ? pdfMessages : textMessages);

    try {
      return await summarizeNotes(payload);
    } catch (requestError) {
      const message =
        requestError.response?.data?.message ||
        requestError.message ||
        'Network failure. Please check your connection and try again.';
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    summarize,
    isLoading,
    progressMessage,
    error,
    clearError: () => setError(''),
  };
};
