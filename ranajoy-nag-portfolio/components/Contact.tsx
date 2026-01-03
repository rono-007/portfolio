import React from 'react';
import { Reveal } from './ui/Reveal';

export const Contact: React.FC = () => {
  return (
    <section className="bg-black text-white py-32 relative overflow-hidden">
       {/* Background Glow */}
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-blue-900/20 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Reveal width="100%">
            <div className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm text-gray-300 mb-8 border border-white/5">
            Contact
            </div>
            <h2 className="text-4xl md:text-6xl font-light mb-6">
            <span className="text-gray-500">Let's Get in </span>
            <span className="text-white">Touch</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">
            Looking forward to connecting and building together.
            </p>
            <a 
            href="mailto:iemrono2022@gmail.com" 
            className="group relative inline-flex items-center gap-2 px-8 py-4 border border-white/20 hover:border-white rounded-full overflow-hidden text-lg font-medium transition-colors"
            >
            <div className="absolute inset-0 bg-white rounded-full transition-transform duration-500 ease-out scale-x-0 group-hover:scale-x-100 origin-left" />
            <span className="relative text-white transition-colors duration-200 group-hover:text-black">Contact me</span>
            <div className="relative text-white transition-colors duration-200 group-hover:text-black">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7h-6M17 7v6"></path></svg>
            </div>
            </a>
        </Reveal>
      </div>
    </section>
  );
};