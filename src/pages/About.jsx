import React from 'react';
import { motion } from 'framer-motion';
import { Mail, GraduationCap, Phone, Briefcase, Award, Globe, Link, ExternalLink } from 'lucide-react';

const LinkedInIcon = ({ size = 20, color = "currentColor" }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const About = () => {
  const professionalInfo = [
    { label: 'Email', value: 'afsansid@gmail.com', icon: <Mail size={18} />, type: 'email' },
    { label: 'LinkedIn', value: 'afsan-ali-siddiqui', icon: <LinkedInIcon size={18} />, type: 'link', url: 'http://linkedin.com/in/afsan-ali-siddiqui-3b3a2122a' },
    { label: 'Degree', value: 'M.Sc. Information Technology', icon: <GraduationCap size={18} /> },
    { label: 'CGPA', value: '8.20', icon: <Award size={18} /> },
    { label: 'Phone', value: '+91 8623896086', icon: <Phone size={18} /> },
    { label: 'Status', value: 'Open to Roles', icon: <Briefcase size={18} /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div style={styles.page}>
      <motion.div 
        style={styles.card}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="about-card"
      >
        <motion.h1 style={styles.title} variants={itemVariants} className="about-title">
          About Me
        </motion.h1>

        <motion.div style={styles.textContainer} variants={itemVariants}>
          <p style={styles.description}>
            I'm a <strong>Frontend Developer & Web Developer</strong> based in mumbai, currently pursuing M.Sc in Information Technology at Somaiya Vidyavihar University.
          </p>
          <p style={styles.text}>
            I'm a passionate developer focused on creating immersive and interactive web experiences. With a strong foundation in modern frontend technologies, I strive to blend creativity with technical excellence.
          </p>
        </motion.div>

        <motion.div style={styles.infoGrid} variants={itemVariants} className="info-grid">
          {professionalInfo.map((info, index) => (
            <div key={index} style={styles.infoItem}>
              <div style={styles.infoIcon}>{info.icon}</div>
              <div style={styles.infoContent}>
                <span style={styles.infoLabel}>{info.label}</span>
                {info.type === 'link' ? (
                  <a href={info.url} target="_blank" rel="noopener noreferrer" style={styles.infoValueLink}>
                    {info.value}
                  </a>
                ) : info.type === 'email' ? (
                  <a href={`mailto:${info.value}`} style={styles.infoValueLink}>
                    {info.value}
                  </a>
                ) : (
                  <span style={styles.infoValue}>{info.value}</span>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div style={styles.educationContainer} variants={itemVariants}>
          <h2 style={styles.skillsTitle}>Education</h2>
          <div style={styles.educationGrid}>
            <div style={styles.educationCard} className="education-card">
              <div style={styles.educationIcon}><GraduationCap size={24} /></div>
              <div style={styles.educationDetails}>
                <div style={styles.educationHeader} className="education-header">
                  <h3 style={styles.degreeTitle} className="degree-title">M.Sc. Information Technology</h3>
                  <span style={styles.educationYear}>2026</span>
                </div>
                <p style={styles.educationLevel}>Post Graduate</p>
                <p style={styles.universityName}>Somaiya Vidyavihar University, Mumbai</p>
                <div style={styles.cgpaBadge}>CGPA: 8.20</div>
              </div>
            </div>

            <div style={styles.educationCard} className="education-card">
              <div style={styles.educationIcon}><GraduationCap size={24} /></div>
              <div style={styles.educationDetails}>
                <div style={styles.educationHeader} className="education-header">
                  <h3 style={styles.degreeTitle} className="degree-title">B.Sc. Information Technology</h3>
                  <span style={styles.educationYear}>2024</span>
                </div>
                <p style={styles.educationLevel}>Under Graduate</p>
                <p style={styles.universityName}>MGM University, Aurangabad</p>
                <div style={styles.cgpaBadge}>CGPA: 8.13</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div style={styles.skillsContainer} variants={itemVariants}>
          <h2 style={styles.skillsTitle}>Technical Expertise</h2>
          <div style={styles.skillsGrid} className="skills-grid">
            {[
              { category: 'Frontend', skills: ['React.js', 'Next.js', 'Three.js', 'Javascript', 'HTML5', 'CSS3'] },
              { category: 'Backend', skills: ['Node.js', 'Express.js', 'APIs'] },
              { category: 'Data Storage', skills: ['MongoDB', 'PostgreSQL'] },
              { category: 'AI & ML', skills: ['LLM APIs', 'Generative AI', 'Prompt Eng.'] },
              { category: 'Deployment', skills: ['Vercel', 'Netlify'] }
            ].map((group, i) => (
              <div key={i} style={styles.skillGroup}>
                <h3 style={styles.skillCategory}>{group.category}</h3>
                <div style={styles.skillList}>
                  {group.skills.map(skill => (
                    <span key={skill} style={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div style={styles.certificateContainer} variants={itemVariants}>
          <h2 style={styles.skillsTitle}>Certifications</h2>
          <div style={styles.certificateGrid}>
            <div style={styles.certificateCard}>
              <div style={styles.certificateIcon}><Award size={24} /></div>
              <div style={styles.certificateDetails}>
                <h3 style={styles.certificateTitle}>AWS Cloud Practitioner Exam Prep</h3>
                <a 
                  href="https://coursera.org/share/01337ab05b2fa5a01666b521345fc980" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={styles.certificateLink}
                >
                  View Certificate <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <div style={styles.certificateCard}>
              <div style={styles.certificateIcon}><Award size={24} /></div>
              <div style={styles.certificateDetails}>
                <h3 style={styles.certificateTitle}>Introduction to Front-End Development</h3>
                <a 
                  href="https://coursera.org/share/409738e2bbe7a5b2dbfb6778e7baebe9" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={styles.certificateLink}
                >
                  View Certificate <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

const styles = {
  page: {
    padding: '100px 2rem 4rem',
    display: 'flex',
    justifyContent: 'center',
    minHeight: '100vh',
  },
  card: {
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(10px)',
    padding: '3.5rem',
    borderRadius: '32px',
    maxWidth: '1000px',
    width: '100%',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--card-shadow)'
  },
  title: {
    fontSize: '3.5rem',
    marginBottom: '2.5rem',
    background: 'linear-gradient(to right, var(--text-primary), #888)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700'
  },
  textContainer: {
    marginBottom: '3rem'
  },
  description: {
    fontSize: '1.4rem',
    color: 'var(--text-primary)',
    lineHeight: '1.6',
    marginBottom: '1.5rem'
  },
  text: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.8'
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '4rem',
    padding: '2rem',
    background: 'var(--glass-bg)',
    borderRadius: '24px',
    border: '1px solid var(--glass-border)'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.2rem'
  },
  infoIcon: {
    color: '#00d2ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: 'rgba(0, 210, 255, 0.1)',
    border: '1px solid rgba(0, 210, 255, 0.2)'
  },
  infoContent: {
    display: 'flex',
    flexDirection: 'column'
  },
  infoLabel: {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#666',
    marginBottom: '4px'
  },
  infoValue: {
    fontSize: '1rem',
    fontWeight: '500',
    color: 'var(--text-primary)'
  },
  infoValueLink: {
    fontSize: '1rem',
    fontWeight: '500',
    color: '#00d2ff',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  skillsContainer: {
    marginTop: '2rem'
  },
  skillsTitle: {
    fontSize: '2rem',
    color: 'var(--text-primary)',
    marginBottom: '2rem',
    fontWeight: '600'
  },
  educationContainer: {
    marginBottom: '4rem'
  },
  educationGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  educationCard: {
    background: 'var(--glass-bg)',
    borderRadius: '24px',
    padding: '2rem',
    border: '1px solid var(--glass-border)',
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'flex-start'
  },
  educationIcon: {
    color: '#00d2ff',
    padding: '1rem',
    background: 'rgba(0, 210, 255, 0.1)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  educationDetails: {
    flex: 1
  },
  educationHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
    flexWrap: 'wrap',
    gap: '0.5rem'
  },
  degreeTitle: {
    fontSize: '1.4rem',
    color: 'var(--text-primary)',
    fontWeight: '600',
    margin: 0
  },
  educationYear: {
    color: '#00d2ff',
    fontWeight: '600',
    fontSize: '1rem'
  },
  educationLevel: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    marginBottom: '0.25rem'
  },
  universityName: {
    color: 'var(--text-primary)',
    fontSize: '1.1rem',
    marginBottom: '1rem'
  },
  cgpaBadge: {
    display: 'inline-block',
    padding: '0.4rem 1rem',
    background: 'rgba(0, 210, 255, 0.1)',
    border: '1px solid rgba(0, 210, 255, 0.2)',
    borderRadius: '8px',
    color: '#00d2ff',
    fontWeight: '600',
    fontSize: '0.9rem'
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '2.5rem'
  },
  skillGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem'
  },
  skillCategory: {
    fontSize: '1.1rem',
    color: '#00d2ff',
    fontWeight: '600',
    letterSpacing: '0.05em'
  },
  skillList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.8rem'
  },
  skillTag: {
    padding: '0.5rem 1rem',
    borderRadius: '12px',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
    fontWeight: '500',
    transition: 'all 0.3s ease'
  },
  certificateContainer: {
    marginTop: '4rem'
  },
  certificateGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  certificateCard: {
    background: 'var(--glass-bg)',
    borderRadius: '24px',
    padding: '2rem',
    border: '1px solid var(--glass-border)',
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
  },
  certificateIcon: {
    color: '#00d2ff',
    padding: '1rem',
    background: 'rgba(0, 210, 255, 0.1)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  certificateDetails: {
    flex: 1
  },
  certificateTitle: {
    fontSize: '1.2rem',
    color: 'var(--text-primary)',
    fontWeight: '600',
    marginBottom: '0.5rem'
  },
  certificateLink: {
    color: '#00d2ff',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'opacity 0.2s'
  }
};


export default About;

