import React from 'react';

const techStackTop = [
  { name: "PyTorch", color: "text-orange-400" },
  { name: "TensorFlow", color: "text-amber-500" },
  { name: "Hugging Face", color: "text-yellow-400" },
  { name: "LLMs", color: "text-indigo-400" },
  { name: "NLP", color: "text-blue-400" },
  { name: "Computer Vision", color: "text-cyan-400" },
];

const techStackBottom = [
  { name: "LangChain", color: "text-emerald-400" },
  { name: "Transformers", color: "text-purple-400" },
  { name: "Python", color: "text-sky-400" },
  { name: "MySQL", color: "text-blue-500" },
  { name: "Deep Learning", color: "text-rose-400" },
  { name: "OpenCV", color: "text-green-400" }
];

// Duplicate items to ensure seamless looping
const marqueeTopItems = [...techStackTop, ...techStackTop, ...techStackTop, ...techStackTop];
const marqueeBottomItems = [...techStackBottom, ...techStackBottom, ...techStackBottom, ...techStackBottom];

export const Marquee: React.FC = () => {
  return (
    <section className="bg-black py-20 relative overflow-hidden flex flex-col gap-8 group">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-64 bg-indigo-600/5 blur-[120px] pointer-events-none rounded-full" />
      
      {/* Fade Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-r from-black via-black/80 to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-l from-black via-black/80 to-transparent z-20 pointer-events-none" />
      
      {/* Row 1: Forward Motion */}
      <div className="relative flex items-center overflow-hidden">
        <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
          {marqueeTopItems.map((item, index) => (
            <div key={index} className="flex items-center mx-4">
              <Badge item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse Motion */}
      <div className="relative flex items-center overflow-hidden">
        <div className="flex animate-marquee-reverse hover:[animation-play-state:paused] whitespace-nowrap">
          {marqueeBottomItems.map((item, index) => (
            <div key={index} className="flex items-center mx-4">
              <Badge item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration line */}
      <div className="absolute bottom-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-y-1/2 pointer-events-none" />
    </section>
  );
};

const Badge: React.FC<{ item: { name: string, color: string } }> = ({ item }) => (
  <div className="px-6 py-3 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl flex items-center gap-3 transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20 group/badge cursor-default">
    {/* Visual indicator (dot) */}
    <span className={`w-2 h-2 rounded-full ${item.color.replace('text', 'bg')} opacity-50 group-hover/badge:opacity-100 group-hover/badge:scale-125 transition-all shadow-[0_0_8px_rgba(255,255,255,0.2)]`} />
    
    <span className={`text-lg md:text-xl font-medium tracking-tight ${item.color} filter brightness-90 group-hover/badge:brightness-110 transition-all`}>
      {item.name}
    </span>
    
    {/* Decorative element */}
    <div className="w-px h-4 bg-white/10 mx-2" />
    <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase opacity-40 group-hover/badge:opacity-70">
      AI.CORE
    </span>
  </div>
);