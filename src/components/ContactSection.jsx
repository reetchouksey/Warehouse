import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';

export function ContactSection({ onOpenPilot }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="contact" className="section section-canvas tm-contact-section">
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionHeader
            eyebrow="DEPOT SUPPORT"
            title="Connect with our warehouse onboarding team."
            description="Have questions about bay setup, mandi order books, or scheduling an on-site pilot? Speak directly with our specialists."
          />

          <div className="tm-contact-grid">
            {/* Card 1: Direct Onboarding Desk */}
            <div className="tm-contact-card">
              <div className="tm-contact-icon" aria-hidden="true">
                <Mail size={22} />
              </div>
              <div className="tm-contact-body">
                <span className="tm-contact-label">Onboarding &amp; Support Desk</span>
                <a href={`mailto:${CONTACT_INFO.email}`} className="tm-contact-val">
                  {CONTACT_INFO.email}
                </a>
                <p className="tm-contact-sub">{CONTACT_INFO.hours}</p>
              </div>
            </div>

            {/* Card 2: Demo & Inquiries Email */}
            <div className="tm-contact-card">
              <div className="tm-contact-icon" aria-hidden="true">
                <Phone size={22} />
              </div>
              <div className="tm-contact-body">
                <span className="tm-contact-label">Direct Pilot Inquiries</span>
                <div className="tm-contact-val-text">{CONTACT_INFO.phone}</div>
                <p className="tm-contact-sub">Central onboarding desk · Direct replies within 12h</p>
              </div>
            </div>

            {/* Card 3: Regional Hub */}
            <div className="tm-contact-card">
              <div className="tm-contact-icon" aria-hidden="true">
                <MapPin size={22} />
              </div>
              <div className="tm-contact-body">
                <span className="tm-contact-label">Central Regional Hub</span>
                <div className="tm-contact-val-text">{CONTACT_INFO.address}</div>
                <p className="tm-contact-sub">Bhopal · Mandideep · Sehore · Raisen Corridor</p>
              </div>
            </div>

            {/* Card 4: On-Site Pilot Booking */}
            <div className="tm-contact-card tm-contact-card-highlight">
              <div className="tm-contact-icon" aria-hidden="true">
                <Clock size={22} />
              </div>
              <div className="tm-contact-body">
                <span className="tm-contact-label">On-Site Warehouse Pilot</span>
                <div className="tm-contact-val-text">24–48h Setup Window</div>
                <p className="tm-contact-sub">{CONTACT_INFO.pilotTurnaround}</p>
                <button
                  type="button"
                  className="btn btn-primary btn-pill tm-contact-btn"
                  onClick={() => onOpenPilot('Enterprise Site Pilot')}
                >
                  <span>Request on-site pilot</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

