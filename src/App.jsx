import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CapabilitiesRows } from './components/CapabilitiesRows';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FounderNoteSection } from './components/FounderNoteSection';
import { WorksWithStrip } from './components/WorksWithStrip';
import { PricingPilot } from './components/PricingPilot';
import { ContactSection } from './components/ContactSection';
import { FaqAccordion } from './components/FaqAccordion';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { PilotModal } from './components/PilotModal';
import { NotFoundView } from './components/NotFoundView';

// Theme reveal animation settings (matches CSS vars in src/styles/tokens.css)
const THEME_STORAGE_KEY = 'cargoproof-theme';
const THEME_REVEAL_DURATION_MS = 800;
const THEME_REVEAL_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const THEME_FALLBACK_DURATION_MS = 500;
const THEME_REDUCED_DURATION_MS = 150;

function readInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access restrictions.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function writeThemeToDom(nextTheme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', nextTheme);
  root.style.colorScheme = nextTheme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage write failures.
  }
}

const KNOWN_HASHES = new Set([
  '',
  '#top',
  '#capabilities',
  '#how-it-works',
  '#why-choose',
  '#integrations',
  '#pricing',
  '#contact',
  '#faq',
]);

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const isTransitioningRef = useRef(false);
  const [pilotModalOpen, setPilotModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Guided Site Pilot');
  const [is404, setIs404] = useState(() => {
    if (typeof window === 'undefined') return false;
    const { pathname, hash } = window.location;
    return pathname !== '/' || (hash && !KNOWN_HASHES.has(hash));
  });

  useEffect(() => {
    writeThemeToDom(theme);
  }, [theme]);

  const applyTheme = (nextTheme) => {
    writeThemeToDom(nextTheme);
    setTheme(nextTheme);
  };

  const handleToggleTheme = async (event) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const root = document.documentElement;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      root.classList.add('theme-reduced-fade');
      applyTheme(nextTheme);
      window.setTimeout(() => {
        root.classList.remove('theme-reduced-fade');
        isTransitioningRef.current = false;
      }, THEME_REDUCED_DURATION_MS);
      return;
    }

    if (typeof document.startViewTransition === 'function') {
      const rect = event?.currentTarget?.getBoundingClientRect?.();
      const hasRect = rect && (rect.width > 0 || rect.height > 0);
      const x = hasRect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = hasRect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.style.setProperty('--reveal-origin-x', `${x}px`);
      root.style.setProperty('--reveal-origin-y', `${y}px`);
      root.style.setProperty('--reveal-max-radius', `${maxRadius}px`);

      try {
        const transition = document.startViewTransition(() => {
          flushSync(() => {
            applyTheme(nextTheme);
          });
        });

        await transition.ready;
        const animation = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: THEME_REVEAL_DURATION_MS,
            easing: THEME_REVEAL_EASING,
            pseudoElement: '::view-transition-new(root)',
          }
        );

        animation.onfinish = () => {
          isTransitioningRef.current = false;
        };
        animation.oncancel = () => {
          isTransitioningRef.current = false;
        };
        return;
      } catch {
        // Fallback below
      }
    }

    // Standard CSS fallback
    root.classList.add('theme-transitioning');
    applyTheme(nextTheme);
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
      isTransitioningRef.current = false;
    }, THEME_FALLBACK_DURATION_MS);
  };

  useEffect(() => {
    const syncRoute = () => {
      const { pathname, hash } = window.location;
      setIs404(pathname !== '/' || (hash && !KNOWN_HASHES.has(hash)));
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleOpenPilot = (plan = 'Guided Site Pilot') => {
    setSelectedPlan(plan);
    setPilotModalOpen(true);
  };

  const handleNavigateHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setIs404(false);
  };

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenPilot={handleOpenPilot}
        onNavigateHome={handleNavigateHome}
      />

      <main>
        {is404 ? (
          <NotFoundView onBackHome={handleNavigateHome} />
        ) : (
          <>
            {/* 1. Hero: Know what crossed your warehouse bay with Fleet/Bay Photo & Floating Stats */}
            <Hero onOpenPilot={handleOpenPilot} />

            {/* 2. Core Modules: 4 Photographic Service Cards with Overlapping Badges */}
            <CapabilitiesRows />

            {/* 3. Simple 3-Step Process: How CargoProof Integrates */}
            <HowItWorksSection />

            {/* 4. Why We Built This: Full-Bleed Deep Navy Band with Supervisor Photo & 3 Columns */}
            <FounderNoteSection onOpenPilot={handleOpenPilot} />

            {/* 5. Supported Hardware & Models: 8 Compact White Cards matching reference */}
            <WorksWithStrip />

            {/* 6. Deployment & Pilot Pricing: Clean White Cards with Checks */}
            <PricingPilot onOpenPilot={handleOpenPilot} />

            {/* 7. Direct Contact & Deployment Team Details */}
            <ContactSection onOpenPilot={handleOpenPilot} />

            {/* 8. Technical FAQ Accordion */}
            <FaqAccordion />

            {/* 9. Ready to Reconcile? Dark CTA Banner with Badges */}
            <CtaBanner onOpenPilot={handleOpenPilot} />
          </>
        )}
      </main>

      <Footer
        onOpenPilot={handleOpenPilot}
        onNavigateHome={handleNavigateHome}
      />

      <PilotModal
        isOpen={pilotModalOpen}
        initialPlan={selectedPlan}
        onClose={() => setPilotModalOpen(false)}
      />
    </>
  );
}
