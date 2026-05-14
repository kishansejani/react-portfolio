import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const About = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  return (
    <section id="about" className="about" style={{ backgroundColor: 'white', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <ScrollReveal>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <motion.div
              style={{ y, opacity }}
            >
              <span className="tag">Creative Vision</span>
              <motion.h2 
                className="section-title" 
                style={{ fontSize: '4rem', marginBottom: '2rem', lineHeight: '1.1' }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true }}
              >
                Transforming <span className="gradient-text">Complex Ideas</span> <br /> 
                into Simple, Beautiful Realities.
              </motion.h2>
              <motion.p 
                style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                viewport={{ once: true }}
              >
                I believe that every pixel has a purpose. My approach combines technical precision 
                with artistic intuition to create digital products that feel as good as they look.
              </motion.p>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
      
      {/* Decorative Parallax Blobs */}
      <motion.div 
        className="blob" 
        style={{ top: '20%', right: '-10%', width: '400px', height: '400px', background: 'rgba(59, 130, 246, 0.05)' }}
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
};

export default About;
