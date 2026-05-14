import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--accent-primary)',
          transformOrigin: '0%',
          scaleX: scrollYProgress,
          zIndex: 2000
        }}
      />
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="logo">DEV<span style={{color: 'var(--accent-primary)'}}>.</span>PORTFOLIO</a>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#skills" className="nav-link">Services</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
            Get Started
          </a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
