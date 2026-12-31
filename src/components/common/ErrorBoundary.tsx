import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  private handleResetStorage = () => {
    try {
      localStorage.removeItem('gatimarg_transportation_store_v1');
    } catch (e) {
      console.error(e);
    }
    window.location.href = '/';
  };

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-charcoal-950 text-ivory-100 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-charcoal-900 border border-burgundy-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-burgundy-950 border border-burgundy-600 flex items-center justify-center mx-auto text-gold-400">
              <AlertTriangle className="w-8 h-8 text-burgundy-400" />
            </div>

            <div className="space-y-1">
              <h1 className="text-xl font-black text-ivory-100">
                Application Recovery
              </h1>
              <p className="text-xs text-charcoal-400">
                A rendering issue was prevented from causing a blank screen. Click below to reload or reset cached local data.
              </p>
            </div>

            {this.state.error && (
              <div className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-3 text-left font-mono text-xs text-burgundy-300 overflow-x-auto max-h-36">
                <div className="font-bold text-ivory-200 mb-1">
                  {this.state.error.name}: {this.state.error.message}
                </div>
                {this.state.error.stack && (
                  <pre className="text-[10px] text-charcoal-500 whitespace-pre-wrap">
                    {this.state.error.stack.slice(0, 300)}...
                  </pre>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-ivory-100 border border-charcoal-700 text-xs font-bold transition flex items-center justify-center space-x-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reload Page</span>
              </button>

              <button
                type="button"
                onClick={this.handleResetStorage}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-ivory-100 border border-burgundy-600 text-xs font-bold transition shadow-md flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-3.5 h-3.5 text-gold-400" />
                <span>Reset to Seed Data & Launch</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
