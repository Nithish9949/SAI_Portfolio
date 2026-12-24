import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ visible, initials }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center w-16 h-16">
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-t-2 border-emerald-400"
            />
            <span className="font-mono text-sm font-bold tracking-wider text-emerald-400">
              {initials}
            </span>
          </div>
          <p className="mt-4 font-mono text-xs tracking-[0.25em] uppercase text-slate-400">
            Taking Guard
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
