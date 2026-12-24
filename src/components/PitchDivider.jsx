export default function PitchDivider() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="flex items-center gap-4 opacity-60">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/40 to-emerald-500/20" />
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/25 bg-stadium/80">
          <span className="w-1 h-3 rounded-full bg-emerald-400/80" />
          <span className="w-1 h-3 rounded-full bg-emerald-400/80" />
          <span className="w-1 h-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-emerald-500/40 to-emerald-500/20" />
      </div>
    </div>
  );
}
