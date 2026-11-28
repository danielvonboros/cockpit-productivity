import { Component, type ReactNode } from 'react';
import { dashboardContent } from '../../content/dashboard';

interface TileBoundaryProps {
  label: string;
  children: ReactNode;
}

// Eine kaputte Kachel darf nie den ganzen neuen Tab leer machen
export class TileBoundary extends Component<TileBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="tile tile--failed" aria-label={this.props.label}>
        <h2 className="label">{this.props.label}</h2>
        <p className="empty">{dashboardContent.tileFailed}</p>
        <button type="button" className="btn" onClick={() => this.setState({ failed: false })}>
          {dashboardContent.retry}
        </button>
      </section>
    );
  }
}
