import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  key?: string;
}

export default function SpotlightCard({ children, className, spotlightColor = 'rgba(220, 38, 38, 0.25)' }: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'group relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-black via-[#0f0f0f] to-[#1a0505] p-9 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_40px_rgba(128,0,0,0.15)]',
        className
      )}
    >
      {/* Soft Bloom Effect */}
      <div className="absolute inset-0 bg-accent/0 transition-colors duration-500 group-hover:bg-accent/[0.02]" />
      
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[30px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, ${spotlightColor}, transparent 60%)`
          ),
        }}
      />
      
      {/* Inner Content */}
      <div className="relative z-10 flex h-full flex-col justify-between space-y-4">
        {children}
      </div>
    </motion.div>
  );
}
