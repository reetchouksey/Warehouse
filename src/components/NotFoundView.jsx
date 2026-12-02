import { ArrowLeft } from 'lucide-react';

export function NotFoundView({ onBackHome }) {
  return (
    <section className="container not-found" aria-labelledby="not-found-title">
      <span className="eyebrow">Error 404 · Page Not Found</span>
      <h1 id="not-found-title">This warehouse route does not exist.</h1>
      <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>
        The URL you requested could not be matched to a CargoProof landing section. Return to the
        overview or jump straight to the system documentation.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <a className="btn btn-primary btn-pill" href="#top" onClick={onBackHome}>
          <ArrowLeft size={15} />
          Back to CargoProof home
        </a>
        <a className="btn btn-outline btn-pill" href="#how-it-works" onClick={onBackHome}>
          See how it works
        </a>
      </div>
    </section>
  );
}

