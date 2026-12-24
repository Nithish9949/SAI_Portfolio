import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const chapters = [
  { id: 'hero', label: '01', name: 'Innings' },
  { id: 'about', label: '02', name: 'Player' },
  { id: 'academics', label: '03', name: 'Score' },
  { id: 'skills', label: '04', name: 'XI' },
  { id: 'projects', label: '05', name: 'Match' },
  { id: 'achievements', label: '06', name: 'Honors' },
  { id: 'contact', label: '07', name: 'Pavilion' },
];

export default function ScrollStory() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const sections = chapters
      .map((chapter) => ({ ...chapter, element: document.getElementById(chapter.id) }))
      .filter((chapter) => chapter.element);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { threshold: [0.25, 0.45, 0.65], rootMargin: '-18% 0px -48% 0px' }
    );

    sections.forEach((section) => observer.observe(section.element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[55] h-[3px] origin-left bg-[var(--accent)] shadow-[0_0_18px_rgba(var(--accent-rgb),.8)]"
        style={{ scaleX: progress, width: '100%' }}
        aria-hidden="true"
      />
      <nav
        aria-label="Portfolio chapter navigation"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 md:flex"
      >
        {chapters.map((chapter) => {
          const isActive = active === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`Go to ${chapter.name}`}
              className={`group flex items-center justify-end gap-2 rounded-full transition-all ${
                isActive ? 'text-[var(--accent)]' : 'text-slate-600'
              }`}
            >
              <span className={`overflow-hidden whitespace-nowrap text-[9px] font-mono uppercase tracking-[0.18em] transition-all ${
                isActive ? 'w-auto opacity-100' : 'w-0 opacity-0'
              }`}>
                {chapter.name}
              </span>
              <span className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[8px] transition-all ${
                isActive
                  ? 'scale-110 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_0_24px_rgba(var(--accent-rgb),.35)]'
                  : 'border-slate-700 bg-[#05080f]/70 group-hover:border-[var(--accent)]'
              }`}>
                {chapter.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
