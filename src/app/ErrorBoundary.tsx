import * as React from 'react';
import { ErrorState } from '@/components/ui';
import { STRINGS } from '@/lib/strings';

interface State {
  hasError: boolean;
  message?: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-lg px-4 py-16">
          <ErrorState
            title={STRINGS.common.errorTitle}
            message={this.state.message ?? STRINGS.common.errorGeneric}
            onRetry={() => window.location.reload()}
          />
        </div>
      );
    }
    return this.props.children;
  }
}
