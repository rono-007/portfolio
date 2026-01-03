import React from 'react';
import { Reveal } from './ui/Reveal';
import { Education as EducationType } from '../types';

const educationData: EducationType[] = [
  {
    degree: "Bachelor in Technology in Computer Science Engineering",
    institution: "University of Engineering & Management",
    logo: "https://img.logo.dev/uem.edu.in?token=pk_PEzUIRNTScaVBfae7LqPUw&retina=true",
    period: "2022 - present"
  },
  {
    degree: "West Bengal Council of Higher Secondary Education",
    institution: "Sanskrit Collegiate School",
    logo: "https://img.logo.dev/en.wikipedia.org?token=pk_PEzUIRNTScaVBfae7LqPUw&retina=true",
    period: "2021 - 2021"
  }
];

export const Education: React.FC = () => {
  return (
    <section id="education" className="bg-black text-white py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
            <div className="mb-6 sm:mb-8">
            <div className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm text-gray-300">
                Education
            </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-16">
            <span className="text-white">And This Is My </span>
            <span className="text-gray-500">Education</span>
            </h2>
        </Reveal>

        <div className="space-y-0">
          {educationData.map((edu, index) => (
            <Reveal key={index} delay={index * 100} width="100%">
              <div className="py-8 border-b border-white/10 last:border-b-0 flex gap-6 items-start hover:bg-white/5 p-4 rounded-xl -mx-4 transition-colors">
                <img src={edu.logo} alt={edu.institution} className="w-12 h-12 object-contain rounded-lg bg-white/10 p-2" />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                     <h3 className="text-lg md:text-xl font-medium text-white pr-4">{edu.degree}</h3>
                     <span className="text-sm text-gray-500 flex-shrink-0 mt-1 md:mt-0 font-mono">{edu.period}</span>
                  </div>
                  <p className="text-base text-gray-400">{edu.institution}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};