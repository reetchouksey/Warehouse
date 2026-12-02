import { useState } from 'react';
import { ArrowRight, BookOpen, Camera, Check, ChevronLeft, ChevronRight, Cpu, HardDrive, ShieldCheck } from 'lucide-react';
import { HERO_CONTENT } from '../data/landingContent';
import { WarehouseLiveVisual } from './WarehouseLiveVisual';

const HERO_CHECK_ITEMS = [
  'Works smoothly even without internet',
  'Uses your existing warehouse cameras',
  'Audit-ready proof for every dispatch',
];

const HERO_TRUST_BADGES = [
  { icon: Camera, label: 'Existing CCTV Ready', detail: 'Zero costly camera upgrades' },
  { icon: Cpu, label: 'Automated Tallying', detail: 'Accurate bag & vehicle counts' },
  { icon: HardDrive, label: 'Dispute-Proof Records', detail: 'Visual proof for every order' },
  { icon: ShieldCheck, label: 'Zero Cloud Fees', detail: 'Complete on-site data control' },
];

const HERO_FLOAT_STATS = [
  { value: '100%', label: 'On-Site Data Control' },
  { value: 'Real-Time', label: 'Loading & Gate Alerts' },
  { value: 'Verified', label: 'Supervisor-Approved Stock' },
];

const HERO_SLIDES = [
  { id: 'bay', label: 'Loading Bay', info: 'Inward & Outward Bag Counting' },
  { id: 'gate', label: 'Entry Gate', info: 'Automated Vehicle Gate Pass' },
  { id: 'depot', label: 'Storage Yard', info: 'Depot Perimeter Monitoring' },
];

export function Hero({ onOpenPilot }) {
  const [slideIndex, setSlideIndex] = useState(0);

  const prevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="top" className="hero tm-hero tm-geo-hero tm-full-bleed">
      {/* Diagonal Angled Brand Polygon (Full-Bleed Hero Left Backdrop) */}
      <div className="tm-geo-angle-bg" aria-hidden="true" />

      {/* Edge-to-Edge Grid: Full-Width Content Left, 3D Interactive Visual Right */}
      <div className="tm-geo-grid">
        {/* Left Column: Authentic Copy, CTAs, Checks, Specs & Controls */}
        <div className="tm-geo-left">
          <div className="tm-geo-left-inner">
            {/* Eyebrow Pill */}
            <div className="tm-geo-pill">
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            {/* Headline */}
            <h1 className="tm-geo-title">
              <span className="tm-geo-title-lead">{HERO_CONTENT.headlineLead}</span>
              <span className="tm-geo-title-accent">{HERO_CONTENT.headlineAccent}</span>
            </h1>

            {/* Subheadline Body */}
            <p className="tm-geo-desc">{HERO_CONTENT.subheadline}</p>

            {/* Primary & Secondary CTAs */}
            <div className="tm-geo-ctas">
              <button
                type="button"
                className="btn tm-geo-btn-primary btn-pill"
                onClick={() => onOpenPilot('Enterprise Site Pilot')}
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight size={15} />
              </button>

              <a className="btn tm-geo-btn-secondary btn-pill" href="#how-it-works">
                <BookOpen size={15} />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </div>

            {/* Operational Value Props Checklist */}
            <div className="tm-geo-checks">
              {HERO_CHECK_ITEMS.map((item) => (
                <div key={item} className="tm-geo-check-item">
                  <span className="tm-geo-check-circle" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* 4 Feature Badges in Balanced 2x2 Translucent Glass Cards */}
            <div className="tm-geo-trust-grid" aria-label="Core platform highlights">
              {HERO_TRUST_BADGES.map((badge) => {
                const BadgeIcon = badge.icon;
                return (
                  <div key={badge.label} className="tm-geo-trust-card">
                    <span className="tm-geo-trust-icon" aria-hidden="true">
                      <BadgeIcon size={18} />
                    </span>
                    <div className="tm-geo-trust-text">
                      <strong>{badge.label}</strong>
                      <span>{badge.detail}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Navigation Controls */}
            <div className="tm-geo-slider-controls">
              <div className="tm-geo-arrow-group">
                <button
                  type="button"
                  className="tm-geo-arrow-btn"
                  onClick={prevSlide}
                  aria-label="Previous warehouse zone"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="tm-geo-arrow-btn"
                  onClick={nextSlide}
                  aria-label="Next warehouse zone"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="tm-geo-slide-badge">
                <span className="tm-geo-slide-dot" />
                <span>
                  <strong>{HERO_SLIDES[slideIndex].label}</strong> · {HERO_SLIDES[slideIndex].info}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Animated Live Warehouse Visual (Bigger with Moving Truck & Gunny Bags) */}
        <div className="tm-geo-right">
          <WarehouseLiveVisual stats={HERO_FLOAT_STATS} />
        </div>
      </div>
    </section>
  );
}
