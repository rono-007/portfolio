import React from 'react';
import { Reveal } from './ui/Reveal';
import { Experience } from '../types';

const experiences: Experience[] = [
  {
    role: "AI Research",
    company: "Coding Jr",
    logo: "https://img.logo.dev/codingjr.school?token=pk_PEzUIRNTScaVBfae7LqPUw&retina=true",
    period: "06/2025 - present",
    description: "Explore state-of-the-art AI models (like LLMs, transformers, vision models). Conduct literature reviews on recent advancements (e.g., ChatGPT, Gemini, CodeBERT). Propose novel ideas to improve educational tools, automate code explanations, or generate tutorials.",
    tags: ["AI", "LLMs", "Transformers", "Vision Models", "ChatGPT", "Gemini", "CodeBERT"]
  }
];

export const Work: React.FC = () => {
  return (
    <section id="work" className="bg-black text-white py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
            <div className="mb-6 sm:mb-8">
            <div className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm text-gray-300">
                Career
            </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-16">
            <span className="text-white">And This Is My </span>
            <span className="text-gray-500">Career</span>
            </h2>
        </Reveal>

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <Reveal key={index} delay={index * 100} width="100%">
              <div className="py-8 border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors duration-300 rounded-xl px-4 -mx-4 group">
                <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-shrink-0">
                        <img src={exp.logo} alt={exp.company} className="w-12 h-12 object-contain rounded-lg bg-white/10 p-2" />
                    </div>
                    <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2 sm:gap-0">
                            <h3 className="text-xl font-medium text-white flex-1 sm:pr-4 group-hover:text-blue-400 transition-colors">
                                {exp.role} <span className="text-gray-500">• {exp.company}</span>
                            </h3>
                            <span className="text-sm text-gray-500 flex-shrink-0 whitespace-nowrap font-mono">{exp.period}</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-4 max-w-3xl">{exp.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {exp.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 bg-white/5 text-gray-300 text-xs rounded-full border border-white/10">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};