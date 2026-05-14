import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [hasEntered, setHasEntered] = useState(false);

  // Smooth scroll to top on entry
  useEffect(() => {
    if (hasEntered) {
      window.scrollTo(0, 0);
    }
  }, [hasEntered]);

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <motion.div
            key="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
            className="entrance-screen"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100vh',
              backgroundColor: 'var(--bg-color)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            }}
            onClick={() => setHasEntered(true)}
          >
            <div style={{ textAlign: 'center' }}>
              <Hero isEntranceMode={true} onEnter={() => setHasEntered(true)} />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.6, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                style={{ 
                  marginTop: '2rem', 
                  fontSize: '0.9rem', 
                  fontWeight: '800', 
                  letterSpacing: '5px',
                  color: 'var(--accent-primary)'
                }}
              >
                CLICK THE FLOWER TO ENTER
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
