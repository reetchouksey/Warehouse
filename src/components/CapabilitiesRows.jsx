import {
  ArrowRight,
  CheckCircle2,
  ScanFace,
  ShieldCheck,
  Truck,
  Waypoints,
} from 'lucide-react';
import { CAPABILITIES } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';

const CAP_ICONS = {
  boundary: Waypoints,
  truck: Truck,
  anpr: ShieldCheck,
  'face-checks': ScanFace,
};

const CAP_PHOTOS = {
  boundary:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  truck:
    'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
  anpr:
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
  'face-checks':
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
};

export function CapabilitiesRows() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="capabilities" className="section section-surface tm-services-section">
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionHeader
            eyebrow="DEPOT SOLUTIONS"
            title="Four core warehouse movement verifications."
            description="Each module built around clear visual proof, reliable on-site execution, and supervisor confirmation."
            action={
              <a href="#how-it-works" className="section-action-link">
                <span>See how deployment works</span>
                <ArrowRight size={14} />
              </a>
            }
          />

          <div className="tm-services-grid">
            {CAPABILITIES.map((cap) => {
              const Icon = CAP_ICONS[cap.id] || CheckCircle2;
              const photoUrl = CAP_PHOTOS[cap.id];

              return (
                <article key={cap.id} className="tm-service-card">
                  {/* Visual Header with Floating Icon Badge */}
                  <div className="tm-service-header-wrap">
                    <div className="tm-service-img-frame">
                      <img
                        src={photoUrl}
                        alt={cap.title}
                        className="tm-service-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="tm-service-icon-badge" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="tm-service-body">
                    {/* Category Metadata */}
                    <div className="service-card-meta">
                      <span className="service-meta-tag">
                        MODULE {cap.number} · {cap.tag}
                      </span>
                    </div>

                    <h3 className="tm-service-title">{cap.title}</h3>
                    <p className="tm-service-desc">{cap.description}</p>

                    <ul className="service-specs">
                      {cap.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>

                    {/* Clean Bottom Learn More Link */}
                    <div className="service-card-footer">
                      <a className="service-learn-link" href="#how-it-works">
                        <span>Learn how it works</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
