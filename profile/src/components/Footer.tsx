import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500 font-light w-full transition-colors duration-500">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row justify-between items-center">
        <p>© {new Date().getFullYear()} Designed and coded by Taha.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a 
                 target="_blank" 
                rel="noreferrer"
          href="https://www.linkedin.com/in/mohammed-taha-aa449733a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="hover:text-zinc-900 dark:hover:text-white transition-colors">LinkedIn</a>
          <a 
                target="_blank" 
                rel="noreferrer"
          href="https://github.com/Mohammed-Taha55" className="hover:text-zinc-900 dark:hover:text-white transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;