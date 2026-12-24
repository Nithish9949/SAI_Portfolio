import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Landing from './components/Landing';
import Navbar from './components/Navbar';
import InningsHero from './components/InningsHero';
import PitchDivider from './components/PitchDivider';
import About from './components/About';
import AcademicScorecard from './components/AcademicScorecard';
import PlayingXI from './components/PlayingXI';
import MatchHighlights from './components/MatchHighlights';
import ExperienceTimeline from './components/ExperienceTimeline';
import CareerHighlights from './components/CareerHighlights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const enterPortfolio = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <>
      <AnimatePresence>{!entered && <Landing onEnter={enterPortfolio} />}</AnimatePresence>
      <div
        aria-hidden={!entered}
        className={`min-h-screen bg-obsidian text-slate-100 transition-opacity duration-700 ${entered ? 'opacity-100' : 'opacity-0'}`}
      >
        <Navbar />
        <main className="relative stadium-glow boundary-grid">
          <InningsHero />
          <PitchDivider />
          <About />
          <AcademicScorecard />
          <PlayingXI />
          <MatchHighlights />
          <ExperienceTimeline />
          <CareerHighlights />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
}
