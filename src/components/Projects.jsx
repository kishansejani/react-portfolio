import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const projects = [
  {
    number: '01',
    title: 'E-commerce Platform',
    category: 'Web Development',
    description: 'A modern e-commerce solution with a focus on speed and conversion.',
    image: '/projects/ecommerce.png',
    color: '#EFF6FF'
  },
  {
    number: '02',
    title: 'SaaS Dashboard',
    category: 'UI/UX Design',
    description: 'An intuitive dashboard for managing complex data sets with real-time updates.',
    image: '/projects/dashboard.png',
    color: '#FDF2F8'
  },
  {
    number: '03',
    title: 'AI Chat Interface',
    category: 'Artificial Intelligence',
    description: 'A futuristic chat interface for interacting with LLMs.',
    image: '/projects/aichat.png',
    color: '#F0FDF4'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <motion.span 
              className="tag"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              My Work
            </motion.span>
            <h2 className="section-title">Crafted with Love.</h2>
          </div>
        </ScrollReveal>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                className="project-card glass glass-hover"
                style={{ background: 'white' }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="project-image-wrapper" style={{ position: 'relative' }}>
                  <motion.img 
                    src={project.image} 
                    alt={project.title} 
                    className="project-image"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div style={{ 
                    position: 'absolute', 
                    top: '1rem', 
                    right: '1rem', 
                    background: 'white', 
                    borderRadius: '50%', 
                    padding: '1rem',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                  }}>
                    <ArrowUpRight size={24} color="var(--accent-primary)" />
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-number">{project.number}</div>
                  <h3 style={{ fontSize: '2.2rem', margin: '1rem 0', fontWeight: '900', letterSpacing: '-0.03em' }}>{project.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>{project.description}</p>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <span className="tag" style={{ margin: 0, padding: '0.4rem 1rem' }}>{project.category}</span>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
