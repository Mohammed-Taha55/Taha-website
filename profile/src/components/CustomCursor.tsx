import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);

  // useMotionValue allows us to track the mouse without triggering React re-renders (Flawless 60fps)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // useSpring applies physics to the outer ring so it "trails" smoothly behind the dot
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over a link, button, or an element inside them
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* 1. The Inner Dot (Instantly follows the mouse) */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 0 : 1, // Shrinks away when hovering
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 w-2 h-2 bg-zinc-900 dark:bg-white rounded-full pointer-events-none z-[9999] hidden md:block"
      />

      {/* 2. The Outer Trailing Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          backgroundColor: isHovering ? "rgba(14, 165, 233, 0.15)" : "rgba(0, 0, 0, 0)", // Soft sky-blue fill on hover
          borderColor: isHovering ? "rgba(14, 165, 233, 0.6)" : "rgba(161, 161, 170, 0.4)", // Sky-blue border on hover, dim grey otherwise
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 w-8 h-8 border border-zinc-400 dark:border-zinc-500 rounded-full pointer-events-none z-[9998] hidden md:block"
      />
    </>
  );
};

export default CustomCursor;