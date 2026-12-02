import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#05060a] px-6 text-center text-[#f4f5f7]">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#b6ff4a]">
            PIXEL AGENCY
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold">
            Something interrupted the page view
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#a5acb9]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-md bg-[#b6ff4a] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#05060a]"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
