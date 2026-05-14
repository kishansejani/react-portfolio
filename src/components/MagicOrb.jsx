import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const MagicOrb = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  // Smooth spring for more "natural" feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Animations tied to scroll
  const orbScale = useTransform(smoothProgress, [0, 0.3], [1, 2.2]);
  const orbRotate = useTransform(smoothProgress, [0, 1], [0, 720]);
  const ringExpand = useTransform(smoothProgress, [0, 0.5], [1, 1.8]);
  const particleDistance = useTransform(smoothProgress, [0, 0.5], [100, 350]);
  const yParallax = useTransform(smoothProgress, [0, 1], [0, -400]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: 'relative', 
        width: '100%', 
        height: '600px', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        margin: '2rem 0',
        perspective: '1500px',
        overflow: 'visible'
      }}
    >
      {/* Central Core - High Intensity */}
      <motion.div
        style={{
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #3B82F6 0%, #1D4ED8 100%)',
          boxShadow: `0 0 80px rgba(59, 130, 246, 0.6)`,
          scale: orbScale,
          rotateY: orbRotate,
          y: yParallax,
          zIndex: 10,
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {/* Internal Core Spinning */}
        <motion.div 
          style={{
            width: '60%',
            height: '60%',
            background: 'white',
            borderRadius: '40%',
            filter: 'blur(10px)',
            opacity: 0.4
          }}
          animate={{ rotate: 360, borderRadius: ['40%', '60%', '40%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>

      {/* Dynamic Orbital Rings - More Complex */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: `${250 + i * 80}px`,
            height: `${250 + i * 80}px`,
            border: '1px solid rgba(59, 130, 246, 0.15)',
            borderRadius: '50%',
            rotateX: 75 + i * 5,
            rotateY: i * 45,
            rotateZ: useTransform(smoothProgress, [0, 1], [0, (i + 1) * 360]),
            scale: ringExpand,
            y: yParallax,
            zIndex: 5
          }}
        />
      ))}

      {/* Cyber Nodes / Constellation - Spreads out on scroll */}
      {[...Array(24)].map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        return (
          <motion.div
            key={`node-${i}`}
            style={{
              position: 'absolute',
              width: i % 3 === 0 ? '6px' : '3px',
              height: i % 3 === 0 ? '6px' : '3px',
              background: '#3B82F6',
              borderRadius: '50%',
              zIndex: 8,
              boxShadow: '0 0 10px #3B82F6',
              x: useTransform(smoothProgress, [0, 0.5], [
                Math.cos(angle) * 100,
                Math.cos(angle) * particleDistance.get() + Math.sin(smoothProgress.get() * 5) * 50
              ]),
              y: useTransform(smoothProgress, [0, 0.5], [
                Math.sin(angle) * 100,
                Math.sin(angle) * particleDistance.get() + Math.cos(smoothProgress.get() * 5) * 50 + yParallax.get()
              ]),
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1
            }}
          />
        );
      })}

      {/* Connective Lines - Dynamic SVG Grid */}
      <svg 
        style={{ position: 'absolute', width: '1000px', height: '1000px', pointerEvents: 'none', zIndex: 4 }}
        viewBox="0 0 1000 1000"
      >
        {/* Placeholder for dynamic lines if needed, but for now particles are enough */}
      </svg>
    </div>
  );
};

export default MagicOrb;
