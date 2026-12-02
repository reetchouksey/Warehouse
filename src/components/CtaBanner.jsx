import { ArrowRight, Camera, Cpu, Database, PhoneCall, ScanLine } from 'lucide-react';
import { HERO_CONTENT, WORKS_WITH } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';

const BANNER_BADGES = [
  { icon: Camera, label: WORKS_WITH[0].name },
  { icon: Cpu, label: WORKS_WITH[1].name },
  { icon: ScanLine, label: WORKS_WITH[4].name },
  { icon: Database, label: WORKS_WITH[7].name },
];

export function CtaBanner({ onOpenPilot }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="section section-dark cta-banner-section" aria-label="Site pilot and setup call to action">
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <div className="cta-banner-transmove">
            <div className="cta-banner-left">
              <h2>Protect your warehouse stock with verified dispatch control.</h2>
              <p>Automate gunny-bag tracking, truck volume audits, and entry gate logs with zero monthly cloud fees.</p>

              <div className="cta-banner-actions">
                <button
                  type="button"
                  className="btn btn-accent btn-pill"
                  onClick={() => onOpenPilot('Enterprise Site Pilot')}
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight size={15} />
                </button>
                <a className="btn btn-navy-outline btn-pill" href="#contact">
                  <PhoneCall size={15} />
                  <span>Contact onboarding lead</span>
                </a>
              </div>
            </div>

            <div className="cta-banner-right">
              <div className="cta-banner-pills">
                {BANNER_BADGES.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={item.label} className="cta-pill-item">
                      <span className="cta-pill-icon" aria-hidden="true">
                        <ItemIcon size={14} />
                      </span>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
