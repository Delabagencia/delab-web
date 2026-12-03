import React from 'react';
import { motion, type Variants } from 'framer-motion';

/**
 * Editorial cubic-bezier easing curve for Swiss editorial aesthetics.
 * Crisp, refined, and snappy without floaty bounce.
 */
export const editorialEase = [0.16, 1, 0.3, 1] as const;

/**
 * Container variant that staggers direct motion children
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

/**
 * Slower stagger for dense card grids
 */
export const gridStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

/**
 * Editorial fade & slide up for section titles, headers, and metadata stamps
 */
export const editorialFadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: editorialEase,
    },
  },
};

/**
 * Card entrance with slight scale and slide for tactile editorial feel
 */
export const cardEntrance: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: editorialEase,
    },
  },
};

/**
 * Sideways editorial slide for index bars and horizontal dividers
 */
export const editorialSlideX: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: editorialEase,
    },
  },
};

interface StaggerSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  viewportAmount?: number;
  id?: string;
}

/**
 * Reusable wrapper that triggers a staggered entrance when scrolled into view
 */
export const StaggerSection: React.FC<StaggerSectionProps> = ({
  children,
  className = '',
  delay = 0.05,
  viewportAmount = 0.15,
  id,
}) => {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: viewportAmount }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.12,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * Reusable wrapper for staggered card grids (Services, Portfolio, Packages, Pillars)
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  staggerDelay = 0.12,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.05,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export { motion };
