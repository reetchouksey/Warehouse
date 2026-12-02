import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/landingContent';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ theme, onToggleTheme, onOpenPilot, onNavigateHome }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <BrandMark onClick={onNavigateHome} />

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={onNavigateHome}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            className="btn btn-accent btn-pill"
            onClick={() => onOpenPilot('Enterprise Site Pilot')}
          >
            <span>Request pilot</span>
            <ArrowRight size={14} />
          </button>

          <button
            type="button"
            className="icon-btn mobile-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => {
              setMenuOpen(false);
              onNavigateHome();
            }}
          >
            {link.label}
          </a>
        ))}
        <div className="mobile-theme-row">
          <span>Appearance</span>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
        <button
          type="button"
          className="btn btn-accent btn-pill"
          onClick={() => {
            setMenuOpen(false);
            onOpenPilot('Enterprise Site Pilot');
          }}
        >
          Request pilot
        </button>
      </div>
    </header>
  );
}
