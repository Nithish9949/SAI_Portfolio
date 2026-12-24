import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileDown, Linkedin, Github, GraduationCap, Cpu, Code2, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = { GraduationCap, Cpu, Code2, Award };

export default function Hero() {
  const { personal, scoreboard } = portfolioData;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <img
          src={personal.stadiumBackground}
          alt=""
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-wider uppercase text-emerald-300">
                {personal.statusBadge}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Hello, I&apos;m{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-teal-300 bg-clip-text text-transparent">
                  {personal.fullName}
                </span>
              </h1>
              <p className="text-base sm:text-lg font-medium text-emerald-300/90 tracking-tight">
                {personal.subtitle}
              </p>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {personal.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={personal.resumeUrl}
                download={personal.resumeFilename}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/80 text-white border border-slate-700 hover:border-emerald-500/60 hover:bg-slate-800/80 transition-all hover:-translate-y-0.5"
              >
                <FileDown className="w-4 h-4 text-emerald-400" />
                Download Resume
              </a>
              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/60 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {personal.github && (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/60 transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-emerald-500/35 via-sky-500/15 to-transparent blur-lg opacity-75" />
              <div className="relative glass-card rounded-3xl overflow-hidden border border-emerald-500/25">
                <div className="relative h-28 overflow-hidden">
                  <img
                    src={personal.stadiumBackground}
                    alt="Cricket stadium floodlights"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stadium via-stadium/40 to-transparent" />
                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-obsidian/75 backdrop-blur-md border border-emerald-500/35 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                      Player Card
                    </span>
                    <span className="font-mono text-xs font-bold text-white/90 bg-obsidian/70 px-2.5 py-1 rounded-md border border-slate-700/80">
                      B.TECH · IT
                    </span>
                  </div>
                </div>

                <div className="px-6 pb-6 -mt-14 relative z-10 text-center flex flex-col items-center">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border-2 border-emerald-400/70 shadow-xl shadow-emerald-500/15 overflow-hidden flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src={personal.profileImage}
                        alt={personal.fullName}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-2">
                        <span className="font-display text-3xl font-bold text-emerald-400">
                          {personal.initials}
                        </span>
                        <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-slate-400">
                          profile.jpg
                        </span>
                      </div>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">{personal.fullName}</h2>
                  <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mt-0.5">
                    All-Rounder · Software Dev
                  </p>
                  <p className="text-xs text-slate-400 mt-1">BV Raju Institute of Technology</p>

                  <div className="w-full mt-5 pt-4 border-t border-slate-800/90 grid grid-cols-3 gap-2">
                    <div className="p-2 rounded-xl bg-slate-900/70 border border-slate-800">
                      <span className="block font-mono text-[10px] uppercase text-slate-400">Primary</span>
                      <span className="block text-xs font-semibold text-white mt-0.5">Python / Java</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/70 border border-slate-800">
                      <span className="block font-mono text-[10px] uppercase text-slate-400">Database</span>
                      <span className="block text-xs font-semibold text-white mt-0.5">MySQL</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/70 border border-slate-800">
                      <span className="block font-mono text-[10px] uppercase text-slate-400">Focus</span>
                      <span className="block text-xs font-semibold text-emerald-400 mt-0.5">SWE Roles</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live Scoreboard */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 sm:mt-16 glass-card rounded-2xl p-4 sm:p-5 border border-emerald-500/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Live Career Scoreboard
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">B.TECH IT · 2023–PRESENT</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {scoreboard.map((stat) => {
              const Icon = ICONS[stat.icon] || Award;
              return (
                <div key={stat.label} className="p-3.5 rounded-xl bg-obsidian/70 border border-slate-800/90">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </span>
                    <Icon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{stat.sub}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
