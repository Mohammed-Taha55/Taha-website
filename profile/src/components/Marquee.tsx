import React from 'react';
import { motion } from 'framer-motion';

const Marquee: React.FC = () => {
  // A tailored list focusing on your ethos, process, and deliverables
  const items = [
    "Crafting Digital Experiences",
    "Pixel-Perfect Precision",
    "Fluid Animations",
    "Frontend Architecture",
    "Performance First",
    "Fullstack Development",
    "Interactive Web Design"
  ];

  return (
    <section className="py-8 bg-[#FAFAFA] dark:bg-[#0A0A0A] border-y border-zinc-200 dark:border-zinc-800 overflow-hidden flex items-center relative transition-colors duration-500">
      
      {/* Subtle Gradient Edge Masks for that premium "fade in/out" effect */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#FAFAFA] dark:from-[#0A0A0A] to-transparent z-10 pointer-events-none transition-colors duration-500"></div>
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#FAFAFA] dark:from-[#0A0A0A] to-transparent z-10 pointer-events-none transition-colors duration-500"></div>

      <div className="relative w-full flex whitespace-nowrap">
        <motion.div 
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35, // Slower, much more elegant panning speed
          }}
        >
          {/* We render the array twice to create a seamless infinite loop */}
          {[...Array(2)].map((_, arrayIndex) => (
            <div key={arrayIndex} className="flex items-center">
              {items.map((item, index) => (
                <React.Fragment key={index}>
                  <span className="text-xs md:text-sm font-sans tracking-[0.25em] uppercase text-zinc-500 dark:text-zinc-400 font-medium px-8 transition-colors duration-500">
                    {item}
                  </span>
                  <span className="text-zinc-300 dark:text-zinc-700 text-sm transition-colors duration-500">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;