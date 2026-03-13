import { motion } from 'framer-motion'
import { personalInfo } from '../data/constants'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaRocket } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 10,
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '40px 24px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        {/* Copyright */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: 'rgba(196,181,253,0.4)',
          fontSize: '0.85rem',
        }}>
          © 2025 {personalInfo.name}
        </div>

        {/* Made with */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: 'rgba(196,181,253,0.4)',
          fontSize: '0.8rem',
        }}>
          Made with <FaHeart style={{ color: '#ec4899', fontSize: '0.7rem' }} /> and <FaRocket style={{ color: '#6366f1', fontSize: '0.7rem' }} />
        </div>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '10px' }}>
          {[
            { icon: <FaGithub />, href: personalInfo.github },
            { icon: <FaLinkedin />, href: personalInfo.linkedin },
            { icon: <FaEnvelope />, href: `mailto:${personalInfo.email}` },
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#6366f1' }}
              style={{
                color: 'rgba(196,181,253,0.3)',
                fontSize: '1rem',
                transition: 'color 0.3s ease',
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
