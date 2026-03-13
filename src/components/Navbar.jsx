import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { navLinks } from '../data/constants'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY > 60) {
        setScrolled(true)
        if (currentScrollY > lastScrollY.current && !mobileOpen) {
          setHidden(true)
        } else {
          setHidden(false)
        }
      } else {
        setScrolled(false)
        setHidden(false)
      }
      lastScrollY.current = currentScrollY
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-2rem)] md:w-auto flex items-center justify-center"
        style={{
          padding: scrolled ? '6px 12px' : '10px 16px',
          background: scrolled
            ? 'rgba(3, 0, 20, 0.92)'
            : 'rgba(3, 0, 20, 0.6)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '16px',
          border: `1px solid ${scrolled ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.06)'}`,
          transition: 'all 0.3s ease',
          boxShadow: scrolled
            ? '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.03)'
            : '0 4px 20px rgba(0,0,0,0.15)',
        }}
      >
        {/* Desktop Nav Links */}
        <div
          style={{
            display: 'flex',
            gap: '1px',
            alignItems: 'center',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={800}
              spy
              offset={-80}
              onSetActive={() => setActiveSection(link.to)}
              style={{ cursor: 'pointer' }}
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  position: 'relative',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontWeight: activeSection === link.to ? 600 : 500,
                  color:
                    activeSection === link.to
                      ? '#ffffff'
                      : 'rgba(196, 181, 253, 0.55)',
                  background:
                    activeSection === link.to
                      ? 'rgba(99, 102, 241, 0.2)'
                      : 'transparent',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  display: 'inline-block',
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.name}
              </motion.span>
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <motion.button
          className="mobile-toggle"
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#c4b5fd',
            fontSize: '1.5rem',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
        </motion.button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: '70px',
              left: '16px',
              right: '16px',
              zIndex: 999,
              background: 'rgba(3, 0, 20, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '14px',
              border: '1px solid rgba(99, 102, 241, 0.15)',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                smooth
                duration={800}
                spy
                offset={-80}
                onClick={() => setMobileOpen(false)}
                style={{ cursor: 'pointer' }}
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    color: '#c4b5fd',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    transition: 'background 0.3s ease',
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.background = 'rgba(99,102,241,0.15)')
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.background = 'transparent')
                  }
                >
                  {link.name}
                </motion.div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  )
}
