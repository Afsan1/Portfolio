import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';

const GithubIcon = ({ size = 20, color = "currentColor" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const projects = [
  {
    title: 'Trigen-AI Platform',
    description: 'TriGen is an AI-powered multimedia generation platform that enables users to create images, videos, and speech from simple text prompts. Built using React for a dynamic frontend, it integrates advanced AI APIs to deliver real-time content generation. The platform uses Supabase (PostgreSQL and Storage) for efficient data management and Clerk for secure authentication, ensuring a seamless and personalized user experience. Designed with a modern UI and scalable architecture, TriGen simplifies creative workflows by combining multiple AI capabilities into a single, user-friendly application.',
    tags: ['React', 'Supabase', 'Clerk', 'AI APIs'],
    link: 'https://trigen-ai.vercel.app/',
    github: '#'
  },
  {
    title: 'Free Play – Movie & Series Streaming Platform',
    description: 'Developed a modern web application that allows users to discover and stream movies and TV series for free. Built using Next.js for fast, server-side rendering and seamless performance, integrated with TMDB APIs to fetch real-time movie data, and implemented secure user authentication using Clerk. Designed an intuitive and visually appealing UI to enhance user experience, with responsive layouts and smooth navigation across devices. Focused on performance optimization, clean architecture, and scalable frontend design.',
    tags: ['Next.js', 'TMDB API', 'Clerk', 'React'],
    link: 'https://play-free-five.vercel.app/',
    github: '#'
  }
];

const Projects = () => {
  return (
    <div style={styles.page} className="projects-page">
      <motion.div 
        style={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 style={styles.title}>Featured Projects</h1>
        <p style={styles.subtitle}>A collection of my recent work in AI and Web Development</p>
      </motion.div>

      <div style={styles.grid} className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            style={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              y: -10,
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderColor: 'rgba(255, 81, 47, 0.3)'
            }}
            onClick={() => window.open(project.link, '_blank')}
            className="project-card"
          >
            <h3 style={styles.cardTitle}>{project.title}</h3>
            <p style={styles.cardDesc}>{project.description}</p>
            <div style={styles.tags}>
              {project.tags.map(tag => (
                <span key={tag} style={styles.tag}>{tag}</span>
              ))}
            </div>
            <div style={styles.links}>
              <motion.a 
                href={project.github} 
                target="_blank"
                rel="noopener noreferrer"
                style={styles.iconLink}
                whileHover={{ opacity: 1, scale: 1.1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <GithubIcon size={20} />
              </motion.a>
              <motion.a 
                href={project.link} 
                target="_blank"
                rel="noopener noreferrer"
                style={styles.iconLink}
                whileHover={{ opacity: 1, scale: 1.1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={20} />
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: '120px 2rem 4rem',
    minHeight: '100vh',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem'
  },
  title: {
    fontSize: '3.5rem',
    marginBottom: '1rem',
    fontWeight: '700',
    background: 'linear-gradient(to right, #ff512f, #dd2476)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  subtitle: {
    color: '#888',
    fontSize: '1.2rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2.5rem',
  },
  card: {
    background: 'var(--glass-bg)',
    padding: '2.5rem',
    borderRadius: '24px',
    border: '1px solid var(--glass-border)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  cardTitle: {
    fontSize: '1.8rem',
    marginBottom: '1.2rem',
    color: 'var(--text-primary)'
  },
  cardDesc: {
    color: 'var(--text-secondary)',
    marginBottom: '2rem',
    flexGrow: 1,
    lineHeight: '1.7',
    fontSize: '1rem'
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.8rem',
    marginBottom: '2rem'
  },
  tag: {
    fontSize: '0.8rem',
    padding: '0.4rem 1rem',
    background: 'rgba(255, 81, 47, 0.1)',
    border: '1px solid rgba(255, 81, 47, 0.2)',
    borderRadius: '12px',
    color: '#ff512f',
    fontWeight: '500'
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
  },
  iconLink: {
    color: 'var(--text-primary)',
    opacity: 0.6,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center'
  }
};

export default Projects;

