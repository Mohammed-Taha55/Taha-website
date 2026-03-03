import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { MdLightbulb, MdOutlineLightbulb } from 'react-icons/md'; // Unique lamp/bulb icons

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  const navLinks = ['Home', 'Skills', 'Projects', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed w-full z-50 top-0 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12 relative">
        
        {/* ANIMATED BORDER WRAPPER */}
        {/* We use p-[1px] to create a 1px gap where the glowing border shines through */}
        <div className="relative rounded-2xl p-[1px] overflow-hidden bg-transparent dark:bg-zinc-800/50 transition-colors duration-500 shadow-lg">
          
          {/* THE GLOWING LINE (Only visible in Dark Mode) */}
          <div className="absolute inset-0 hidden dark:block overflow-hidden rounded-2xl z-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_70%,#0ea5e9_85%,#a855f7_100%)]"
            />
          </div>

          {/* MAIN INNER NAVBAR */}
          <div className="relative flex justify-between items-center rounded-2xl bg-white/80 dark:bg-[#0A0A0A]/90 backdrop-blur-xl border border-zinc-200 dark:border-transparent p-4 w-full h-full z-10 transition-colors duration-500">
            
            {/* Matches the font-sans of your Hero section */}
            <a 
              href="#home" 
              onClick={() => setIsOpen(false)}
              className="text-2xl font-sans font-bold tracking-tighter text-zinc-900 dark:text-white transition-colors duration-500"
            >
              Taha
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-sans font-medium text-zinc-600 dark:text-zinc-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-500"
                >
                  {item}
                </a>
              ))}
              
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors duration-500 text-zinc-900 dark:text-white"
                title="Toggle Theme"
              >
                {/* Custom Lightbulb / Lamp Icon Toggle */}
                {isDark ? <MdLightbulb size={20} className="text-sky-400" /> : <MdOutlineLightbulb size={20} />}
              </button>
            </div>

            {/* Mobile Menu Controls */}
            <div className="flex md:hidden items-center space-x-4">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors duration-500 text-zinc-900 dark:text-white"
              >
                {isDark ? <MdLightbulb size={20} className="text-sky-400" /> : <MdOutlineLightbulb size={20} />}
              </button>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-zinc-900 dark:text-white transition-colors duration-500"
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-24 left-6 right-6 md:hidden bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl border border-zinc-200 dark:border-zinc-800/80 rounded-2xl shadow-2xl overflow-hidden z-40 transition-colors duration-500"
            >
              <div className="flex flex-col px-6 py-8 space-y-6 text-center">
                {navLinks.map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsOpen(false)} 
                    className="text-2xl font-sans font-bold tracking-tight text-zinc-800 dark:text-zinc-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;