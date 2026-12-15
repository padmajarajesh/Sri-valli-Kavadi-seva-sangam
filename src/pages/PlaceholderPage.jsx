import { Link } from 'react-router-dom';

/** Temporary page for sections that are built in later phases. */
export default function PlaceholderPage({ title, message = 'This page is being prepared. Please visit again soon.' }) {
  return (
    <main>
      <h1 className="visually-hidden">{title}</h1>
      <section className="section section--cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: 'var(--space-5)', color: 'var(--color-ink-muted)' }}>
            <strong style={{ color: 'var(--color-violet)' }}>{title}</strong>
            <br />
            {message}
          </p>
          <Link to="/" className="btn btn--outline">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
