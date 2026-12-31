import { Component, type ErrorInfo, type ReactNode } from 'react';
import { FIREBASE_PROJECT_ID, FIRESTORE_DATABASE_ID } from '../lib/firebase';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
  isQuotaError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
    isQuotaError: false,
  };

  static getDerivedStateFromError(error: Error): State {
    const raw = error?.message || 'Something went wrong.';
    const isQuotaError = raw.includes('Quota exceeded');
    let friendly = 'Something went wrong while loading this screen.';
    if (isQuotaError) {
      friendly =
        'Daily cloud database quota has been reached. Quota resets tomorrow at midnight Pacific.';
    } else {
      try {
        const parsed = JSON.parse(raw) as { error?: string; operationType?: string };
        if (parsed && typeof parsed.error === 'string') {
          friendly = parsed.error.includes('permission')
            ? 'You do not have permission for this action. Please sign in with a verified Google account.'
            : parsed.error;
        }
      } catch {
        friendly = raw;
      }
    }
    return {
      hasError: true,
      message: friendly,
      isQuotaError,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App ErrorBoundary caught:', error, info.componentStack);
  }

  handleReload = (): void => {
    this.setState({ hasError: false, message: '', isQuotaError: false });
    window.location.reload();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const upgradeUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data?openUpgradeDialog=true`;

    return (
      <div className="min-h-screen bg-nobic-bg text-nobic-ink flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="cut-corner bg-nobic-card max-w-md w-full p-6 space-y-4">
          <h1 className="font-display font-bold text-[22px] text-nobic-ink">
            {this.state.isQuotaError ? 'Cloud Quota Reached' : 'Unable to Continue'}
          </h1>
          <p className="text-[14px] text-nobic-muted leading-relaxed">{this.state.message}</p>
          {this.state.isQuotaError ? (
            <a
              href={upgradeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[13px] font-medium text-nobic-accent-text hover:underline"
            >
              View Firestore usage in Firebase Console
            </a>
          ) : null}
          <button
            type="button"
            onClick={this.handleReload}
            className="cut-corner w-full min-h-[48px] bg-nobic-accent hover:bg-nobic-accent-hover text-nobic-accent-ink font-display font-bold text-[15px] uppercase tracking-wider px-5 py-2.5 cursor-pointer"
          >
            Reload App
          </button>
        </div>
      </div>
    );
  }
}
