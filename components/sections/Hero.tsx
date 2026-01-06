import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROFILE } from '../../constants';

const Hero = () => {
  const [firstName, lastName] = PROFILE.name.split(" ");

  // 3D Tilt Logic for the Card
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  function handleMouseMove(e: React.MouseEvent) {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - left) / width - 0.5;
    const yPct = (e.clientY - top) / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center cosmic-bg pt-20 overflow-hidden">
      {/* Background Stars & Mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="star top-1/4 left-1/4 w-1 h-1"></div>
        <div className="star top-1/3 left-2/3 w-0.5 h-0.5 delay-200"></div>
        <div className="star top-1/2 left-1/2 w-1 h-1 delay-500"></div>
        <div className="star top-3/4 left-1/5 w-0.5 h-0.5 delay-1000"></div>
        <div className="star top-1/5 left-4/5 w-1.5 h-1.5 delay-700"></div>
        <div className="star top-2/3 left-3/4 w-0.5 h-0.5 delay-300"></div>
        <div className="star top-[10%] left-[10%] w-1 h-1 delay-900"></div>
        <div className="star bottom-[15%] right-[10%] w-1 h-1 delay-400"></div>
      </div>
      
      <div className="absolute top-0 right-0 w-full h-full md:w-3/4 md:left-auto md:-right-[20%] z-0 pointer-events-none opacity-60 mix-blend-screen">
        <div className="gradient-mesh w-full h-full rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between h-full gap-12 md:gap-0">
        
        {/* Left Side: Text Content */}
        <div className="flex-1 flex flex-col justify-center items-start text-left w-full md:max-w-3xl pt-10 md:pt-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-primary tracking-[0.2em] text-sm font-bold uppercase">{PROFILE.title}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 tracking-tighter glitch-wrapper"
          >
            <span className="glitch-text block" data-text={firstName}>{firstName}</span>
            <span className="glitch-text block" data-text={lastName}>{lastName}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed mb-10 font-light"
          >
             Architecting robust back-ends and elegant algorithms. Crafting scalable logic in a chaotic digital world.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative overflow-hidden group bg-transparent border border-primary/30 hover:border-primary text-white font-bold py-3.5 px-8 rounded-lg transition-all duration-300 btn-glow"
            >
              <span className="absolute inset-0 w-full h-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300"></span>
              <div className="relative flex items-center gap-2">
                <span>View Projects</span>
                <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
              </div>
            </button>
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative overflow-hidden group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-white font-bold py-3.5 px-8 rounded-lg transition-all duration-300 backdrop-blur-sm"
            >
              <div className="relative flex items-center gap-2">
                <span>About Me</span>
                <span className="material-symbols-outlined text-sm text-slate-400 transition-colors group-hover:text-white">person</span>
              </div>
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 pt-8 border-t border-white/5 flex gap-8"
          >
            <div>
              <span className="block text-2xl font-bold text-white">5+</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Years Exp</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-white">50+</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Projects</span>
            </div>
            <div className="flex items-center gap-2 self-center ml-4">
              <div className="w-8 h-8 rounded-full bg-[#111e22] border border-white/10 flex items-center justify-center p-1.5" title="Python">
                <img alt="Python" class="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#111e22] border border-white/10 flex items-center justify-center p-1.5" title="Django">
                <img alt="Django" class="w-full h-full object-contain filter invert opacity-70 hover:opacity-100 transition-all" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#111e22] border border-white/10 flex items-center justify-center p-1.5" title="PostgreSQL">
                <img alt="PostgreSQL" class="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: 3D Tilt Code Card */}
        <div 
          className="flex-1 w-full h-[50vh] md:h-auto relative flex items-center justify-center perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div 
            style={{ rotateX, rotateY }}
            className="relative w-full max-w-md aspect-square animate-float"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full animate-pulse-slow"></div>
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 bg-[#111e22]/90 border border-white/10 backdrop-blur-xl rounded-xl p-6 shadow-2xl transform transition-transform duration-100 ease-out">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="space-y-2 font-mono text-sm">
                <div className="flex">
                  <span className="text-purple-400 mr-2">class</span>
                  <span className="text-yellow-200">Developer</span><span className="text-white">:</span>
                </div>
                <div className="pl-4 flex">
                  <span className="text-purple-400 mr-2">def</span>
                  <span className="text-blue-400">__init__</span><span className="text-white">(self):</span>
                </div>
                <div className="pl-8 text-slate-400">
                  self.name = <span className="text-green-400">"{firstName}"</span>
                </div>
                <div className="pl-8 text-slate-400">
                  self.role = <span className="text-green-400">"{PROFILE.title}"</span>
                </div>
                <div className="pl-8 text-slate-400">
                  self.skills = [<span className="text-green-400">"AI"</span>, <span className="text-green-400">"Web"</span>, <span className="text-green-400">"Data"</span>]
                </div>
                <div className="pl-4 flex mt-2">
                  <span className="text-purple-400 mr-2">def</span>
                  <span className="text-blue-400">build_future</span><span className="text-white">(self):</span>
                </div>
                <div className="pl-8 text-slate-400">
                  <span className="text-purple-400">return</span> self.innovate()
                </div>
                <div className="pl-8 mt-1 animate-pulse text-primary">|</div>
              </div>

              {/* Floating Icons */}
              <div className="absolute -right-6 -top-6 p-3 bg-[#111e22] border border-white/10 rounded-lg shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                 <span className="material-symbols-outlined text-primary text-2xl">data_object</span>
              </div>
              <div className="absolute -left-4 -bottom-4 p-3 bg-[#111e22] border border-white/10 rounded-lg shadow-lg animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <span className="material-symbols-outlined text-purple-400 text-2xl">webhook</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-70">
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Scroll</span>
        <span className="material-symbols-outlined text-slate-400 text-sm">keyboard_arrow_down</span>
      </div>
    </section>
  );
};

export default Hero;