
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { MissionManifest } from './components/MissionManifest';
import { FutureBanner } from './components/FutureBanner';
import { Footer } from './components/Footer';
import { CRTOverlay } from './components/CRTOverlay';
import { IntroVideo } from './components/IntroVideo';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <>
      {/* Intro Video */}
      {showIntro && <IntroVideo onComplete={() => setShowIntro(false)} />}

      <div className={`min-h-screen overflow-x-hidden selection:bg-primary selection:text-white transition-colors duration-300 ${isDark ? 'bg-cosmic-void' : 'bg-gray-100'}`}>
        <CRTOverlay isScrolled={scrolled} isDark={isDark} />
        <Navbar scrolled={scrolled} isDark={isDark} toggleTheme={toggleTheme} />

        <main>
          <Hero />
          <StatsSection />
          <MissionManifest />
          <FutureBanner />
        </main>

        <Footer />

        {/* Decorative background elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_#1a0833_0%,_transparent_50%)] opacity-30"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,_#0a1a3e_0%,_transparent_40%)] opacity-20"></div>
        </div>
      </div>
    </>
  );
};

export default App;
