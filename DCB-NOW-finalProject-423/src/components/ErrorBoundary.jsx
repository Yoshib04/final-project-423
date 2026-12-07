import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f7f6f3] dark:bg-[#0c0c0c] text-[#141414] dark:text-[#f5f5f5] p-6">
          <div className="max-w-lg w-full rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-8 text-center space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
              Workspace Notice
            </p>
            <h1 className="font-serif text-3xl">Something went wrong</h1>
            <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white text-[11px] font-medium uppercase tracking-[0.16em] cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
