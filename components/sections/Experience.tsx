import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE } from '../../constants';
import { HeroCard } from '../ui/HeroUI';

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax shifts for the whole section content
  const yShift = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="experience" ref={containerRef} className="py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-display text-5xl font-bold mb-20 text-center"
        >
          Experience & <span className="text-zinc-500">History</span>
        </motion.h2>

        <motion.div style={{ y: yShift }} className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500/50 to-transparent" />

          <div className="space-y-20">
            {EXPERIENCE.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col md:flex-row gap-8 relative ${isEven ? 'md:text-right' : 'md:flex-row-reverse md:text-left'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-black border-2 border-blue-500 z-10 shadow-[0_0_20px_rgba(59,130,246,0.5)]" />

                  {/* Date (Opposite side on desktop) */}
                  <div className={`w-full md:w-1/2 pt-1 ${isEven ? 'md:pr-12' : 'md:pl-12'} md:hidden`}>
                     <span className="font-mono text-blue-400">{exp.period}</span>
                  </div>
                  
                  {/* Content */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                    <HeroCard className="p-8 hover:border-blue-500/30 transition-colors">
                       <span className="hidden md:block font-mono text-blue-400 text-sm mb-2">{exp.period}</span>
                       <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                       <h4 className="text-lg text-zinc-400 mb-4">{exp.company}</h4>
                       <p className="text-zinc-400 text-sm leading-relaxed">
                         {exp.description}
                       </p>
                    </HeroCard>
                  </div>
                  
                  {/* Empty space for grid alignment */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;