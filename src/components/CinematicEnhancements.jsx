import { useEffect, useState } from 'react';

export default function CinematicEnhancements() {
  const [activeSection, setActiveSection] = useState('INNINGS');

  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia('(pointer: fine)');
    let frame = 0;

    const moveGlow = (event) => {
      if (!finePointer.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--cursor-x', `${event.clientX}px`);
        root.style.setProperty('--cursor-y', `${event.clientY}px`);
      });
    };

    const sections = ['hero', 'about', 'academics', 'skills', 'projects', 'achievements', 'contact'];
    const labels = ['INNINGS', 'PLAYER', 'SCORECARD', 'PLAYING XI', 'MATCH', 'HONORS', 'PAVILION'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = sections.indexOf(visible.target.id);
        if (index >= 0) setActiveSection(labels[index]);
      },
      { threshold: [0.3, 0.55], rootMargin: '-20% 0px -45% 0px' }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    window.addEventListener('pointermove', moveGlow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', moveGlow);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cinematic-grain" aria-hidden="true" />
      <div className="cursor-spotlight" aria-hidden="true" />
      <div className="stadium-particles" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <span key={index} style={{ '--particle': index }} />
        ))}
      </div>
      <div className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 md:flex" aria-hidden="true">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-slate-500">
          {activeSection}
        </span>
      </div>
    </>
  );
}
