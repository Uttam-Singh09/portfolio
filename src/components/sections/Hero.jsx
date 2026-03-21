import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { personalInfo } from '../../data/constants'
import { Button } from '../ui/button'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaRocket, FaDownload } from 'react-icons/fa'

const roles = ['CS Engineering Student', 'Problem Solver', 'Tech Enthusiast']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentRole.substring(0, displayText.length - 1)
              : currentRole.substring(0, displayText.length + 1)
          )
        },
        isDeleting ? 50 : 100
      )
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 10,
        padding: '0 24px',
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          textAlign: 'center',
          maxWidth: '800px',
        }}
      >
        {/* Greeting */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            borderRadius: '9999px',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            marginBottom: '24px',
            fontSize: '0.9rem',
            color: '#a5b4fc',
          }}
        >
          <motion.span
            animate={{ rotate: [0, 20, -10, 20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
          >
            👋
          </motion.span>
          Welcome to my portfolio
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            fontWeight: 800,
            fontFamily: "'Space Grotesk', sans-serif",
            lineHeight: 1.1,
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #ffffff 0%, #c4b5fd 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.03em',
          }}
        >
          {personalInfo.name}
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          variants={itemVariants}
          style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            fontWeight: 500,
            height: '2.2em',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <FaRocket style={{ color: '#6366f1' }} />
          <span style={{ color: '#c4b5fd' }}>I'm a </span>
          <span
            style={{
              background: 'linear-gradient(135deg, #6366f1, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 600,
            }}
          >
            {displayText}
          </span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
            style={{
              display: 'inline-block',
              width: '3px',
              height: '1.3em',
              background: 'linear-gradient(180deg, #6366f1, #ec4899)',
              borderRadius: '2px',
            }}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: '1.05rem',
            color: 'rgba(196, 181, 253, 0.65)',
            maxWidth: '550px',
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}
        >
          Passionate about building scalable web applications and exploring the intersection of AI and software engineering.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '48px',
          }}
        >
          <Link to="projects" smooth duration={800}>
            <Button variant="default" size="lg">
              <FaRocket /> View Projects
            </Button>
          </Link>

          <Link to="contact" smooth duration={800}>
            <Button variant="outline" size="lg">
              <FaEnvelope /> Contact Me
            </Button>
          </Link>

          <Button variant="outline" size="lg" style={{ borderColor: '#6366f1', color: '#c4b5fd' }} asChild>
            <a href="/Uttam_Resume.pdf">
              <FaDownload /> Resume
            </a>
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
          }}
        >
          {[
            { icon: <FaGithub />, href: personalInfo.github, label: 'GitHub' },
            { icon: <FaLinkedin />, href: personalInfo.linkedin, label: 'LinkedIn' },
            { icon: <FaEnvelope />, href: `mailto:${personalInfo.email}`, label: 'Email' },
            { icon: <FaPhone />, href: `tel:${personalInfo.phone}`, label: 'Phone' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.15,
                boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
              }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#c4b5fd',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <div
            style={{
              width: '24px',
              height: '40px',
              borderRadius: '12px',
              border: '2px solid rgba(196, 181, 253, 0.25)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '8px',
            }}
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                width: '4px',
                height: '8px',
                borderRadius: '2px',
                background: 'linear-gradient(180deg, #6366f1, transparent)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
