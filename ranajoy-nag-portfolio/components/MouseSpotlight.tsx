import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

type CursorVariant = 'default' | 'pointer' | 'text' | 'suppressed';

export const MouseSpotlight: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the movement with spring physics for a high-end feel
  const springConfig = { damping: 35, stiffness: 250, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const [isVisible, setIsVisible] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      
      // Determine cursor variant based on target element
      const isPointer = !!target.closest('a, button, [role="button"], .cursor-pointer');
      const isText = !!target.closest('p, h1, h2, h3, h4, h5, h6, span, li');
      const isImageArea = !!target.closest('.disable-spotlight');

      if (isImageArea) {
        setCursorVariant('suppressed');
      } else if (isPointer) {
        setCursorVariant('pointer');
      } else if (isText) {
        setCursorVariant('text');
      } else {
        setCursorVariant('default');
      }
      
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {/* Background Spotlight - Only visible when not suppressed */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible && cursorVariant !== 'suppressed' ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Primary Soft Spotlight */}
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full mix-blend-screen"
          style={{
            left: smoothX,
            top: smoothY,
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0) 70%)',
          }}
        />
        
        {/* Secondary Distant Glow */}
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[80px] mix-blend-screen"
          style={{
            left: smoothX,
            top: smoothY,
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, rgba(139, 92, 246, 0) 60%)',
          }}
        />
      </motion.div>

      {/* Custom Cursor Dot/Ring */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
        style={{
          left: smoothX,
          top: smoothY,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
        }}
      >
        {/* Main Interactive Element */}
        <motion.div
          className="relative flex items-center justify-center"
          animate={cursorVariant}
          variants={{
            default: {
              width: 6,
              height: 6,
              backgroundColor: "#ffffff",
              borderRadius: "100%",
              scale: 1,
            },
            pointer: {
              width: 48,
              height: 48,
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.4)",
              borderRadius: "100%",
              scale: 1.1,
            },
            text: {
              width: 2,
              height: 24,
              backgroundColor: "#ffffff",
              borderRadius: "4px",
              scale: 0.8,
            },
            suppressed: {
              width: 8,
              height: 8,
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              borderRadius: "100%",
              scale: 1,
            }
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
            mass: 0.5
          }}
        >
          {/* Inner Core Dot for Pointer mode */}
          {cursorVariant === 'pointer' && (
            <motion.div 
              layoutId="cursor-core"
              className="w-1.5 h-1.5 bg-white rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </motion.div>

        {/* Outer Glow (Subtle) */}
        <motion.div
          className="absolute inset-0 bg-indigo-500/20 rounded-full blur-[8px]"
          animate={{
            scale: cursorVariant === 'pointer' ? 2 : 1,
            opacity: cursorVariant === 'suppressed' ? 0 : 0.4
          }}
        />
      </motion.div>
    </div>
  );
};