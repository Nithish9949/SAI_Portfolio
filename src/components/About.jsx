import { motion } from 'framer-motion';
import { Target, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = { Target, Users };

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
              01 // Player Bio
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Beyond the Boundary
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400 uppercase tracking-widest">
            Mindset · Discipline · Engineering
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            {about.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-slate-200 text-base sm:text-lg leading-relaxed'
                    : 'text-slate-300 text-sm sm:text-base leading-relaxed'
                }
              >
                {text}
              </p>
            ))}
            <div className="pt-3 flex flex-wrap gap-2.5">
              {about.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={
                    i === 0
                      ? 'px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-300'
                      : 'px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-medium text-slate-200'
                  }
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {about.highlights.map((item) => {
              const Icon = ICONS[item.icon] || Target;
              const isSky = item.accent === 'sky';
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                      isSky
                        ? 'bg-sky-500/15 border-sky-500/30 text-sky-400'
                        : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
