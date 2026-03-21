import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // We use raw motion values for performance on trails
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Create an array of springs with increasing dampening for the trailing "comet tail" effect
  const springs = Array.from({ length: 8 }).map((_, i) => {
    return {
      x: useSpring(cursorX, { stiffness: 400 - i * 40, damping: 25 + i * 4, mass: 0.2 + i * 0.1 }),
      y: useSpring(cursorY, { stiffness: 400 - i * 40, damping: 25 + i * 4, mass: 0.2 + i * 0.1 })
    };
  });

  useEffect(() => {
    // Only enable on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const updateMousePosition = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible, cursorX, cursorY]);

  // Don't render anything on touch devices
  if (typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches) return null;
  // Don't render until first mouse move
  if (!isVisible && cursorX.get() === -100) return null;

  const cosmicColors = ['#ffffff', '#c4b5fd', '#8b5cf6', '#6366f1', '#ec4899', '#fbcfe8', '#f59e0b', '#fcd34d'];

  return (
    <>
      {/* Outer Deep Cosmos Glow */}
      <motion.div
        className="fixed top-0 left-0 w-48 h-48 rounded-full pointer-events-none z-[9997] mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(236,72,153,0.05) 50%, transparent 70%)',
          x: springs[7].x,
          y: springs[7].y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      />

      {/* Trailing Dots (The "Comet Tail") */}
      {springs.map((spring, index) => {
        // Skip the first one as it will be our main cursor
        if (index === 0) return null;
        
        const size = 14 - index * 1.5; // Gradually gets smaller
        const opacity = 1 - (index * 0.1); // Gradually gets more transparent
        
        return (
          <motion.div
            key={index}
            className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998]"
            style={{
              width: size,
              height: size,
              background: cosmicColors[index],
              boxShadow: `0 0 ${size * 2.5}px ${cosmicColors[index]}`,
              x: spring.x,
              y: spring.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            animate={{
              opacity: isHovering ? 0 : opacity, // Disappear when hovering interactive elements
              scale: isHovering ? 0 : 1,
            }}
            transition={{ duration: 0.2 }}
          />
        );
      })}

      {/* Main Cursor (The glowing core) */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999]"
        style={{
          background: 'rgba(255, 255, 255, 1)',
          boxShadow: '0 0 10px #ffffff, 0 0 20px #6366f1, 0 0 30px #ec4899',
          x: springs[0].x,
          y: springs[0].y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 3.5 : 1,
          backgroundColor: isHovering ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,1)',
          border: isHovering ? '2px solid rgba(165,180,252,0.8)' : '0px solid transparent',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />
    </>
  );
}
