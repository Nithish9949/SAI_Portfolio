import { useEffect, useRef, useState } from 'react';
import { Check, Palette } from 'lucide-react';

export const themes = [
  { id: 'classic', name: 'Classic Emerald', short: 'Emerald', color: '#34d399' },
  { id: 'srh', name: 'Sunrisers Hyderabad', short: 'SRH', color: '#ff6b00' },
  { id: 'rcb', name: 'Royal Challengers', short: 'RCB', color: '#ef4444' },
  { id: 'csk', name: 'Chennai Super Kings', short: 'CSK', color: '#facc15' },
  { id: 'mi', name: 'Mumbai Indians', short: 'MI', color: '#38bdf8' },
  { id: 'gt', name: 'Gujarat Titans', short: 'GT', color: '#0ea5e9' },
];

export function applyTheme(themeId) {
  const theme = themes.find((item) => item.id === themeId) || themes[0];
  document.documentElement.dataset.theme = theme.id;
  localStorage.setItem('portfolio-theme', theme.id);
  return theme;
}

export default function ThemeSwitcher({ compact = false }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => localStorage.getItem('portfolio-theme') || 'classic');
  const rootRef = useRef(null);

  useEffect(() => {
    applyTheme(active);
  }, [active]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);

  const selectTheme = (themeId) => {
    setActive(themeId);
    setOpen(false);
  };

  const activeTheme = themes.find((theme) => theme.id === active) || themes[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Change cricket team theme"
        aria-expanded={open}
        className={
          compact
            ? 'flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#05080f]/55 text-slate-300 backdrop-blur hover:border-[var(--accent)] hover:text-[var(--accent)]'
            : 'flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-2.5 py-2 text-xs font-semibold text-slate-300 hover:border-[var(--accent)] hover:text-white'
        }
      >
        {compact ? (
          <Palette className="h-4 w-4" />
        ) : (
          <>
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeTheme.color }} />
            <span className="hidden xl:inline">{activeTheme.short}</span>
          </>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-[70] w-[245px] rounded-2xl border border-white/10 bg-[#09101d]/95 p-2 shadow-2xl backdrop-blur-xl">
          <p className="px-2 pb-2 pt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
            Cricket team theme
          </p>
          {themes.map((theme) => (
            <button
              type="button"
              key={theme.id}
              onClick={() => selectTheme(theme.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                active === theme.id ? 'bg-white/[0.07] text-white' : 'text-slate-300 hover:bg-white/[0.05]'
              }`}
            >
              <span className="h-8 w-8 rounded-lg border border-white/10" style={{ background: `linear-gradient(135deg, ${theme.color}, #0f172a)` }} />
              <span className="flex-1 text-sm font-semibold">{theme.name}</span>
              {active === theme.id && <Check className="h-4 w-4" style={{ color: theme.color }} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
