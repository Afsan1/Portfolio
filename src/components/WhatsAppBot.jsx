import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppBot = () => {
  const phoneNumber = "918623896086"; // User's phone number
  const message = "Hi Afsan, I'd like to connect with you regarding your portfolio!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={styles.floatingButton}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div style={styles.iconContainer}>
        <MessageCircle size={28} color="#fff" />
        <span style={styles.tooltip}>Chat on WhatsApp</span>
      </div>
      <div style={styles.pulse}></div>
    </motion.a>
  );
};

const styles = {
  floatingButton: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '60px',
    height: '60px',
    backgroundColor: '#25D366',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
    zIndex: 1000,
    textDecoration: 'none',
    cursor: 'pointer',
  },
  iconContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tooltip: {
    position: 'absolute',
    right: '70px',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: '#fff',
    padding: '8px 12px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    whiteSpace: 'nowrap',
    opacity: 0,
    transition: 'opacity 0.3s',
    pointerEvents: 'none',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(5px)',
  },
  pulse: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    border: '2px solid #25D366',
    animation: 'pulse-animation 2s infinite',
    pointerEvents: 'none',
  }
};

// Add keyframes via a style tag if needed, but for now, simple pulse is fine.
// We'll add the keyframes to index.css if necessary.

export default WhatsAppBot;
