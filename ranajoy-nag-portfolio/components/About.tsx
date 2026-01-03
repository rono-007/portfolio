import React from 'react';
import { Reveal } from './ui/Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="bg-black py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <p className="text-xs sm:text-sm text-indigo-500 mb-2 uppercase tracking-widest font-semibold">About Me</p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tighter">Who am I?</h2>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed max-w-5xl text-gray-400">
            <span className="text-white">As an AI enthusiast,</span> I explore state-of-the-art AI models to improve educational tools. I specialize in <span className="text-white">machine learning</span>, <span className="text-white">deep learning</span>, and <span className="text-white">natural language processing</span>.
          </p>
        </Reveal>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="sticky top-32">
                <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)] aspect-[3/4] bg-neutral-900 group">
                  <img
                    src="assets/me.jpg"
                    alt="Ranajoy Nag"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none" />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal delay={200}>
              <div className="mb-12">
                <h3 className="text-2xl sm:text-3xl leading-tight mb-2">
                  <span className="text-sm sm:text-base text-gray-500 block mb-1 tracking-wider uppercase">I am a</span>
                  <span className="text-white font-bold text-4xl">Tech Innovator</span>
                </h3>
              </div>

              <div className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed mb-12 space-y-6">
                <p>
                  Renowned for my <strong className="text-white font-semibold">innovative approach</strong> to <strong className="text-white font-semibold">AI research</strong>, I began my career with a strong foundation in <strong className="text-white font-semibold">computer science</strong>, swiftly establishing my distinctive <strong className="text-white font-semibold">problem-solving</strong> style.
                </p>
                <p>
                  My creative success propelled me to lead projects like <strong className="text-white font-semibold text-indigo-400">Mini-Copilot-HR-Coding-Assistant</strong>, where I drove significant advancements in <strong className="text-white font-semibold">educational technology</strong>.
                </p>
                <p>
                  Currently, I continue to innovate and work with <strong className="text-white font-semibold">cutting-edge AI models</strong>, consistently pushing the boundaries of <strong className="text-white font-semibold">machine learning</strong>.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 items-start border-t border-white/10 pt-8">
                <div className="flex-1 space-y-6">
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase tracking-widest font-bold">Based and work in</p>
                    <p className="text-base text-white font-medium">Kolkata, West Bengal</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase tracking-widest font-bold">My current time</p>
                    <p className="text-base text-white font-medium">
                      {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                      <span className="text-gray-500 ml-2 font-normal">Local Time</span>
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  {[
                    { icon: "linkedin", href: "https://linkedin.com/in/ranajoy-nag" },
                    { icon: "instagram", href: "https://instagram.com/monoc_/" },
                    { icon: "github", href: "https://github.com/rono-007" }
                  ].map((social) => (
                    <a
                      key={social.icon}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 transition-all duration-300 transform hover:scale-110 shadow-lg"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        {social.icon === 'linkedin' && <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />}
                        {social.icon === 'instagram' && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.435.066-2.727.358-3.801 1.432-1.074 1.074-1.366 2.366-1.432 3.801-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.066 1.435.358 2.727 1.432 3.801 1.074 1.074 2.366 1.366 3.801 1.432 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.435-.066 2.727-.358 3.801-1.432 1.074-1.074 1.366-2.366 1.432-3.801.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.066-1.435-.358-2.727-1.432-3.801-1.074-1.074-2.366-1.366-3.801-1.432-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />}
                        {social.icon === 'github' && <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />}
                        {!['linkedin', 'instagram', 'github'].includes(social.icon) && <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z"></path>}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};