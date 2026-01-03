import React, { useState } from 'react';
import { Reveal } from './ui/Reveal';
import { GithubPreview } from './GithubPreview';

export const Hero: React.FC = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const photographyUrl = "https://rono-007.github.io/my_portfolio.github.io/";

  return (
    <>
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-black pt-24 sm:pt-20 px-4 overflow-hidden">
        {/* Background Ambience */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none animate-pulse" 
        />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full text-center relative z-10">
          <Reveal width="100%">
            <div className="flex justify-center">
              <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-xs sm:text-sm text-indigo-300 mb-8 tracking-widest uppercase">
                Available for Research Collaborations 👋
              </div>
            </div>
          </Reveal>

          <Reveal width="100%" delay={200}>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light mb-8 sm:mb-12 leading-tight px-4 whitespace-nowrap tracking-tighter">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-200 via-white to-amber-200">
                Blending AI, Code,
              </span>
              <span className="text-gray-500"> and </span>
              <a 
                href={photographyUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-normal inline-block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-white to-blue-400 hover:scale-105 transition-all duration-300"
              >
                Cinematic Vision
              </a>
            </h1>
          </Reveal>

          <Reveal width="100%" delay={400}>
            <div className="max-w-2xl mx-auto mb-12">
              <p className="text-lg sm:text-xl md:text-2xl text-gray-400 font-light leading-relaxed px-6">
                Exploring the frontiers of <span className="text-white font-medium">Deep Learning</span> and <span className="text-white font-medium">NLP</span> to architect the intelligent tools of tomorrow.
              </p>
            </div>
          </Reveal>

          <Reveal width="100%" delay={500}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-16">
              <a 
                href="mailto:iemrono2022@gmail.com" 
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full overflow-hidden text-sm sm:text-base font-bold transition-transform hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Get In Touch</span>
                <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </a>
              <button 
                onClick={() => setIsPreviewOpen(true)}
                className="px-8 py-4 border border-white/20 rounded-full text-sm sm:text-base font-medium text-white hover:bg-white/5 transition-all"
              >
                View Tech Work
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <GithubPreview 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        url="https://github.com/rono-007" 
      />
    </>
  );
};