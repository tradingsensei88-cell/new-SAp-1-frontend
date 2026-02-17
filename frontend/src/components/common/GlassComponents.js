import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const GlassCard = ({ children, className, hover = true, ...props }) => {
  return (
    <motion.div
      className={cn(
        "glass-card rounded-2xl p-6 transition-all duration-300",
        hover && "hover:glass-card-hover hover:scale-[1.02]",
        className
      )}
      whileHover={hover ? { y: -4 } : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const GlowButton = ({ children, className, variant = 'primary', ...props }) => {
  const variants = {
    primary: "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 glow-orange hover:glow-orange-strong",
    secondary: "glass-card hover:glass-card-hover",
    outline: "border-2 border-white/20 hover:border-white/40 hover:bg-white/5"
  };

  return (
    <motion.button
      className={cn(
        "px-8 py-3 rounded-full font-heading font-bold text-white transition-all duration-300",
        variants[variant],
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const LoadingSpinner = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };

  return (
    <div className={cn(
      "animate-spin rounded-full border-t-transparent border-orange-500",
      sizeClasses[size]
    )} />
  );
};

export const Badge = ({ children, variant = 'default', className }) => {
  const variants = {
    default: "bg-white/10 text-white",
    success: "bg-emerald-500/20 text-emerald-400",
    warning: "bg-amber-500/20 text-amber-400",
    error: "bg-red-500/20 text-red-400"
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-xs font-medium",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};
