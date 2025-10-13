'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryAsyncState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryAsyncProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; reset: () => void }>;
}

export class ErrorBoundaryAsync extends React.Component<
  ErrorBoundaryAsyncProps,
  ErrorBoundaryAsyncState
> {
  private retryTimeoutId: NodeJS.Timeout | null = null;

  constructor(props: ErrorBoundaryAsyncProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryAsyncState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Async Error Boundary caught an error:', error, errorInfo);

    // Auto-retry for network errors after 3 seconds
    if (error.message.includes('Network') || error.message.includes('fetch')) {
      this.retryTimeoutId = setTimeout(() => {
        this.setState({ hasError: false, error: undefined });
      }, 3000);
    }
  }

  componentWillUnmount() {
    if (this.retryTimeoutId) {
      clearTimeout(this.retryTimeoutId);
    }
  }

  reset = () => {
    if (this.retryTimeoutId) {
      clearTimeout(this.retryTimeoutId);
      this.retryTimeoutId = null;
    }
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || AsyncErrorFallback;
      return (
        <FallbackComponent
          error={this.state.error}
          reset={this.reset}
        />
      );
    }

    return this.props.children;
  }
}

const AsyncErrorFallback: React.FC<{ error?: Error; reset: () => void }> = ({
  error,
  reset,
}) => {
  const isNetworkError = error?.message.includes('Network') || error?.message.includes('fetch');

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-4">
        <AlertTriangle className="h-12 w-12 text-destructive" />
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2">
        {isNetworkError ? 'Network Error' : 'Loading Error'}
      </h3>

      <p className="text-muted-foreground mb-4 max-w-md">
        {isNetworkError
          ? 'Unable to load content due to a network error. Please check your connection and try again.'
          : 'There was an error loading this content. Please try again.'}
      </p>

      <div className="flex gap-2">
        <Button onClick={reset} size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Retry
        </Button>
        {isNetworkError && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </Button>
        )}
      </div>
    </div>
  );
};