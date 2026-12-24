import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ThemeSwitcher, { applyTheme } from './ThemeSwitcher';

export default function Landing({ onEnter }) {
  const { personal } = portfolioData;

  useEffect(() => {
    applyTheme(localStorage.getItem('portfolio-theme') || 'classic');
  }, []);

  return (
    <motion.section
      id="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-[60] overflow-y-auto bg-[#05080f]"
    >
      <motion.img
        src={personal.stadiumBackground}
        alt=""
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.32 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(16,185,129,.18),transparent_23%),linear-gradient(90deg,#05080f_0%,rgba(5,8,15,.94)_42%,rgba(5,8,15,.38)_100%),linear-gradient(0deg,#05080f_0%,transparent_35%)]" />
      <div className="landing-lines absolute inset-0 opacity-30" />

      <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="absolute left-5 right-5 top-6 sm:left-8 sm:right-8 lg:left-12 lg:right-12 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-emerald-400/50 bg-emerald-400/10 flex items-center justify-center font-mono text-sm font-bold text-emerald-300">
              {personal.initials}
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-emerald-400">Player Profile</p>
              <p className="text-sm font-semibold text-white">No. 01 / IT</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {personal.location}
            </div>
            <ThemeSwitcher compact />
          </div>
        </motion.div>

        <div className="grid h-full grid-cols-1 items-center lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-12 bg-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-[0.32em] text-emerald-300">
                Welcome to my innings
              </span>
            </div>
            <h1             className="max-w-3xl font-display text-[clamp(2.75rem,14vw,7.5rem)] font-bold leading-[0.82] tracking-[-0.055em] text-white">
              SAI
              <span className="block text-outline">NITHISH</span>
            </h1>
            <p className="mt-7 max-w-xl text-base sm:text-xl leading-relaxed text-slate-300">
              Software developer. Problem solver.
              <span className="block text-emerald-300">Built for every high-pressure over.</span>
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="group mt-8 inline-flex items-center gap-4 rounded-full border border-emerald-400/50 bg-emerald-400 px-6 py-3.5 text-sm font-bold text-[#06110d] shadow-[0_16px_50px_rgba(16,185,129,.22)] transition-all hover:bg-emerald-300 hover:shadow-[0_20px_60px_rgba(16,185,129,.32)]"
            >
              Enter the innings
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06110d] text-emerald-300 transition-transform group-hover:translate-y-1">
                <ArrowDown className="h-4 w-4" />
              </span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:flex lg:justify-end"
          >
            <div className="relative h-[76vh] max-h-[720px] w-[min(31vw,440px)]">
              <div className="absolute inset-x-5 bottom-0 top-12 rounded-[14rem_14rem_2rem_2rem] border border-emerald-400/30 bg-emerald-400/5" />
              <div className="absolute -left-5 bottom-[12%] z-20 rounded-xl border border-slate-700/80 bg-[#090d16]/90 px-4 py-3 backdrop-blur">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">Role</p>
                <p className="mt-1 text-sm font-bold text-white">All-Rounder</p>
              </div>
              <img
                src={personal.profileImage}
                alt={personal.fullName}
                className="absolute inset-x-10 bottom-0 h-[94%] w-[calc(100%-5rem)] rounded-t-[13rem] object-cover object-top grayscale-[15%]"
              />
              <div className="absolute inset-x-10 bottom-0 h-28 bg-gradient-to-t from-[#05080f] to-transparent" />
              <div className="absolute right-0 top-[22%] z-20 -rotate-90 origin-right font-mono text-[10px] uppercase tracking-[0.38em] text-emerald-400/70">
                Software Developer
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 lg:left-12 lg:right-12 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
        <span>Python / Java / MySQL</span>
        <span className="hidden sm:block">BVRIT · Hyderabad</span>
      </div>
    </motion.section>
  );
}
