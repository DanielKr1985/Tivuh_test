import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary', error);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center container-px">
          <div className="card-surface p-10 max-w-lg text-center">
            <h1 className="font-heading text-3xl text-cream mb-3">משהו השתבש</h1>
            <p className="text-cream-muted mb-6">
              אירעה שגיאה בלתי צפויה. רענן את הדף או נסה שוב מאוחר יותר.
            </p>
            <button onClick={() => location.reload()} className="btn-gold">
              רענן דף
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
