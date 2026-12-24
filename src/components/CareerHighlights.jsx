import { motion } from 'framer-motion';
import { BarChart3, ShieldCheck, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = { BarChart3, ShieldCheck, Trophy };

const ACCENTS = {
  emerald: {
    box: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    issuer: 'text-emerald-400',
  },
  sky: {
    box: 'bg-sky-500/15 border-sky-500/30 text-sky-400',
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
    issuer: 'text-sky-400',
  },
  amber: {
    box: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    issuer: 'text-amber-400',
  },
};

export default function CareerHighlights() {
  return (
    <section id="achievements" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
              05 // Honors &amp; Certifications
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Career Highlights
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
            Verified Credentials &amp; Strengths
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {portfolioData.achievements.map((item) => {
            const Icon = ICONS[item.icon] || Trophy;
            const theme = ACCENTS[item.accent] || ACCENTS.emerald;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${theme.box}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md border ${theme.badge}`}>
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className={`mt-1 font-mono text-xs ${theme.issuer}`}>{item.issuer}</p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
