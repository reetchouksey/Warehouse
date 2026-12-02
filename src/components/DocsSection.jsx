import { DOCS_SECTIONS } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function DocsSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="docs" className="section section-surface">
      <div ref={ref} className={`container reveal ${visible ? 'visible' : ''}`}>
        <div className="cap-header" style={{ marginBottom: 36 }}>
          <span className="eyebrow">Edge Setup &amp; API Reference</span>
          <h2>Run it on your own machine in three commands.</h2>
          <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
            Production-grade deployment commands and local REST integration endpoints for warehouse edge servers.
          </p>
        </div>

        <div className="docs-grid">
          {DOCS_SECTIONS.map((doc) => (
            <article key={doc.title} className="doc-block">
              <div className="doc-block-head">{doc.title}</div>
              <pre>{doc.code}</pre>
              <p>{doc.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

