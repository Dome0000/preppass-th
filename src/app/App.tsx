import * as React from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { useAppStore } from '@/lib/store';
import { ErrorBoundary } from './ErrorBoundary';
import { AppRoutes } from './routes';

function ScrollToTopOnNavigate(): null {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export function App(): React.ReactElement {
  const hydrate = useAppStore((s) => s.hydrate);

  React.useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <ErrorBoundary>
      <BrowserRouter
        basename={import.meta.env.BASE_URL}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ScrollToTopOnNavigate />
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
