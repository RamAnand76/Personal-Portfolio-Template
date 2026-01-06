import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { SOCIALS, PROFILE } from '../../constants';
import { ArrowUpRight, Github, Twitter, Linkedin, Dribbble, Send, CheckCircle } from 'lucide-react';
import { HeroButton } from '../ui/HeroUI';

const iconMap: Record<string, any> = {
  Github,
  Twitter,
  Linkedin,
  Dribbble
};

const Footer = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Kinetic Typography: Words move towards center as user scrolls down
  // Increased range [-300, 300] for more dynamic movement
  const x1 = useTransform(scrollYProgress, [0, 1], [-300, 0]);
  const x2 = useTransform(scrollYProgress, [0, 1], [300, 0]);
  
  // Add subtle Skew effect to simulate velocity
  const skew = useTransform(scrollYProgress, [0, 1], [10, 0]);

  // Add spring physics for smooth scroll movement
  const springConfig = { stiffness: 60, damping: 20 };
  const springX1 = useSpring(x1, springConfig);
  const springX2 = useSpring(x2, springConfig);
  const springSkew = useSpring(skew, springConfig);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network delay and save to localStorage
    setTimeout(() => {
      const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      const newSubmission = { ...formState, date: new Date().toISOString() };
      localStorage.setItem('contact_submissions', JSON.stringify([...submissions, newSubmission]));
      
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });

      // Reset success message after a few seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const wordVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  return (
    <footer ref={containerRef} className="bg-black text-white pt-32 pb-10 overflow-hidden relative z-30">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Left Side: Call to Action & Socials */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <motion.h1 
                variants={titleVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="text-6xl md:text-9xl leading-[0.85] font-bold font-display tracking-tighter mix-blend-difference mb-8"
              >
                <motion.div variants={wordVariants} style={{ x: springX1, skewX: springSkew }}>LET'S</motion.div>
                <motion.div variants={wordVariants} style={{ x: springX2, skewX: springSkew }} className="text-zinc-700">WORK.</motion.div>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-zinc-400 text-lg max-w-md"
              >
                Have a project in mind? Let's build something scalable and performant together.
              </motion.p>
            </div>

             <div className="mt-12">
                <div className="flex gap-4">
                {SOCIALS.map((social, index) => {
                  const Icon = iconMap[social.icon] || ArrowUpRight;
                  return (
                    <motion.a 
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + (index * 0.1), type: "spring" }}
                      whileHover={{ 
                        scale: 1.1, 
                        y: -5, 
                        backgroundColor: "#fff", 
                        color: "#000", 
                        boxShadow: "0 0 20px rgba(255,255,255,0.4)" 
                      }}
                      className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-white transition-all duration-300"
                    >
                      <Icon size={24} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-zinc-900/30 border border-white/5 rounded-3xl p-8 backdrop-blur-sm"
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  type="spring"
                  className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4 text-green-500"
                >
                  <CheckCircle size={32} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-zinc-400">Thanks for reaching out. I'll get back to you soon.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 text-sm text-blue-400 hover:text-blue-300"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold mb-6">Drop a message</h3>
                
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-zinc-500 ml-1">Name</label>
                  <input
                    required
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder-zinc-700"
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-zinc-500 ml-1">Email</label>
                  <input
                    required
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder-zinc-700"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm text-zinc-500 ml-1">Message</label>
                  <textarea
                    required
                    id="message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder-zinc-700 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <HeroButton 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </HeroButton>
              </form>
            )}
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>{new Date().getFullYear()} © {PROFILE.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Designed & Built with <span className="text-red-500">♥</span> and <span className="text-blue-500">Code</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;