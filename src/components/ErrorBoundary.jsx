import { Component } from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled page error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-[70vh] flex items-center justify-center bg-white px-6 py-24 text-center">
          <div className="max-w-md rounded-3xl border border-black/10 bg-white p-8 sm:p-10 shadow-sm">
            <span className="inline-block rounded-full bg-[#FFEBEE] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#D32F2F]">
              Something went wrong
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-[#0A0A0A]">
              Unable to load this page
            </h1>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Please reload the page or return to the homepage. If the issue persists, contact our team.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="rounded-full bg-[#D32F2F] px-6 py-3 text-sm font-bold text-white hover:bg-[#B71C1C] transition-colors"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-[#0A0A0A] hover:border-[#D32F2F] hover:text-[#D32F2F] transition-colors"
              >
                Go Home
              </Link>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
