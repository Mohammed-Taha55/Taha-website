import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import Agency from '../assets/Agency.png';
import Saas from '../assets/Saas.png';
import Food from "../assets/Food.png";
import Eye from "../assets/Eyemax.png";
import Weather from "../assets/weather.png";

const projects = [
  {
    title: "DevTinder",
    category: "Fullstack Development",
    description: "Designed a developer networking platform enabling users to connect through shared interests, explore profiles, and interact smoothly through streamlined features focused on collaboration.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2370&auto=format&fit=crop",
    liveLink: "https://www.devtinderr.website",
    githubLink: "https://github.com/Mohammed-Taha55/DevTinder-frontend",
  },
  {
    title: "Weather app",
    category: "React & TypeScript",
    description: "Created a real-time weather application featuring global forecasts, an interactive map, and clear visual indicators for temperature, conditions, and detailed air quality information.",
    img: Weather,
    liveLink: "https://weather-app-omega-indol.vercel.app/",
    githubLink: "https://github.com/Mohammed-Taha55/Weather-app",
  },
  {
    title: "Agency-website",
    category: "React & TypeScript",
    description: "Developed a modern agency website using React and Tailwind CSS with responsive design, smooth animations, and interactive sections to showcase services, projects, and team.",
    img: Agency, 
    liveLink: "https://agency-website-gray-mu.vercel.app",
    githubLink: "https://github.com/Mohammed-Taha55/Agency-Website",
  },
  {
    title: "Saas-landing-page",
    category: "Frontend & Animation",
    description: "Built a polished SaaS landing page with custom gradients, motion effects, and responsive layouts to deliver a visually engaging and professional user experience.",
    img: Saas,
    liveLink: "https://saas-dark-landing-page-six.vercel.app/",
    githubLink: "https://saas-dark-landing-page-six.vercel.app/",
  },
  {
    title: "Food-app",
    category: "React & TypeScript",
    description: "A modern responsive food ordering frontend with dynamic menus, product pages, cart UI, and smooth user experience built using Next.js, TypeScript, and TailwindCSS.",
    img: Food,
    liveLink: "https://food-app-55.vercel.app/",
    githubLink: "https://github.com/Mohammed-Taha55/food-app",
  },
  {
    title: "Eyemax-Optical-Store",
    category: "React & TypeScript",
    description: "I built a modern website for my brother's optical shop, featuring design, engaging GIFs, product displays, service details, and a seamless user experience.",
    img: Eye,
    liveLink: "https://eyemax-optical-store.vercel.app/",
    githubLink: "https://github.com/Mohammed-Taha55/eyemax",
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 lg:px-24 bg-[#FAFAFA]/50 dark:bg-[#0A0A0A]/50 relative overflow-hidden transition-colors duration-500">
      
      <motion.div 
        animate={{ x: [-20, 20, -20], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-purple-200/40 dark:bg-purple-500/5 rounded-full blur-[100px] -z-10 pointer-events-none transition-colors duration-1000"
      />

      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-sans font-bold tracking-tight mb-20 border-b border-zinc-200 dark:border-zinc-800 pb-8 text-zinc-900 dark:text-white transition-colors duration-500"
        >
          Selected Works
        </motion.h2>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 lg:gap-16 items-center`}
            >
              
              {/* IMAGE CONTAINER */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full md:w-3/5 group/image relative p-[1px] rounded-2xl overflow-hidden shadow-xl"
              >
                {/* FIXED: Opacity is now always 100% visible (opacity-100).
                  FIXED: Replaced Framer Motion spin with GPU-accelerated Tailwind 'animate-spin' 
                */}
                <div className="absolute inset-0 hidden dark:block z-0 opacity-100">
                  <div
                    style={{ animationDuration: '4s' }}
                    className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_70%,#0ea5e9_85%,#a855f7_100%)] animate-spin"
                  />
                </div>

                <div className="relative z-10 w-full aspect-video rounded-[15px] overflow-hidden bg-zinc-200 dark:bg-zinc-900 border border-zinc-200 dark:border-transparent transition-colors duration-500">
                  <motion.img 
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-contain opacity-90 group-hover/image:opacity-100"
                  />
                </div>
              </motion.div>

              {/* TEXT & DETAILS CONTAINER */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="w-full md:w-2/5 flex flex-col justify-center"
              >
                <p className="text-xs uppercase tracking-widest text-sky-500 mb-4 font-semibold">
                  {project.category}
                </p>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold tracking-tight mb-4 text-zinc-900 dark:text-white transition-colors duration-500">
                  {project.title}
                </h3>
                
                <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed transition-colors duration-500">
                  {project.description}
                </p>

                {/* ANIMATED BUTTONS ROW */}
                <div className="flex items-center gap-6">
                  
                  {/* Premium 'Live Demo' Button with Shimmer & Lift */}
                  <motion.a 
                    whileHover="hover"
                    whileTap="tap"
                    initial="initial"
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="relative flex items-center gap-2 px-8 py-3.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium rounded-full overflow-hidden shadow-lg transition-colors duration-500"
                  >
                    {/* The sweeping glass shimmer */}
                    <motion.div 
                      variants={{
                        initial: { left: "-100%" },
                        hover: { left: "100%" }
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 dark:via-black/10 to-transparent skew-x-12 z-0"
                    />
                    
                    <span className="relative z-10">Live Demo</span>
                    
                    {/* The lifting icon */}
                    <motion.div
                      variants={{
                        initial: { x: 0, y: 0 },
                        hover: { x: 4, y: -4 }
                      }}
                      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                      className="relative z-10"
                    >
                      <FiExternalLink size={18} />
                    </motion.div>
                  </motion.a>
                  
                  {/* Premium 'Source' Button with Spin & Underline */}
                  <motion.a 
                    whileHover="hover"
                    whileTap="tap"
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex items-center gap-2 px-4 py-3 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-medium transition-colors duration-300"
                  >
                    {/* Spinning GitHub Icon */}
                    <motion.div
                      variants={{
                        initial: { rotate: 0 },
                        hover: { rotate: 360 }
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <FiGithub size={20} />
                    </motion.div>
                    
                    <span>Source</span>

                    {/* Animated Underline */}
                    <span className="absolute bottom-2 left-4 right-4 h-[2px] bg-zinc-900 dark:bg-white origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out rounded-full" />
                  </motion.a>

                </div>

              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;