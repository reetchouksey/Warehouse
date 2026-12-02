import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';

const STEPS = [
  {
    number: '01',
    stepTag: 'STEP 01 · CAMERA CONNECTION',
    title: 'Connect Existing Bay Cameras',
    image:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Security camera installed at warehouse loading bay',
    description:
      'Link the standard security cameras already monitoring your loading bays and entry gates. No expensive specialty hardware upgrades or complex depot rewiring required.',
    highlight: 'Zero new camera purchases needed',
  },
  {
    number: '02',
    stepTag: 'STEP 02 · ON-SITE VERIFICATION',
    title: 'Run Automated Tallying On-Site',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Warehouse team reviewing live dispatch tracking',
    description:
      'CargoProof tracks gunny-bag movements, truck volumes, and gate traffic directly inside your warehouse—operating smoothly even without internet.',
    highlight: '100% offline with zero monthly cloud fees',
  },
  {
    number: '03',
    stepTag: 'STEP 03 · AUDIT & RECONCILIATION',
    title: 'Supervisor Verified Dispatch',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Warehouse supervisor confirming gunny bag order tally before dispatch',
    description:
      'Supervisors quickly review tagged clips, confirm gunny-bag inward/outward counts against daily mandi manifests, and keep audit-ready proof before trucks depart.',
    highlight: 'Audit-ready dispatch records for every order',
  },
];

export function HowItWorksSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="how-it-works" className="section section-subtle tm-how-it-works-section">
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionHeader
            eyebrow="DEPOT WORKFLOW"
            title="How CargoProof fits into your warehouse bays."
            description="Connect your existing cameras and start verifying dispatches without rewiring your depot or paying cloud subscriptions."
          />

          <div className="tm-steps-grid">
          {STEPS.map((step) => (
            <article key={step.number} className="tm-step-card">
              {/* Photographic Header with Floating Number Badge */}
              <div className="tm-step-header-wrap">
                <div className="tm-step-img-frame">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="tm-step-img"
                    loading="lazy"
                  />
                </div>
                <div className="tm-step-number-badge" aria-label={`Step ${step.number}`}>
                  <span>{step.number}</span>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="tm-step-body">
                <div className="tm-step-tag">{step.stepTag}</div>
                <h3 className="tm-step-title">{step.title}</h3>
                <p className="tm-step-desc">{step.description}</p>

                <div className="tm-step-highlight">
                  <span className="tm-highlight-check" aria-hidden="true">✓</span>
                  <span>{step.highlight}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
}
