import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function InningsHero() {
  const { personal, scoreboard } = portfolioData;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="relative min-h-[calc(100svh-4rem)] overflow-hidden border-b border-white/[0.06]">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(16,185,129,.09),transparent_28%),radial-gradient(circle_at_78%_48%,rgba(56,189,248,.09),transparent_24%)]" />
      <div className="hero-grid absolute inset-0 opacity-30" />

      <div className="relative mx-auto min-h-[calc(100svh-4rem)] max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid min-h-[calc(100svh-4rem)] items-stretch md:grid-cols-[1.08fr_.92fr]">
          <div className="relative z-10 flex flex-col justify-center py-14 sm:py-16 lg:py-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-emerald-300">
                Now batting · {personal.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl font-display text-[clamp(3.15rem,12vw,7.8rem)] font-bold leading-[0.86] tracking-[-0.065em] text-white md:text-[clamp(3.7rem,8.2vw,7.8rem)]"
            >
              Code.
              <span className="block text-emerald-400">Craft.</span>
              <span className="block text-outline-hero">Create.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-7 flex max-w-2xl items-start gap-4 border-l border-emerald-400/60 pl-5"
            >
              <p className="text-sm leading-7 text-slate-300 sm:text-base">
                <span className="font-semibold text-white">{personal.fullName}</span>
                {' · '}Final-year IT developer turning structured ideas into reliable, intelligent software.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-emerald-400 px-5 py-3.5 text-sm font-bold text-[#07110d] transition-all hover:bg-emerald-300"
              >
                View match highlights
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
              <a
                href={personal.resumeUrl}
                download={personal.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:border-emerald-400/50"
              >
                <Download className="h-4 w-4 text-emerald-400" />
                Resume
              </a>
              {personal.linkedin && (
                <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-400">
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {personal.github && (
                <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-400">
                  <Github className="h-4 w-4" />
                </a>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-2 h-[360px] flex items-end justify-center overflow-hidden sm:h-[430px] md:mt-0 md:h-auto"
          >
            <div className="absolute bottom-[8%] left-1/2 h-[68%] w-[76%] -translate-x-1/2 rounded-[50%] border border-emerald-400/20" />
            <div className="absolute bottom-[14%] left-1/2 h-[54%] w-[62%] -translate-x-1/2 rounded-[50%] border border-sky-400/10" />

            <div className="absolute bottom-[12%] left-1/2 z-10 h-[68%] w-[68%] -translate-x-1/2 overflow-hidden rounded-[2rem] border border-emerald-400/35 bg-slate-900 shadow-[0_30px_80px_rgba(16,185,129,.14)]">
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#05080f]/70 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 z-30 rounded-full border border-white/15 bg-[#05080f]/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-emerald-300 backdrop-blur">
                Player No. 01
              </div>
              {!imgError ? (
                <img
                  src={personal.profileImage}
                  alt={personal.fullName}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-8xl font-bold text-emerald-400">
                  {personal.initials}
                </div>
              )}
            </div>

            <div className="absolute right-0 top-[16%] z-20 hidden border-l border-emerald-400/40 pl-4 sm:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">Specialist in</p>
              <p className="mt-1 font-mono text-xs font-bold text-white">A.I. · RAG · Python</p>
            </div>

            <div className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 gap-2 sm:flex md:left-0 md:-translate-x-0 md:bottom-10">
              {scoreboard.slice(0, 3).map((item) => (
                <div key={item.label} className="min-w-[105px] rounded-xl border border-white/10 bg-[#09101d]/85 px-3 py-3 backdrop-blur-md">
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
                  <p className="mt-1 font-mono text-lg font-bold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600 sm:left-8 sm:right-8 lg:left-12 lg:right-12">
          <span>Python / Java / MySQL</span>
          <span className="hidden items-center gap-1.5 sm:flex"><MapPin className="h-3 w-3" /> Hyderabad, India</span>
        </div>
      </div>
    </section>
  );
}
