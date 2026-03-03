import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, 
  SiTypescript, 
  SiJavascript, 
  SiTailwindcss, 
  SiFramer, 
  SiNextdotjs, 
  SiRedux, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiGithub 
} from 'react-icons/si';

const skillCategories = [
  {
    title: "Frontend & UI",
    skills: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "Javascript", Icon: SiJavascript },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "Framer Motion", Icon: SiFramer },
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "MongoDB", Icon: SiMongodb },
    ]
  },
  {
    title: "State & Version Control",
    skills: [
      { name: "Redux", Icon: SiRedux },
      { name: "Github", Icon: SiGithub },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden transition-colors duration-500">
      
      {/* Animated Ambient Glow */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-200/30 dark:bg-sky-500/5 rounded-full blur-[120px] -z-10 pointer-events-none transition-colors duration-1000"
      />

      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-widest text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mb-4 font-medium transition-colors duration-500">
            Technical Arsenal
          </p>
          <h2 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-zinc-900 dark:text-white transition-colors duration-500">
            The tools I use to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-purple-500">
              build the future.
            </span>
          </h2>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="flex flex-col md:flex-row gap-8 md:gap-16">
              <div className="md:w-1/4 flex-shrink-0 pt-4">
                <h3 className="text-lg font-sans font-semibold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2 transition-colors duration-500">
                  {category.title}
                </h3>
              </div>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="md:w-3/4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              >
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group relative p-[1px] rounded-2xl overflow-hidden shadow-sm hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(14,165,233,0.15)] transition-all duration-300 cursor-default"
                  >
                    {/* Animated Glowing Border (Dark Mode Only) */}
                    <div className="absolute inset-0 hidden dark:block z-0 overflow-hidden rounded-2xl opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_70%,#0ea5e9_85%,#a855f7_100%)]"
                      />
                    </div>

                    {/* Inner Solid Card Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center gap-4 p-6 bg-white/80 dark:bg-[#111111]/95 backdrop-blur-md rounded-[15px] border border-zinc-200 dark:border-transparent w-full h-full transition-colors duration-500">
                      <skill.Icon className="text-3xl text-zinc-400 dark:text-zinc-500 group-hover:text-sky-500 transition-colors duration-300" />
                      <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;