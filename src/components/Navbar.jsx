import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#academics', label: 'Scorecard' },
    { href: '#skills', label: 'Playing XI' },
    { href: '#projects', label: 'Highlights' },
    ...(portfolioData.experience.length > 0 ? [{ href: '#experience', label: 'Experience' }] : []),
    { href: '#achievements', label: 'Honors' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-xl border-slate-800/80'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-400/5 border border-emerald-500/40 flex items-center justify-center font-mono font-bold text-sm text-emerald-400 group-hover:border-emerald-400 transition-colors">
              {portfolioData.personal.initials}
            </div>
            <div className="hidden min-w-0 leading-tight xs:block sm:block">
              <span className="block font-display font-bold text-sm sm:text-base text-white">
                {portfolioData.personal.shortName}
              </span>
              <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-emerald-400/90">
                DEV · XI
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-emerald-400 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <ThemeSwitcher />
            <a
              href={portfolioData.personal.resumeUrl}
              download={portfolioData.personal.resumeFilename}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500 hover:text-slate-950 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-stadium/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-2 pb-4 space-y-1">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">Team theme</span>
            <ThemeSwitcher />
          </div>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-emerald-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href={portfolioData.personal.resumeUrl}
            download={portfolioData.personal.resumeFilename}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
          >
            <Download className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
