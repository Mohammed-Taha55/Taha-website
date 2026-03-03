import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-40 px-6 relative overflow-hidden transition-colors duration-500">
      
      {/* NEW: Ambient Glow to close out the page */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-t from-sky-300/30 to-purple-300/30 dark:from-sky-500/10 dark:to-purple-500/10 blur-[100px] -z-10 pointer-events-none transition-colors duration-1000"></div>

      <div className="max-w-6xl mx-auto flex flex-col items-center text-center z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-24"
        >
          <p className="uppercase tracking-widest text-xs md:text-sm text-sky-500 mb-8 font-semibold">
            Got a project in mind?
          </p>
          <a 
            href="mailto:your.email@example.com" 
            className="text-5xl md:text-7xl lg:text-8xl font-sans font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-500 block"
          >
            Let's build <br className="md:hidden"/> something.
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="w-full max-w-3xl border-t border-zinc-200 dark:border-zinc-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-12 md:gap-8 transition-colors duration-500"
        >
          <div className="text-center md:text-left">
            <p className="text-zinc-400 dark:text-zinc-500 text-xs tracking-widest uppercase mb-2">Email</p>
            <a 
              href="mailto:your.email@example.com" 
              className="text-lg md:text-xl font-medium text-zinc-800 dark:text-zinc-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
            >
              mohammedtaha10683@gmail.com
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-zinc-400 dark:text-zinc-500 text-xs tracking-widest uppercase mb-2">Connect</p>
            <div className="flex justify-center md:justify-end gap-8 text-lg md:text-xl font-medium text-zinc-800 dark:text-zinc-200">
              <a 
                href="https://www.linkedin.com/in/mohammed-taha-aa449733a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                LinkedIn
              </a>
              <a 
                href="https://github.com/Mohammed-Taha55" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;