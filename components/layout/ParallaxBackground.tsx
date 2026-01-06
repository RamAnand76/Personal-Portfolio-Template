import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxBackground = () => {
  const { scrollY } = useScroll();

  // Create multiple parallax layers with different speeds
  const y1 = useTransform(scrollY, [0, 2000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -300]);
  const y3 = useTransform(scrollY, [0, 2000], [0, 150]);
  const rotate1 = useTransform(scrollY, [0, 2000], [0, 90]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Dark Base */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Noise Texture Overlay - Adds premium feel */}
      <div className="absolute inset-0 z-[1] opacity-5 pointer-events-none mix-blend-overlay"
         style={{
           backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
         }}
      />

      {/* Layer 1: Large faint blob top left */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-blue-900/10 blur-[120px] mix-blend-screen"
      />

      {/* Layer 2: Large faint blob bottom right */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-[40%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-purple-900/10 blur-[120px] mix-blend-screen"
      />

      {/* Layer 3: Floating accent element */}
      <motion.div 
        style={{ y: y3, rotate: rotate1 }}
        className="absolute top-[20%] left-[20%] w-[30vw] h-[30vw] opacity-20"
      >
        <div className="w-full h-full border border-blue-500/20 rounded-full blur-sm" />
      </motion.div>

       {/* Layer 4: Distant particles (simulated with CSS grid/dots) */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
      </div>
    </div>
  );
};

export default ParallaxBackground;