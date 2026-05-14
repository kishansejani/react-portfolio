import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Lotus from './Lotus';

const Hero = ({ isEntranceMode = false, onEnter }) => {
  if (isEntranceMode) {
    return (
      <div style={{ position: 'relative', width: '700px', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Lotus isStatic={true} />
        <motion.div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            cursor: 'pointer',
            zIndex: 100
          }}
          onClick={onEnter}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      </div>
    );
  }

  return (
    <section className="hero">
      <div className="gradient-bg" />
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className="fantastic-card"
        >
          <motion.span 
            className="tag"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles size={14} style={{ marginRight: '8px' }} /> Creative Developer & Designer
          </motion.span>
          
          <h1 className="hero-title" style={{ marginBottom: '0rem' }}>
            Designing the <span className="gradient-text">Future</span>
          </h1>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '400', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            where code meets artistry.
          </h2>

          <Lotus />

          <p className="hero-subtitle" style={{ marginTop: '2rem' }}>
            I build digital experiences that breathe. Interactive, fluid, and always "fantastic". 
            Scroll down to see the flower bloom further.
          </p>

          <div className="hero-btns">
            <a href="#projects" className="btn btn-primary" style={{ transform: 'scale(1.1)' }}>
              Explore My Universe <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>

        {/* Floating Decorative Elements */}
        <motion.div 
          className="glow-circle" 
          style={{ top: '-10%', left: '-20%' }}
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>
    </section>
  );
};

export default Hero;
