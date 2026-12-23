import * as React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { LoadingState } from '@/components/ui';
import { useAppStore } from '@/lib/store';
import { ErrorBoundary } from './ErrorBoundary';
import { AppRoutes } from './routes';

export function App(): React.ReactElement {
  const hydrated = useAppStore((s) => s.hydrated);
  const hydrate = useAppStore((s) => s.hydrate);

  React.useEffect(() => {
    void hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <LoadingState />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
