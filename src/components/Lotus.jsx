import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Lotus = ({ isStatic = false }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  // Smooth scroll progress
  const smoothProgress = useSpring(isStatic ? 0 : scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001
  });

  // Helper to handle static state (fully closed)
  const getRotation = (target) => isStatic ? 0 : target;

  // Layered bloom rotations
  const outerRotations = [
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(-150)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(-120)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(-90)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(-60)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(-30)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(0)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(30)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(60)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(90)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(120)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(150)]),
    useTransform(smoothProgress, [0, 0.4], [0, getRotation(180)]),
  ];

  const midRotations = [
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(-100)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(-70)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(-40)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(-10)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(20)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(50)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(80)]),
    useTransform(smoothProgress, [0.1, 0.5], [0, getRotation(110)]),
  ];

  const innerRotations = [
    useTransform(smoothProgress, [0.2, 0.6], [0, getRotation(-45)]),
    useTransform(smoothProgress, [0.2, 0.6], [0, getRotation(-22)]),
    useTransform(smoothProgress, [0.2, 0.6], [0, getRotation(0)]),
    useTransform(smoothProgress, [0.2, 0.6], [0, getRotation(22)]),
    useTransform(smoothProgress, [0.2, 0.6], [0, getRotation(45)]),
  ];

  const scale = useTransform(smoothProgress, [0, 0.3], [isStatic ? 1 : 0.8, isStatic ? 1 : 1.5]);
  const opacity = useTransform(smoothProgress, [0, 0.1], [isStatic ? 0.8 : 0.5, 1]);
  const yParallax = useTransform(smoothProgress, [0, 1], [0, isStatic ? 0 : -250]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: 'relative', 
        width: '700px', 
        height: '600px', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        margin: '0 auto',
        perspective: '1000px',
        overflow: 'visible'
      }}
    >
      {/* Background Petal Glow */}
      <motion.div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 105, 180, 0.15) 0%, transparent 70%)',
          scale: scale,
          y: yParallax,
          zIndex: 0
        }}
      />

      {/* Petal Rendering Logic */}
      {outerRotations.map((rot, i) => (
        <motion.svg
          key={`outer-${i}`}
          style={{
            position: 'absolute',
            width: '240px',
            height: '320px',
            originY: '100%',
            rotate: rot,
            scale: scale,
            opacity: isStatic ? 0.4 : useTransform(smoothProgress, [0, 0.2], [0.3, 0.6]),
            y: yParallax,
            zIndex: 1
          }}
          viewBox="0 0 100 150"
        >
          <path
            d="M50 0 C80 50 80 100 50 150 C20 100 20 50 50 0"
            fill="rgba(255, 105, 180, 0.4)"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="0.5"
          />
        </motion.svg>
      ))}

      {midRotations.map((rot, i) => (
        <motion.svg
          key={`mid-${i}`}
          style={{
            position: 'absolute',
            width: '180px',
            height: '240px',
            originY: '100%',
            rotate: rot,
            scale: scale,
            opacity: isStatic ? 0 : useTransform(smoothProgress, [0.1, 0.3], [0, 0.8]),
            y: yParallax,
            zIndex: 2
          }}
          viewBox="0 0 100 150"
        >
          <path
            d="M50 0 C80 50 80 100 50 150 C20 100 20 50 50 0"
            fill="rgba(255, 20, 147, 0.6)"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="0.5"
          />
        </motion.svg>
      ))}

      {innerRotations.map((rot, i) => (
        <motion.svg
          key={`inner-${i}`}
          style={{
            position: 'absolute',
            width: '120px',
            height: '160px',
            originY: '100%',
            rotate: rot,
            scale: scale,
            opacity: isStatic ? 0 : useTransform(smoothProgress, [0.2, 0.4], [0, 1]),
            y: yParallax,
            zIndex: 3
          }}
          viewBox="0 0 100 150"
        >
          <path
            d="M50 0 C80 50 80 100 50 150 C20 100 20 50 50 0"
            fill="rgba(255, 182, 193, 0.9)"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="0.5"
          />
        </motion.svg>
      ))}

      {/* Core */}
      <motion.div
        style={{
          width: '20px',
          height: '20px',
          background: 'white',
          borderRadius: '50%',
          boxShadow: '0 0 20px white',
          y: yParallax,
          zIndex: 5,
          scale: scale
        }}
      />
    </div>
  );
};

export default Lotus;
