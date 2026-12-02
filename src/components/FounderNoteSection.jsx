import { ArrowRight, Check, Minus } from 'lucide-react';
import { FOUNDER_NOTE } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';

export function FounderNoteSection({ onOpenPilot }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="why-choose" className="section section-dark tm-why-choose-section">
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <div className="tm-why-choose-grid">
            {/* Column 1: Left Copy & Stats */}
            <div className="tm-wc-left">
              <span className="tm-eyebrow tm-eyebrow-light">
                {FOUNDER_NOTE.eyebrow}
              </span>
              <h2 className="tm-wc-title">{FOUNDER_NOTE.title}</h2>

              <div className="navy-paragraphs">
                {FOUNDER_NOTE.paragraphs.map((text) => (
                  <p key={text.slice(0, 32)} className="tm-wc-paragraph">
                    {text}
                  </p>
                ))}
              </div>

              <div className="tm-wc-signature">
                {FOUNDER_NOTE.signature}
              </div>

              {onOpenPilot && (
                <button
                  type="button"
                  className="btn btn-primary btn-pill tm-wc-cta"
                  onClick={() => onOpenPilot('Guided Site Pilot')}
                >
                  <span>Request site pilot</span>
                  <ArrowRight size={14} />
                </button>
              )}

              <div className="tm-wc-stats">
                <div className="tm-wc-stat">
                  <strong>100%</strong>
                  <span>On-Site Control</span>
                </div>
                <div className="tm-wc-stat">
                  <strong>0</strong>
                  <span>Cloud Fees</span>
                </div>
                <div className="tm-wc-stat">
                  <strong>24/7</strong>
                  <span>Bay &amp; Gate Tracking</span>
                </div>
              </div>
            </div>

            {/* Column 2: Center Supervisor Photo with Verified Stamp */}
            <div className="tm-wc-center">
              <div className="tm-supervisor-frame">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                  alt="CargoProof warehouse supervisor reviewing dispatch operations with tablet"
                  className="tm-supervisor-img"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 3: Right Feature Stack */}
            <div className="tm-wc-right">
              <h3 className="tm-wc-stack-title">
                {FOUNDER_NOTE.builtForTitle}
              </h3>

              <div className="tm-feature-stack">
                {FOUNDER_NOTE.builtFor.map((item) => (
                  <div key={item} className="tm-feature-item">
                    <span className="tm-feature-circle" aria-hidden="true">
                      <Check size={16} />
                    </span>
                    <div className="tm-feature-text">
                      <p>{item}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tm-not-for-box">
                <h4 className="tm-not-for-title">
                  {FOUNDER_NOTE.notForTitle}
                </h4>
                <ul className="tm-not-for-list">
                  {FOUNDER_NOTE.notFor.map((item) => (
                    <li key={item} className="tm-not-for-item">
                      <Minus size={12} color="#ef4444" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
