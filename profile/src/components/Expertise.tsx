import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiCode } from 'react-icons/fi';

const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden transition-colors duration-500 bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      
      {/* Background Ambient Glow */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-sky-300/30 dark:bg-purple-500/10 rounded-[100%] blur-[120px] -z-10 pointer-events-none"
      />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
        
        {/* LEFT SIDE: The Pitch (Text) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 flex flex-col"
        >
          <p className="uppercase tracking-widest text-xs md:text-sm text-sky-500 mb-6 font-semibold">
            Engineering Philosophy
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-zinc-900 dark:text-white mb-6 transition-colors duration-500">
            Bridging the gap between <br className="hidden lg:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-purple-500">
              Design & Architecture.
            </span>
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 transition-colors duration-500">
            In the modern web, aesthetics and performance must go hand in hand. I specialize in translating pixel-perfect designs into robust, scalable frontend architectures that deliver flawless, high-speed user experiences.
          </p>
          
          {/* Capability list focused on hardcore engineering */}
          <ul className="space-y-4">
            {['Scalable Component Architecture', 'Complex State Management & APIs', 'Fluid, 60fps UI Animations'].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300 font-medium">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-sky-400 to-purple-400" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT SIDE: The Animated Data Flow Graph */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="lg:w-1/2 w-full h-[400px] relative flex items-center justify-center bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/50 rounded-3xl shadow-2xl transition-colors duration-500 overflow-hidden"
        >
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-sky-200 via-zinc-300 to-purple-200 dark:from-sky-900 dark:via-zinc-700 dark:to-purple-900 -translate-y-1/2 z-0" />

          {/* Animated Data Packets flowing back and forth */}
          <motion.div
            animate={{ left: ["25%", "75%", "25%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 h-2 w-12 bg-gradient-to-r from-sky-400 to-purple-400 rounded-full blur-[2px] -translate-y-1/2 z-0 shadow-[0_0_15px_rgba(168,85,247,0.8)]"
          />

          {/* Left Node: Interface / Design */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[15%] md:left-[20%] flex flex-col items-center gap-3 z-10"
          >
            <div className="relative flex items-center justify-center w-20 h-20 bg-white dark:bg-zinc-900 rounded-full border-2 border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.3)]">
              <FiLayout className="text-3xl text-sky-500" />
              {/* Outer pulsing ring */}
              <motion.div 
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border border-sky-400"
              />
            </div>
            <span className="font-sans font-bold text-sm tracking-widest uppercase text-zinc-900 dark:text-white transition-colors duration-500">
              Interface
            </span>
          </motion.div>

          {/* Right Node: Logic / Architecture */}
          <motion.div 
            animate={{ y: [10, -10, 10] }} // Opposite movement to left node
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[15%] md:right-[20%] flex flex-col items-center gap-3 z-10"
          >
            <div className="relative flex items-center justify-center w-20 h-20 bg-white dark:bg-zinc-900 rounded-full border-2 border-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              <FiCode className="text-3xl text-purple-500" />
              {/* Outer pulsing ring */}
              <motion.div 
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1 }}
                className="absolute inset-0 rounded-full border border-purple-400"
              />
            </div>
            <span className="font-sans font-bold text-sm tracking-widest uppercase text-zinc-900 dark:text-white transition-colors duration-500">
              Logic
            </span>
          </motion.div>

          {/* Floating Micro-nodes (React, Next, Node, etc.) */}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-0 z-0 opacity-40 pointer-events-none">
             <div className="absolute top-[20%] left-[30%] w-2 h-2 bg-sky-400 rounded-full blur-[1px]"></div>
             <div className="absolute bottom-[20%] right-[30%] w-3 h-3 bg-purple-400 rounded-full blur-[1px]"></div>
             <div className="absolute top-[30%] right-[40%] w-1 h-1 bg-zinc-400 rounded-full"></div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Expertise;