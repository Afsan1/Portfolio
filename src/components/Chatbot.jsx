import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Afsan's AI assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate AI thinking
    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 1000);
  };

  const getBotResponse = (query) => {
    const q = query.toLowerCase();
    if (q.includes('who') || q.includes('afsan')) return "Afsan Ali Siddiqui is a Creative Developer & 3D Enthusiast passionate about building immersive web experiences.";
    if (q.includes('skill') || q.includes('tech')) return "Afsan specializes in React, Three.js, JavaScript, and modern UI/UX design.";
    if (q.includes('project') || q.includes('work')) return "You can see some featured work like the Trigen-AI Platform in the Projects section!";
    if (q.includes('contact') || q.includes('hire')) return "You can reach out to Afsan via the Contact page or email him at afsansid@gmail.com.";
    if (q.includes('color') || q.includes('theme')) return "This website uses a premium Black, Blue, and Orange-Red theme with 3D elements!";
    return "That's interesting! I'm still learning, but you can ask me about Afsan's skills, projects, or how to contact him.";
  };

  return (
    <div style={styles.container}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            style={styles.chatWindow}
            className="glass"
          >
            <div style={styles.header}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bot size={20} color="var(--accent-blue)" />
                <span style={{ fontWeight: '600' }}>Portfolio AI</span>
              </div>
              <X size={20} style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
            </div>

            <div style={styles.messageArea} ref={scrollRef}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  ...styles.message,
                  alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                  background: msg.isBot ? 'rgba(255,255,255,0.05)' : 'var(--gradient-text)',
                  color: msg.isBot ? 'var(--text-primary)' : '#000',
                  borderBottomLeftRadius: msg.isBot ? '4px' : '16px',
                  borderBottomRightRadius: msg.isBot ? '16px' : '4px',
                }}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div style={styles.inputArea}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask something..."
                style={styles.input}
              />
              <button onClick={handleSend} style={styles.sendBtn}>
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        animate={{ 
          boxShadow: ["0 0 0 0px rgba(0, 210, 255, 0.4)", "0 0 0 15px rgba(0, 210, 255, 0)"],
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        style={styles.bubble}
        className="glass"
      >
        {isOpen ? <X color="#000" size={28} /> : <MessageSquare color="#000" size={28} />}
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '1rem'
  },
  bubble: {
    width: '65px',
    height: '65px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    background: 'var(--gradient-text)',
    boxShadow: '0 10px 40px rgba(0, 210, 255, 0.4)',
    border: '2px solid rgba(255,255,255,0.2)',
  },
  chatWindow: {
    width: '350px',
    height: '450px',
    borderRadius: '24px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    marginBottom: '0.5rem'
  },
  header: {
    padding: '1rem 1.5rem',
    background: 'rgba(255,255,255,0.03)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  messageArea: {
    flex: 1,
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    overflowY: 'auto'
  },
  message: {
    padding: '0.8rem 1.2rem',
    borderRadius: '16px',
    maxWidth: '80%',
    fontSize: '0.9rem',
    lineHeight: '1.4'
  },
  inputArea: {
    padding: '1rem',
    display: 'flex',
    gap: '0.5rem',
    background: 'rgba(0,0,0,0.2)'
  },
  input: {
    flex: 1,
    padding: '0.8rem 1rem',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'var(--text-primary)',
    outline: 'none',
    fontSize: '0.9rem'
  },
  sendBtn: {
    padding: '0 1rem',
    borderRadius: '12px',
    background: 'var(--gradient-text)',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
};

export default Chatbot;
