import React from 'react';
import { motion } from 'framer-motion';

const ScrollReveal = ({ children, direction = 'up', delay = 0 }) => {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 100 : direction === 'down' ? -100 : 0,
      x: direction === 'left' ? 100 : direction === 'right' ? -100 : 0,
      rotateX: 20, // 3D tilt
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 1,
        delay: delay,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={variants}
      style={{ perspective: '1000px' }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
