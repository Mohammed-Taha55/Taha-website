import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

// The words that will flash before revealing your name
const words = ["Design.", "Code.", "Innovate.", "Taha."];

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // If we reach the last word ("Taha."), hold it on screen then complete
    if (index === words.length - 1) {
      setTimeout(() => {
        onComplete();
      }, 1400); // Wait 1.4 seconds on your name before sliding up
      return;
    }

    // How fast the words flash (350ms per word)
    const timer = setTimeout(() => {
      setIndex(index + 1);
    }, 350); 

    return () => clearTimeout(timer);
  }, [index, onComplete]);

  return (
    <motion.div
      exit={{ y: "-100vh" }} // Sweeps up to reveal the site
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0A0A] overflow-hidden"
    >
      
      {/* Ambient Glow that blooms only when your name appears */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ 
          opacity: index === words.length - 1 ? 0.4 : 0,
          scale: index === words.length - 1 ? 1 : 0.5
        }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-sky-500 to-purple-500 rounded-full blur-[100px] pointer-events-none"
      />

      {/* The Flashing Text Container */}
      <div className="flex items-center justify-center h-24 overflow-hidden relative z-10">
        <AnimatePresence mode="wait">
          <motion.h1
            key={index}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`text-5xl md:text-7xl font-sans font-bold tracking-tighter ${
              index === words.length - 1 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-500" // Glowing gradient for your name
                : "text-zinc-50" // Plain white for the intro words
            }`}
          >
            {words[index]}
          </motion.h1>
        </AnimatePresence>
      </div>
      
    </motion.div>
  );
};

export default Preloader;