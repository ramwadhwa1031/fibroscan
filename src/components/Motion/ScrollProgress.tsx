import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Refined champagne scroll-progress indicator along the very top of the viewport.
 */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2.5px] origin-left bg-gradient-to-r from-champagne via-champagne-light to-sage"
      style={{ scaleX }}
    />
  );
};
