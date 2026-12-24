import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, Github, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function MatchHighlights() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
              04 // Featured Build
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              My Match Highlights
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
            Multimodal AI · Semantic Search
          </span>
        </div>

        <div className="space-y-6">
          {portfolioData.projects.map((proj) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-800"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-emerald-300">
                      {proj.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{proj.summary}</p>

                  <ul className="space-y-2.5 pt-1">
                    {proj.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 font-mono text-xs text-emerald-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(proj)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
                    >
                      <Layers className="w-4 h-4" />
                      View Architecture Breakdown
                    </button>
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 text-white hover:bg-slate-700 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </a>
                    )}
                    {proj.liveDemo && (
                      <a
                        href={proj.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500 hover:text-slate-950 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-obsidian/85 border border-slate-800 p-5 space-y-3.5">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                      Hybrid Retrieval Flow
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {proj.pipeline.length} STAGES
                    </span>
                  </div>
                  {proj.pipeline.map((stage) => (
                    <div
                      key={stage.step}
                      className="p-3 rounded-xl bg-stadium/80 border border-slate-800/90 flex items-start gap-3"
                    >
                      <span className="font-mono text-[11px] font-bold text-emerald-400 shrink-0 mt-0.5">
                        {stage.step.split(' ')[0]}
                      </span>
                      <div>
                        <h4 className="text-xs font-semibold text-white">{stage.title}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">{stage.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-emerald-500/35 p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-slate-800/90 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Match Breakdown · Architecture
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white pr-10">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeProject.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProject.pipeline.map((p) => (
                  <div key={p.step} className="p-3.5 rounded-xl bg-obsidian/80 border border-slate-800">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      {p.step}
                    </span>
                    <h5 className="mt-1 text-sm font-semibold text-white">{p.title}</h5>
                    <p className="mt-1 text-xs text-slate-400">{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
