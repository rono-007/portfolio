import React from 'react';
import { Reveal } from './ui/Reveal';

const skillCategories = [
  {
    title: "AI & Machine Learning",
    description: "Architecting intelligent systems using state-of-the-art neural architectures and advanced deep learning paradigms.",
    tags: ["Deep Learning", "NLP", "Computer Vision", "Transformers", "LLMs"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z" />
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z" />
      </svg>
    ),
    color: "group-hover:text-indigo-400",
    glow: "group-hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.3)]"
  },
  {
    title: "Programming & Development",
    description: "Building robust, scalable backends and logic-heavy applications with a focus on performance and maintainability.",
    tags: ["Python", "Java", "C++", "OOP", "MySQL", "Data Structures"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    color: "group-hover:text-cyan-400",
    glow: "group-hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.3)]"
  },
  {
    title: "Tools & Technologies",
    description: "Utilizing modern research frameworks and development tools to streamline the machine learning lifecycle.",
    tags: ["Hugging Face", "PyTorch", "TensorFlow", "Jupyter", "Git", "LangChain"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.29 7 12 12 20.71 7" />
        <line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    ),
    color: "group-hover:text-purple-400",
    glow: "group-hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.3)]"
  }
];

export const Skills: React.FC = () => {
  return (
    <section className="bg-black text-white py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal width="100%">
          <div className="flex flex-col items-center mb-20 text-center">
            <div className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-400 mb-6 tracking-widest uppercase">
              Expertise
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              <span className="text-white">Technical </span>
              <span className="text-gray-500">Mastery</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, index) => (
            <Reveal key={index} delay={index * 150}>
              <div className={`group relative h-full bg-white/[0.02] border border-white/10 rounded-[2rem] p-8 md:p-10 transition-all duration-500 hover:bg-white/[0.04] hover:border-white/20 hover:-translate-y-2 ${cat.glow}`}>
                {/* Icon Container */}
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 text-gray-400 border border-white/5 transition-all duration-500 group-hover:bg-white/10 group-hover:scale-110 ${cat.color}`}>
                  {cat.icon}
                </div>

                <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 transition-colors duration-300">
                  {cat.title}
                </h3>
                
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 flex-grow">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5 mt-auto">
                  {cat.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-4 py-1.5 bg-white/5 text-gray-400 text-[11px] md:text-xs font-medium rounded-full border border-white/5 hover:border-white/20 hover:text-white transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Corner Gradient Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-tr-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};