/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  state: ErrorBoundaryState = { hasError: false, message: '' };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred while loading this page.'
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F4] text-[#0B2545] flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-white border border-[#E4DDD1] rounded-lg p-8 space-y-4 text-center shadow-sm">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Clear Impact Services Limited
            </span>
            <h1 className="font-display text-2xl font-semibold text-[#0B2545]">
              Something interrupted this page
            </h1>
            <p className="text-sm text-[#4A5A70] leading-relaxed">
              We could not complete the last request cleanly. Please refresh the page or return home.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="border border-[#D7CFC2] hover:border-[#0B2545] text-[#0B2545] text-sm font-semibold px-5 py-2.5 rounded-md"
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
