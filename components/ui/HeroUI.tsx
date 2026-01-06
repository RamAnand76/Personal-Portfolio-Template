import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

// Mimicking HeroUI Card
interface CardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const HeroCard: React.FC<CardProps> = ({ children, className = "", hoverEffect = true, ...props }) => {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl p-6 ${className}`}
      whileHover={hoverEffect ? { y: -5, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)" } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

// Mimicking HeroUI Button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'bordered' | 'ghost';
  color?: 'default' | 'primary' | 'secondary';
  children: React.ReactNode;
}

export const HeroButton: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'solid', 
  color = 'default', 
  className = "",
  ...props 
}) => {
  const baseStyles = "relative px-8 py-3 rounded-full font-medium transition-all duration-300 overflow-hidden group";
  
  const variants = {
    solid: {
      default: "bg-white text-black hover:bg-zinc-200",
      primary: "bg-blue-600 text-white hover:bg-blue-500",
      secondary: "bg-purple-600 text-white hover:bg-purple-500"
    },
    bordered: {
      default: "border border-white/20 text-white hover:bg-white/10",
      primary: "border border-blue-500/50 text-blue-400 hover:bg-blue-500/10",
      secondary: "border border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
    },
    ghost: {
      default: "text-zinc-400 hover:text-white hover:bg-white/5",
      primary: "text-blue-400 hover:text-blue-300 hover:bg-blue-500/10",
      secondary: "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
    }
  };

  const selectedStyle = variants[variant][color];

  return (
    <button className={`${baseStyles} ${selectedStyle} ${className}`} {...props}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};
