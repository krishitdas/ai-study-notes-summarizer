import { useState } from 'react';
import HomePage from './pages/HomePage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import Toast from './components/Toast.jsx';
import { useSummarizer } from './hooks/useSummarizer.js';
import { useToast } from './hooks/useToast.js';

function App() {
  const [result, setResult] = useState(null);
  const { toast, showToast, clearToast } = useToast();
  const { summarize, isLoading, progressMessage, error, clearError } = useSummarizer();

  const handleSummarize = async (payload) => {
    clearError();
    const data = await summarize(payload);
    if (data) {
      setResult(data);
    }
  };

  const handleReset = () => {
    clearError();
    setResult(null);
  };

  return (
    <>
      {result ? (
        <ResultsPage result={result} onBack={handleReset} onToast={showToast} />
      ) : (
        <HomePage
          onSubmit={handleSummarize}
          isLoading={isLoading}
          progressMessage={progressMessage}
          error={error}
          onClearError={clearError}
        />
      )}
      <Toast toast={toast} onClose={clearToast} />
    </>
  );
}

export default App;
