import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, type HTMLMotionProps } from 'motion/react';

export const EASE = [0.22, 1, 0.36, 1] as const;

const viewport = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' } as const;

type FadeProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'article' | 'section';
};

/** Scroll-triggered fade/rise — Motion whileInView component */
export const FadeIn: React.FC<FadeProps> = ({
  children,
  className,
  delay = 0,
  y = 40,
  as = 'div'
}) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
};

type ClipProps = HTMLMotionProps<'div'> & { delay?: number };

/** Image/media clip reveal */
export const ClipReveal: React.FC<ClipProps> = ({ children, className, delay = 0, ...rest }) => (
  <motion.div
    className={className}
    initial={{ clipPath: 'inset(12% 12% 12% 12%)', scale: 1.04 }}
    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
    viewport={viewport}
    transition={{ duration: 1.1, delay, ease: EASE }}
    {...rest}
  >
    {children}
  </motion.div>
);

type EnterProps = HTMLMotionProps<'div'> & { delay?: number; y?: number };

/** Above-the-fold enter — waits for logo intro via Motion animate */
export const Enter: React.FC<EnterProps> = ({
  children,
  className,
  delay = 0,
  y = 28,
  ...rest
}) => {
  const [ready, setReady] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.intro === 'done'
  );

  useEffect(() => {
    if (ready) return;
    const onDone = () => setReady(true);
    document.addEventListener('tekmora-intro-done', onDone);
    const t = window.setTimeout(() => setReady(true), 3200);
    return () => {
      document.removeEventListener('tekmora-intro-done', onDone);
      window.clearTimeout(t);
    };
  }, [ready]);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 1, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

/** Subtle scroll-linked parallax on a child (usually an img wrapper) */
export const Parallax: React.FC<{
  children: React.ReactNode;
  className?: string;
  strength?: number;
}> = ({ children, className, strength = 48 }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden', height: '100%', width: '100%' }}>
      <motion.div style={{ y, height: '120%', width: '100%', willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
};

type MagneticProps = HTMLMotionProps<'div'> & {
  asChild?: boolean;
};

/** Light magnetic hover via Motion gestures */
export const Magnetic: React.FC<MagneticProps> = ({ children, className, style, ...rest }) => (
  <motion.div
    className={className}
    style={{ display: 'inline-flex', ...style }}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
    {...rest}
  >
    {children}
  </motion.div>
);
