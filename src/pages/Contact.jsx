import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus({ loading: true, success: false, error: null });

    try {
      const { error } = await supabase
        .from('messages')
        .insert([
          { 
            name: formData.name, 
            email: formData.email, 
            message: formData.message 
          }
        ]);

      if (error) throw error;

      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ loading: false, success: false, error: 'Failed to send message. Please check your configuration.' });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={styles.page}
      className="container"
    >
      <div style={styles.content} className="contact-content">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={styles.info}
        >
          <h2 style={styles.title} className="text-gradient contact-title">Get In Touch</h2>
          <p style={styles.subtitle}>
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
          
          <div style={styles.contactItems}>
            <motion.div 
              whileHover={{ x: 10 }}
              style={styles.item}
            >
              <Mail color="var(--accent-blue)" />
              <span>afsansid@gmail.com</span>
            </motion.div>
            <motion.div 
              whileHover={{ x: 10 }}
              style={styles.item}
            >
              <Phone color="var(--accent-blue)" />
              <span>+91 8623896086</span>
            </motion.div>
            <motion.div 
              whileHover={{ x: 10 }}
              style={styles.item}
            >
              <MapPin color="var(--accent-orange-red)" />
              <span>Available for remote work worldwide</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={styles.form} 
          className="glass contact-form" 
          onSubmit={handleSubmit}
        >
          <div style={styles.inputGroup}>
            <label style={styles.label}>Name</label>
            <motion.input 
              whileFocus={{ scale: 1.02, borderColor: 'var(--accent-blue)' }}
              name="name"
              type="text" 
              style={styles.input} 
              placeholder="John Doe" 
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <motion.input 
              whileFocus={{ scale: 1.02, borderColor: 'var(--accent-blue)' }}
              name="email"
              type="email" 
              style={styles.input} 
              placeholder="john@example.com" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Message</label>
            <motion.textarea 
              whileFocus={{ scale: 1.02, borderColor: 'var(--accent-blue)' }}
              name="message"
              style={{...styles.input, minHeight: '150px', resize: 'vertical'}} 
              placeholder="Your message..."
              value={formData.message}
              onChange={handleChange}
              required
            ></motion.textarea>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            style={styles.button} 
            disabled={status.loading}
          >
            {status.loading ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Send Message</span>
                <Send size={18} />
              </>
            )}
          </motion.button>

          {status.success && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              style={styles.successMsg}
            >
              <CheckCircle size={18} />
              <span>Message sent successfully!</span>
            </motion.div>
          )}

          {status.error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              style={styles.errorMsg}
            >
              <AlertCircle size={18} />
              <span>{status.error}</span>
            </motion.div>
          )}
        </motion.form>
      </div>
    </motion.div>
  );
};

const styles = {
  page: {
    padding: '4rem 2rem',
    minHeight: 'calc(100vh - 100px)',
    display: 'flex',
    alignItems: 'center'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '4rem',
    maxWidth: '1000px',
    margin: '0 auto',
    width: '100%'
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  title: {
    fontSize: '3rem',
    marginBottom: '1rem'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    marginBottom: '2rem',
    lineHeight: '1.6'
  },
  contactItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    fontSize: '1.1rem',
    color: 'var(--text-primary)'
  },
  form: {
    padding: '2.5rem',
    borderRadius: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    position: 'relative'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  label: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)'
  },
  input: {
    padding: '1rem',
    borderRadius: '12px',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s ease'
  },
  button: {
    padding: '1rem 2rem',
    borderRadius: '30px',
    background: 'var(--gradient-text)',
    color: '#000',
    fontWeight: '600',
    fontSize: '1.1rem',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '1rem',
    transition: 'transform 0.2s',
    opacity: 1
  },
  successMsg: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#4ade80',
    fontSize: '0.9rem',
    marginTop: '1rem'
  },
  errorMsg: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#f87171',
    fontSize: '0.9rem',
    marginTop: '1rem'
  }
};

export default Contact;
