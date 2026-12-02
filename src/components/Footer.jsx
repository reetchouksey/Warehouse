import { BRAND } from '../data/landingContent';
import { BrandMark } from './BrandMark';

export function Footer({ onOpenPilot, onNavigateHome }) {
  return (
    <footer className="footer-transmove">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <BrandMark onClick={onNavigateHome} />
            <p className="footer-tagline">
              Automated gunny-bag counting, truck-load checks, and gate entry verification built for
              modern wheat warehouses and depots.
            </p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="#capabilities" onClick={onNavigateHome}>Capabilities</a></li>
              <li><a href="#how-it-works" onClick={onNavigateHome}>How It Works</a></li>
              <li><a href="#integrations" onClick={onNavigateHome}>Coverage</a></li>
              <li><a href="#pricing" onClick={onNavigateHome}>Pricing &amp; Pilot</a></li>
              <li>
                <button type="button" onClick={() => onOpenPilot('Enterprise Site Pilot')}>
                  Request site pilot
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact</h4>
            <ul>
              <li><a href="mailto:contact@cargoproof.in">contact@cargoproof.in</a></li>
              <li><a href="mailto:demo@cargoproof.in">demo@cargoproof.in</a></li>
              <li><a href="#contact" onClick={onNavigateHome}>Bhopal &amp; Mandideep Hub</a></li>
              <li><a href="#faq" onClick={onNavigateHome}>Common Questions</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Security &amp; Trust</h4>
            <ul>
              <li>
                <a href={BRAND.repoUrl} onClick={onNavigateHome}>
                  Product Overview
                </a>
              </li>
              <li><a href="#faq" onClick={onNavigateHome}>Privacy &amp; Worker Consent</a></li>
              <li><a href="#contact" onClick={onNavigateHome}>Onboarding Support</a></li>
              <li><span className="footer-status-text">100% Private On-Site Operation</span></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
