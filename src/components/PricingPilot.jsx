import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';

export function PricingPilot({ onOpenPilot }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="pricing" className="section section-surface section-pricing">
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionHeader
            eyebrow="PILOT OPTIONS"
            title="Deployment & Enterprise Pilot Options"
            description="Flexible rollout options built for single warehouses and multi-depot networks."
          />

          <div className="pricing-grid">
            {PRICING_TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`pricing-card ${tier.featured ? 'featured' : ''}`}
              >
                <div className="pricing-head">
                  <span className="pricing-badge">{tier.badge}</span>
                  <h3>{tier.name}</h3>
                  <p>{tier.description}</p>
                </div>

                <div className="pricing-price">
                  <strong>{tier.price}</strong>
                  <span>/ {tier.cadence}</span>
                </div>

                <ul className="pricing-points">
                  {tier.points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} className="pricing-check" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pricing-action">
                  {tier.action === 'how-it-works' || tier.action === 'docs' ? (
                    <a className="btn btn-outline btn-pill" href="#how-it-works">
                      <span>{tier.cta}</span>
                      <ArrowRight size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-pill"
                      onClick={() => onOpenPilot(tier.name)}
                    >
                      <span>{tier.cta}</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
