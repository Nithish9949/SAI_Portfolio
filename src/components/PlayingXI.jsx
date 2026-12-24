import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Coffee, Database, Cpu, BarChart3, Mic, Eye, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = { Terminal, Coffee, Database, Cpu, BarChart3, Mic, Eye, Code2 };

export default function PlayingXI() {
  const populatedGroups = portfolioData.skillCategories.filter((g) => g.items.length > 0);
  const categories = ['All', ...populatedGroups.map((g) => g.category)];
  const [selected, setSelected] = useState('All');

  const visibleSkills = (selected === 'All'
    ? populatedGroups
    : populatedGroups.filter((g) => g.category === selected)
  ).flatMap((g) => g.items.map((item) => ({ ...item, category: g.category })));

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
              03 // Technical Arsenal
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">My Playing XI</h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Core languages, database fundamentals, computer science concepts, and applied tools from verified project and certification work.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter skills by category">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={
                  active
                    ? 'px-4 py-2 rounded-xl text-xs font-mono font-semibold tracking-wide bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 transition-all'
                    : 'px-4 py-2 rounded-xl text-xs font-mono font-medium tracking-wide bg-stadium/80 text-slate-300 border border-slate-800 hover:border-emerald-500/40 hover:text-white transition-all'
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleSkills.map((skill, idx) => {
            const Icon = ICONS[skill.icon] || Code2;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={`${skill.category}-${skill.name}`}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-500">#{num}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{skill.name}</h3>
                  <p className="mt-0.5 font-mono text-[11px] text-emerald-400">{skill.role}</p>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{skill.detail}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {skill.category}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
