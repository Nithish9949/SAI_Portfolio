import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;
  return (
    <footer className="border-t border-slate-800/80 bg-obsidian py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-emerald-400">{personal.initials}</span>
          <span className="text-slate-600">·</span>
          <p className="text-xs text-slate-400">{personal.fullName} — Software Developer Portfolio</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <a href="#hero" className="hover:text-emerald-400 transition-colors">Top</a>
          <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
          {personal.linkedin && (
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
              LinkedIn
            </a>
          )}
          <a href={`mailto:${personal.email}`} className="hover:text-emerald-400 transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}
