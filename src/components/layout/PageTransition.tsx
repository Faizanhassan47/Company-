import React from 'react';
import { motion } from 'motion/react';
import { EASE } from '../motion/Motion';

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Site-wide page enter via Motion components.
 * Heavier scroll reveals stay on HomePage; every route still gets a light enter.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <motion.div
      className="page-transition-root"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};
