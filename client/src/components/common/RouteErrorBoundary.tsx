import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import i18n from 'i18next';
import { AlertTriangle, ArrowLeft, RefreshCw, RotateCcw } from 'lucide-react';

interface RouteErrorBoundaryProps {
  resetKey: string;
  onRetry: () => void;
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Keep error boundary calm and avoid leaking stack traces to citizen UI
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  handleTryAgain = () => {
    this.setState({ hasError: false });
    this.props.onRetry();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const t = i18n.t.bind(i18n);

    return (
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-16">
        <div
          role="alert"
          className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-6 sm:p-8 text-center space-y-4"
        >
          <div className="w-12 h-12 rounded-[12px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)] mx-auto inline-flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {t('routeError.title')}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto">
            {t('routeError.body')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={this.handleTryAgain}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[10px] bg-[var(--brand-primary)] text-[var(--ink-on-primary)] tactile-border tactile-shadow-sm tactile-press font-semibold text-sm cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('routeError.retry')}</span>
            </button>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press font-semibold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('routeError.seeAllServices')}</span>
            </Link>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] font-semibold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('routeError.reloadApp')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
