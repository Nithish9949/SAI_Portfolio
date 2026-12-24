import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceTimeline() {
  if (!portfolioData.experience || portfolioData.experience.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
            05 // Experience
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Experience &amp; Internships
          </h2>
        </div>

        <div className="space-y-4">
          {portfolioData.experience.map((item, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{item.role}</h3>
                    <p className="text-sm text-emerald-400">{item.organization}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-400">{item.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
