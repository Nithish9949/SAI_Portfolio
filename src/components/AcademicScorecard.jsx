import { motion } from 'framer-motion';
import { BookOpen, Building2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AcademicScorecard() {
  return (
    <section id="academics" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
              02 // Education
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Career Scorecard
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-full self-start md:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            INNINGS IN PROGRESS
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl overflow-hidden border border-slate-800"
        >
          <div className="px-6 py-4 bg-stadium/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                Academic Innings Record
              </span>
            </div>
            <span className="font-mono text-xs text-slate-400">VERIFIED RESUME RECORD</span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {portfolioData.education.map((edu) => (
              <div key={edu.degree} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-2">
                  <span className="inline-block font-mono text-xs uppercase tracking-wider text-emerald-400">
                    {edu.level}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-slate-300 text-base flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                    {edu.institution}
                  </p>
                </div>

                <div className="md:col-span-5 grid grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-xl bg-obsidian/80 border border-slate-800">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Season / Period
                    </span>
                    <span className="mt-1.5 block font-mono text-sm sm:text-base font-bold text-white">
                      {edu.period}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-emerald-400">{edu.status}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/35">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                      {edu.scoreLabel}
                    </span>
                    <span className="mt-1.5 block font-mono text-2xl sm:text-3xl font-bold text-white">
                      {edu.scoreValue}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-300">{edu.scoreNote}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
