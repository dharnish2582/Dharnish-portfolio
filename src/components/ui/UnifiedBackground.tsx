import { motion } from 'motion/react';

export const UnifiedBackground = () => {
  return (
    <div className="absolute inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Base Dark Layer */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      {/* Animated Spotlights */}
      <div className="absolute inset-0 opacity-[0.25]">
        {/* Primary Glow */}
        <motion.div
          animate={{
            x: ['-20%', '20%', '-20%'],
            y: ['-10%', '10%', '-10%'],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,#7a0c0c_0%,#5a0f0f_50%,transparent_100%)] blur-[120px]"
        />
        
        {/* Secondary Glow */}
        <motion.div
          animate={{
            x: ['20%', '-20%', '20%'],
            y: ['10%', '-10%', '10%'],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,#5a0f0f_0%,#3a0a0a_50%,transparent_100%)] blur-[100px] opacity-60"
        />

        {/* Third Layer - Subtle Maroon Tint */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-full bg-[radial-gradient(circle,#1a0a0a_0%,transparent_70%)] blur-[150px] opacity-40"
        />
      </div>

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
        style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }}
      />
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />
    </div>
  );
};
