import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="tag">Contact</span>
            <h2 className="section-title">Let's build something <br /> amazing together.</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
              Have a project in mind? Reach out and let's talk.
            </p>
          </div>
          
          <motion.form 
            className="contact-form glass"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="form-grid">
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600' }}>Full Name</label>
                <input type="text" className="form-input" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600' }}>Email Address</label>
                <input type="email" className="form-input" placeholder="john@example.com" />
              </div>
            </div>
            <div className="form-group" style={{ marginTop: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600' }}>Subject</label>
              <input type="text" className="form-input" placeholder="Project Inquiry" />
            </div>
            <div className="form-group" style={{ marginTop: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600' }}>Message</label>
              <textarea className="form-input" placeholder="Tell me about your project..." style={{ minHeight: '150px' }}></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem', justifyContent: 'center' }}>
              Send Message <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
