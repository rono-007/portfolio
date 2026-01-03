import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Marquee } from './components/Marquee';
import { Work } from './components/Work';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { MouseSpotlight } from './components/MouseSpotlight';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black min-h-screen text-white selection:bg-white/20 relative">
      <MouseSpotlight />
      
      {isLoading && <Preloader />}
      
      <div className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header />
        <main className="relative z-10">
          <Hero />
          <About />
          <Marquee />
          <Work />
          <Education />
          <Projects />
          <Skills />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;