import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Server, Database, Globe, Zap } from 'lucide-react';

const skills = [
  { name: 'Front-end Development', icon: <Layout />, color: '#3B82F6' },
  { name: 'Back-end Systems', icon: <Server />, color: '#10B981' },
  { name: 'Database Management', icon: <Database />, color: '#F59E0B' },
  { name: 'Cloud & DevOps', icon: <Globe />, color: '#8B5CF6' },
  { name: 'Performance Opt.', icon: <Zap />, color: '#EF4444' },
  { name: 'Code Architecture', icon: <Code />, color: '#6366F1' },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span 
            className="tag"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            My Stack
          </motion.span>
          <h2 className="section-title">High-Performance Tools.</h2>
        </div>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card glass"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                type: 'spring', 
                stiffness: 100, 
                damping: 10,
                delay: index * 0.1 
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10, 
                backgroundColor: 'rgba(59, 130, 246, 0.02)',
                borderColor: skill.color 
              }}
            >
              <motion.div 
                style={{ 
                  width: '70px', 
                  height: '70px', 
                  borderRadius: '20px', 
                  backgroundColor: `${skill.color}10`, 
                  color: skill.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '2rem'
                }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.8 }}
              >
                {React.cloneElement(skill.icon, { size: 32 })}
              </motion.div>
              <h3 style={{ marginBottom: '1rem', fontWeight: '800', fontSize: '1.2rem' }}>{skill.name}</h3>
              <div style={{ 
                width: '100%', 
                height: '4px', 
                background: '#F1F5F9', 
                borderRadius: '2px', 
                overflow: 'hidden' 
              }}>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  style={{ height: '100%', background: skill.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
