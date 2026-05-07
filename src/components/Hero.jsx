import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

const Hero = () => {
  const title = "Hi, I'm Afsan Ali Siddiqui";
  const words = title.split(" ");

  const containerVars = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const wordVars = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section style={styles.section} className="container hero-section">
      <motion.div 
        variants={containerVars}
        initial="initial"
        animate="animate"
        style={styles.content}
        className="hero-content"
      >

        
        <h1 style={styles.title}>
          {words.map((word, i) => (
            <motion.span 
              key={i} 
              variants={wordVars} 
              style={{ display: 'inline-block', marginRight: '0.4em' }}
              className={word === 'Afsan' || word === 'Ali' || word === 'Siddiqui' ? 'text-gradient' : ''}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        
        <motion.p 
          variants={wordVars}
          style={styles.subtitle}
          className="hero-subtitle"
        >
          Creative Developer & 3D Enthusiast. Building immersive web experiences that wow.
        </motion.p>
        
        <motion.div 
          variants={wordVars}
          style={styles.buttonGroup}
          className="hero-buttons"
        >
          <MotionLink 
            to="/projects" 
            style={styles.primaryButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </MotionLink>
          <MotionLink 
            to="/contact" 
            style={styles.secondaryButton}
            whileHover={{ scale: 1.05, backgroundColor: 'var(--glass-bg)' }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </MotionLink>
        </motion.div>
      </motion.div>
    </section>
  );
};

const styles = {
  section: {
    minHeight: 'calc(100vh - 100px)',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    textAlign: 'left',
    padding: '2rem 0',
  },
  content: {
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1.5rem',
  },
  title: {
    fontSize: 'clamp(3rem, 8vw, 5rem)',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    lineHeight: '1.6',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem',
    flexWrap: 'wrap',
    justifyContent: 'flex-start'
  },
  primaryButton: {
    padding: '1rem 2rem',
    borderRadius: '30px',
    background: 'var(--gradient-text)',
    color: '#000',
    fontWeight: '600',
    fontSize: '1.1rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  secondaryButton: {
    padding: '1rem 2rem',
    borderRadius: '30px',
    background: 'transparent',
    color: 'var(--text-primary)',
    fontWeight: '600',
    fontSize: '1.1rem',
    border: '2px solid var(--accent-blue)',
    cursor: 'pointer',
    transition: 'all 0.2s',
  }
};

export default Hero;
