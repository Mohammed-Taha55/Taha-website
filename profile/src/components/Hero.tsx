import React from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiTypescript } from 'react-icons/si';

const Hero: React.FC = () => {
  // Staggered animation variants for the text
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden transition-colors duration-500">
      
      {/* 1. Animated Ambient Background Orbs */}
      <motion.div 
        animate={{ y: [0, -30, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-sky-300/30 dark:bg-sky-500/10 rounded-full blur-[80px] -z-10 transition-colors duration-500"
      />
      <motion.div 
        animate={{ y: [0, 40, 0], x: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-300/30 dark:bg-purple-500/10 rounded-full blur-[100px] -z-10 transition-colors duration-500"
      />

      {/* 2. Floating Tech Icons (Hidden on tiny screens, visible on normal mobile/desktop) */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-12 md:right-32 p-4 bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 rounded-2xl shadow-xl z-0 hidden sm:block transition-colors duration-500"
      >
        <SiReact className="text-4xl text-sky-500" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-40 left-12 md:left-32 p-4 bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 rounded-2xl shadow-xl z-0 hidden sm:block transition-colors duration-500"
      >
        <SiTypescript className="text-4xl text-blue-600 dark:text-blue-500" />
      </motion.div>

      {/* Main Centered Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto flex flex-col items-center text-center z-10"
      >
        
        {/* Pulsing Availability Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-500">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs md:text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors duration-500">
              Available for new opportunities
            </span>
          </div>
        </motion.div>

        {/* Core Typography */}
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-sans font-bold tracking-tight text-zinc-900 dark:text-white mb-6 transition-colors duration-500">
          Crafting digital <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-purple-500">
            experiences
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed transition-colors duration-500">
          I'm a Frontend Engineer specializing in building exceptional, interactive, and high-performance applications with React and TypeScript.
        </motion.p>

        {/* Animated Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Explore My Work
          </motion.a>
          
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all duration-300"
          >
            Contact Me
          </motion.a>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;