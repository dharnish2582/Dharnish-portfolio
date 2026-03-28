import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { Spotlight } from './components/ui/Spotlight';
import SplashCursor from './components/SplashCursor';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showSpotlight, setShowSpotlight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;

      if (window.scrollY > heroHeight * 0.8) {
        setShowSpotlight(true);
      } else {
        setShowSpotlight(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-accent selection:text-white">
      <AnimatePresence mode="wait">
        {loading ? (
          <SplashScreen key="splash" onComplete={() => setLoading(false)} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <SplashCursor />
            <Navbar />

            {/* HERO */}
            <Hero />

            {/* 🔥 CONDITIONAL SPOTLIGHT */}
            <AnimatePresence>
              {showSpotlight && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="fixed inset-0 z-0 pointer-events-none"
                >
                  <Spotlight />
                </motion.div>
              )}
            </AnimatePresence>

            {/* CONTENT */}
            <div className="relative z-10">
              <About />
              <Projects />
              <Contact />
            </div>

            <footer className="border-t border-white/5 py-12 relative z-10">
              <div className="mx-auto max-w-7xl px-6 text-center md:px-12">
                <p className="text-[10px] font-medium uppercase tracking-[0.5em] text-white/30">
                  © 2026 Cinematic Portfolio. All Rights Reserved.
                </p>
              </div>
            </footer>

          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}