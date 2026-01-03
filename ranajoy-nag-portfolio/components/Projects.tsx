import React from 'react';
import { motion } from 'motion/react';
import { Reveal } from './ui/Reveal';
import { Project } from '../types';

const projects: Project[] = [
  {
    title: "Mini-Copilot-HR-Coding-Assistant",
    description: "A smart, interactive assistant designed to help with: HR tasks like interview tips, email writing, and candidate screening. Python coding help, debugging, and code explanations",
    tags: ["Streamlit", "Hugging Face", "Python", "NLP", "HR Automation"],
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "JobSense",
    description: "This project leverages a custom Transformer-based model to analyze historical job data and predict emerging job roles along with their estimated base salaries",
    tags: ["Jupyter Notebook", "Transformer Model", "Machine Learning", "Data Analysis", "Salary Prediction"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "MoodTune",
    description: "This project is a Python-based application that recommends music in real time by analyzing the user's facial expressions through webcam input.",
    tags: ["Jupyter Notebook", "Computer Vision", "OpenCV", "Music Recommendation", "Real-time Analysis"],
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop"
  }
];

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1],
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export const Projects: React.FC = () => {
  return (
    <section className="bg-black text-white py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <div className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm text-gray-300">
              Selected Projects
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-16">
            <span className="text-white">And This Is My </span>
            <span className="text-gray-500">Work</span>
          </h2>
        </Reveal>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="group relative"
            >
              {/* Desktop Decorative Line */}
              <div className="hidden lg:block absolute -left-12 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 order-2 lg:order-1 space-y-6">
                  <motion.div variants={itemVariants}>
                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4 group-hover:text-indigo-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg max-w-2xl">
                      {project.description}
                    </p>
                  </motion.div>
                  
                  <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span 
                        key={tag}
                        whileHover={{ y: -2, backgroundColor: "rgba(255,255,255,0.15)" }}
                        className="px-4 py-1.5 bg-white/5 text-gray-300 text-xs font-medium rounded-full border border-white/10 transition-all cursor-default"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>

                  <motion.div variants={itemVariants} className="pt-4">
                    <button className="flex items-center gap-2 text-sm font-bold text-white/50 group-hover:text-white transition-colors duration-300">
                      LEARN MORE
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </motion.div>
                </div>

                <div className="lg:col-span-5 order-1 lg:order-2">
                  <motion.div 
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    className="relative w-full aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 group/image cursor-pointer shadow-2xl shadow-indigo-500/0 hover:shadow-indigo-500/10 transition-shadow duration-500 disable-spotlight"
                  >
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover/image:scale-110 opacity-70 group-hover/image:opacity-100" 
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover/image:opacity-40 transition-opacity" />
                    
                    {/* Border Animation */}
                    <div className="absolute inset-0 border-2 border-indigo-500/0 group-hover/image:border-indigo-500/20 rounded-3xl transition-all duration-500" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};