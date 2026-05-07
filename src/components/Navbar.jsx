import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'About', path: '/about' },
    { title: 'Projects', path: '/projects' },
    { title: 'Contact', path: '/contact' }
  ];

  return (
    <nav style={styles.nav} className="glass container">
      <motion.div 
        whileHover={{ scale: 1.1, rotate: [-1, 1, -1, 0] }}
        whileTap={{ scale: 0.95 }}
        style={styles.logo}
      >
        <Link to="/">Afsan Ali Siddiqui</Link>
      </motion.div>
      
      <div style={styles.desktopMenu} className="desktop-menu">
        {navLinks.map((link) => (
          <motion.div
            key={link.title}
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
          >
            <Link
              to={link.path}
              style={{
                ...styles.link,
                color: location.pathname === link.path ? 'var(--accent-blue)' : 'var(--text-primary)'
              }}
            >
              {link.title}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="underline"
                  style={{
                    height: '2px',
                    background: 'var(--accent-blue)',
                    marginTop: '2px'
                  }}
                />
              )}
            </Link>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={styles.themeToggle}
        >
          {theme === 'dark' ? <Sun size={20} color="var(--text-primary)" /> : <Moon size={20} color="var(--text-primary)" />}
        </motion.button>

        <div style={styles.mobileToggle} className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X color="var(--text-primary)" /> : <Menu color="var(--text-primary)" />}
        </div>
      </div>

      {isOpen && (
        <div style={styles.mobileMenu} className="glass">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                ...styles.mobileLink,
                color: location.pathname === link.path ? 'var(--accent-blue)' : 'var(--text-primary)'
              }}
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    margin: '20px auto',
    borderRadius: '16px',
    maxWidth: '1200px'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    background: 'var(--gradient-text)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  desktopMenu: {
    display: 'flex',
    gap: '2rem'
  },
  link: {
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'color 0.3s ease'
  },
  mobileToggle: {
    cursor: 'pointer'
  },
  themeToggle: {
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    borderRadius: '12px',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0
  },
  mobileMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
    borderRadius: '16px',
    marginTop: '10px'
  },
  mobileLink: {
    padding: '1rem',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    textAlign: 'center'
  }
};

// Add media queries via injected style for simplicity or handle with standard CSS classes
export default Navbar;
