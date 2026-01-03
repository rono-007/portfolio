import React, { useState } from 'react';
import { Reveal } from './ui/Reveal';

const faqs = [
  "What inspired you to pursue a career in AI research?",
  "How do you stay updated with the latest advancements in AI?",
  "What has been your most challenging project so far?"
];

export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <Reveal>
            <div className="flex justify-center mb-6 sm:mb-8">
            <div className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm text-gray-300">
                FAQ
            </div>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-center mb-16">
            <span className="text-gray-500">Frequently Asked </span>
            <span className="text-white">Questions</span>
            </h2>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((q, index) => (
             <Reveal key={index} delay={index * 100} width="100%">
                <div className={`border border-white/10 rounded-2xl overflow-hidden transition-colors ${openIndex === index ? 'bg-white/5 border-white/20' : 'hover:border-white/30'}`}>
                <button 
                    onClick={() => toggle(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                    <span className="text-base md:text-lg text-white pr-4">{q}</span>
                    <svg 
                        className={`w-6 h-6 text-gray-400 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-48 opacity-100 pb-5' : 'max-h-0 opacity-0'}`}
                >
                    <p className="text-gray-400">
                        {/* Placeholder answers since input didn't provide text */}
                        This is where the answer to the question would go. As an AI researcher, I am constantly exploring new boundaries and solving complex problems to deliver innovative solutions.
                    </p>
                </div>
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};