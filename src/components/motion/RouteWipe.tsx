import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import './RouteWipe.css';

/** Orange route wipe — Motion AnimatePresence component */
export const RouteWipe: React.FC = () => {
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) {
      setReady(true);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setShow(true);
    const t = window.setTimeout(() => setShow(false), 720);
    return () => window.clearTimeout(t);
  }, [location.pathname, ready]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key={location.pathname}
          className="route-wipe"
          aria-hidden="true"
          initial={{ y: '100%' }}
          animate={{ y: ['100%', '0%', '-100%'] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
        />
      ) : null}
    </AnimatePresence>
  );
};
