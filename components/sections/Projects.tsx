import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { PROJECTS } from '../../constants';
import { Project } from '../../types';
import { HeroCard, HeroButton } from '../ui/HeroUI';
import { ArrowUpRight, Github } from 'lucide-react';

interface ProjectItemProps {
  project: Project;
  index: number;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ project, index }) => {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  
  // Track scroll progress for this specific item
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Enhanced Parallax: 
  // Image moves down significantly as you scroll (-120 to 120)
  // Text moves up slightly, creating a stronger "shearing" effect
  const yImage = useTransform(scrollYProgress, [0, 1], [-120, 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  // Tilt Effect Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth physics for the tilt
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-7, 7]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }
  
  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      layout
      className={`flex flex-col md:flex-row gap-12 items-center mb-48 ${isEven ? '' : 'md:flex-row-reverse'}`}
    >
      {/* Image Side with Parallax & Tilt */}
      <motion.div 
        style={{ y: yImage }} 
        className="w-full md:w-3/5 perspective-1000"
      >
        <motion.div
          style={{ 
            rotateX: rotateX, 
            rotateY: rotateY,
            transformStyle: "preserve-3d" 
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative group"
        >
            <HeroCard className="h-[400px] md:h-[550px] p-0 overflow-hidden border-0 shadow-2xl" hoverEffect={false}>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
              <motion.img 
                src={project.image} 
                alt={project.title}
                style={{ scale: 1.1 }} // Slight zoom to prevent edge clipping during tilt
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
              />
            </HeroCard>
        </motion.div>
      </motion.div>

      {/* Content Side with Inverse Parallax */}
      <motion.div style={{ y: yText }} className="w-full md:w-2/5 relative z-10">
        <span className="text-blue-400 text-sm tracking-widest uppercase font-bold mb-4 block">
          {project.category}
        </span>
        <h3 className="text-4xl md:text-6xl font-display font-bold mb-6 text-white leading-tight">
          {project.title}
        </h3>
        <p className="text-zinc-400 text-lg leading-relaxed mb-8">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t: string) => (
            <span key={t} className="px-3 py-1 rounded-full border border-white/10 text-xs text-zinc-300 bg-white/5">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <HeroButton className="group">
            View Live <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
          </HeroButton>
          <HeroButton variant="ghost">
            <Github size={18} /> Source
          </HeroButton>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("All");

  // Extract unique technologies and categories for filter
  const allTags = ["All", ...Array.from(new Set(PROJECTS.flatMap(p => [p.category, ...p.tech])))].slice(0, 8);

  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter || p.tech.includes(filter));

  return (
    <section id="projects" className="py-32 bg-zinc-950 relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-900/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-8xl font-bold mb-6 tracking-tight">Selected Works</h2>
            <div className="h-1 w-full bg-white/10 max-w-md overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: "100%" }}
                 viewport={{ once: true }}
                 transition={{ duration: 1.5, ease: "circOut" }}
                 className="h-full bg-blue-500"
               />
            </div>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 justify-end max-w-xl">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                className={`px-4 py-2 rounded-full text-sm border transition-all duration-300 ${
                  filter === tag 
                    ? "bg-white text-black border-white scale-105" 
                    : "bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectItem key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
          
          {filteredProjects.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center text-zinc-500 py-20"
            >
              No projects found for this filter.
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;