import { Moon, Sun } from 'lucide-react';

export function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <span className="theme-toggle-icons" aria-hidden="true">
        <Sun
          size={16}
          className={`theme-icon theme-icon-sun ${isDark ? 'active' : 'inactive'}`}
        />
        <Moon
          size={16}
          className={`theme-icon theme-icon-moon ${isDark ? 'inactive' : 'active'}`}
        />
      </span>
    </button>
  );
}

