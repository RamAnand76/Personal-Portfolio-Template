import React, { useRef } from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { PROFILE } from '../../constants';
import { HeroCard } from '../ui/HeroUI';
import { Cpu, Globe } from 'lucide-react';

const skills = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg", className: "invert" },
  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", className: "invert" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
];

// Helper Component for Word-by-Word Reveal
const TextReveal = ({ text, className = "" }: { text: string, className?: string }) => {
  const words = text.split(" ");
  
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
    }),
  };

  const child: Variants = {
    hidden: { 
      opacity: 0, 
      y: 20, 
      transition: { type: "spring", damping: 12, stiffness: 100 } 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", damping: 12, stiffness: 100 } 
    },
  };

  return (
    <motion.div
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span variants={child} style={{ marginRight: "0.25em" }} key={index}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100 }
  }
};

// Entry animation for the cards (Fade In + Slide Up)
const cardEntryVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax transforms for different columns/cards
  const yColumn1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const yColumn2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const yColumn3 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="py-32 relative bg-transparent z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-5xl font-bold mb-6">About Me</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full" />
        </motion.div>

        {/* 
          Grid Layout Strategy:
          - Mobile: 1 column
          - Tablet (md): 2 columns
          - Desktop (lg): 4 columns
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
          
          {/* 1. Bio (2 cols on md/lg) */}
          <motion.div style={{ y: yColumn1 }} className="md:col-span-2 lg:col-span-2 row-span-1 h-full">
            <motion.div
              custom={0}
              variants={cardEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="h-full"
            >
              <HeroCard className="flex flex-col justify-center h-full">
                 <h3 className="text-2xl font-bold mb-4 text-zinc-100">The Architect</h3>
                 {/* Text Reveal Component Usage */}
                 <TextReveal 
                   text={PROFILE.bio} 
                   className="text-zinc-400 leading-relaxed text-lg" 
                 />
              </HeroCard>
            </motion.div>
          </motion.div>

          {/* 2. Location (1 col) */}
          <motion.div style={{ y: yColumn2 }} className="md:col-span-1 lg:col-span-1 h-full">
            <motion.div
              custom={1}
              variants={cardEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="h-full"
            >
              <HeroCard className="relative overflow-hidden group h-full">
                <img 
                  src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2000&auto=format&fit=crop" 
                  alt="Location"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 h-full flex items-end p-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-400">Based In</p>
                    <p className="text-xl font-bold text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </HeroCard>
            </motion.div>
          </motion.div>

          {/* 3. Remote (1 col) */}
          <motion.div style={{ y: yColumn3 }} className="md:col-span-1 lg:col-span-1 h-full">
             <motion.div
              custom={2}
              variants={cardEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="h-full"
            >
               <HeroCard className="bg-gradient-to-tr from-purple-900/20 to-black h-full">
                 <div className="h-full flex flex-col items-center justify-center gap-4">
                  <Globe size={48} className="text-white" />
                  <h4 className="text-xl font-bold">Remote</h4>
                  <p className="text-center text-sm text-zinc-400">Available Worldwide</p>
                </div>
              </HeroCard>
            </motion.div>
          </motion.div>

          {/* 4. Skills (2 cols on md/lg) */}
          <motion.div style={{ y: yColumn1 }} className="md:col-span-2 lg:col-span-2 h-full">
             <motion.div
              custom={3}
              variants={cardEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="h-full"
            >
              <HeroCard className="bg-gradient-to-br from-zinc-900 to-black border-zinc-800 h-full">
                <div className="h-full flex flex-col p-4">
                  <h4 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Cpu className="text-blue-500" /> Technical Arsenal
                  </h4>
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-4 gap-4 h-full content-center"
                  >
                    {skills.map(skill => (
                      <motion.div 
                        key={skill.name} 
                        variants={itemVariants}
                        className="flex flex-col items-center gap-2 group cursor-default"
                      >
                        <div className="w-12 h-12 relative flex items-center justify-center bg-white/5 rounded-xl p-2 transition-all duration-300 group-hover:bg-white/10 group-hover:scale-110 group-hover:-translate-y-1 ring-1 ring-white/10 group-hover:ring-blue-500/50">
                           <img 
                             src={skill.icon} 
                             alt={skill.name} 
                             className={`w-full h-full object-contain ${skill.className || ''}`} 
                           />
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold group-hover:text-zinc-300 transition-colors">{skill.name}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </HeroCard>
            </motion.div>
          </motion.div>

          {/* 5. Philosophy (2 cols on md/lg) */}
          <motion.div style={{ y: yColumn2 }} className="md:col-span-2 lg:col-span-2 h-full">
             <motion.div
              custom={4}
              variants={cardEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="h-full"
            >
              <HeroCard className="bg-zinc-900 h-full">
                <div className="h-full flex flex-col justify-center">
                  <h3 className="text-4xl font-display font-bold mb-2">
                    Clean & Scalable
                  </h3>
                  <p className="text-zinc-500">
                    I believe that efficient backend architecture is the backbone of every great product.
                    My code is built to handle growth, security, and performance.
                  </p>
                </div>
              </HeroCard>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;