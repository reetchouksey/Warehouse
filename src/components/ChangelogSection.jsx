import { CHANGELOG_ITEMS } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ChangelogSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="changelog" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'visible' : ''}`}>
        <div className="cap-header" style={{ marginBottom: 32 }}>
          <span className="eyebrow">Changelog</span>
          <h2>Recent platform and vision milestones.</h2>
        </div>

        <div className="changelog-list">
          {CHANGELOG_ITEMS.map((item) => (
            <div key={item.area} className="changelog-row">
              <span className="changelog-date">{item.date}</span>
              <strong className="changelog-area">{item.area}</strong>
              <span className="changelog-summary">{item.summary}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

