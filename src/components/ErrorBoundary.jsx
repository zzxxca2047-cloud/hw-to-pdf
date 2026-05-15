import { Component } from 'react';
import { translations } from '../translations';
import { resolveLang } from '../utils/resolveLang';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  getMessages() {
    const lang = resolveLang();
    const t = translations[lang] || translations.ar;

    return {
      title: t.errorBoundaryTitle,
      description: t.errorBoundaryDescription,
      action: t.errorBoundaryAction,
    };
  }

  render() {
    if (this.state.hasError) {
      const messages = this.getMessages();
      return (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-main)' }}>
          <h2 style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{messages.title}</h2>
          <p style={{ marginBottom: '1rem' }}>{messages.description}</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            {messages.action}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
