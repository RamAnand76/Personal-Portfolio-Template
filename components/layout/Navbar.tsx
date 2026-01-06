import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../../constants';

const Navbar = () => {
  const [firstName, lastName] = PROFILE.name.split(" ");

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center w-full px-4 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "circOut" }}
        className="pointer-events-auto bg-[#050505] border border-white/10 rounded-full pl-6 pr-2 py-2 flex items-center gap-10 shadow-lg backdrop-blur-md"
      >
        <a 
          className="flex items-center text-lg font-bold tracking-tight cursor-pointer" 
          href="#"
          onClick={scrollToTop}
        >
          <span className="text-white">{firstName}</span>
          <span className="text-primary ml-1">{lastName}</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a 
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer" 
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
          >
            About
          </a>
          <a 
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer" 
            href="#projects"
            onClick={(e) => scrollToSection(e, 'projects')}
          >
            Work
          </a>
          <a 
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer" 
            href="#experience"
            onClick={(e) => scrollToSection(e, 'experience')}
          >
            Experience
          </a>
        </div>
        <a 
          className="bg-white text-slate-900 hover:bg-slate-200 transition-colors text-sm font-semibold px-6 py-2.5 rounded-full" 
          href={`mailto:${PROFILE.email}`}
        >
            Contact
        </a>
      </motion.nav>
      
      {/* Mobile Menu Button - Visual Only for this demo as per design */}
      <div className="fixed top-6 right-6 z-50 md:hidden pointer-events-auto">
        <button className="bg-[#050505] border border-white/10 p-3 rounded-full text-white shadow-lg backdrop-blur-md">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;