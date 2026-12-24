import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setShow(window.scrollY > 360);
      setProgress(scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-grid h-12 w-12 place-items-center rounded-full bg-[#05080f]/90 text-[var(--accent)] shadow-lg shadow-[rgba(var(--accent-rgb),.18)] border border-[rgba(var(--accent-rgb),.35)] transition-all hover:-translate-y-0.5"
      style={{
        background: `radial-gradient(circle, #05080f 58%, transparent 59%), conic-gradient(var(--accent) ${progress}%, rgba(148,163,184,.16) ${progress}% 100%)`,
      }}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
