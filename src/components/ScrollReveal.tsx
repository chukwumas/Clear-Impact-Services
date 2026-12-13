/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  blurAmount?: number;
  as?: 'div' | 'section' | 'article';
}

/**
 * Scroll-triggered brief blur-to-sharp reveal.
 * Upcoming content peeks softly defocused at the viewport edge and resolves
 * smoothly into crisp clarity as the user scrolls down.
 * Automatically disables blur and motion when prefers-reduced-motion is enabled.
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
  blurAmount = 10,
  as = 'div'
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const MotionTag =
    as === 'section' ? motion.section : as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      initial={{
        opacity: 0.16,
        y: yOffset,
        filter: `blur(${blurAmount}px)`
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)'
      }}
      viewport={{
        once: true,
        amount: 'some',
        margin: '0px 0px -64px 0px'
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
