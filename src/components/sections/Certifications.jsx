import { motion } from 'framer-motion'
import AnimatedSection from '../AnimatedSection'
import { certifications } from '../../data/constants'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../ui/card'
import { Badge } from '../ui/badge'
import { FaExternalLinkAlt } from 'react-icons/fa'

const certBadgeVariant = {
  '#6366f1': 'default',
  '#ec4899': 'pink',
  '#10b981': 'green',
}

export default function Certifications() {
  return (
    <section id="certifications" className="section-container">
      <AnimatedSection>
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">
          Achievements earned across the learning galaxy
        </p>
      </AnimatedSection>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
      }}>
        {certifications.map((cert, i) => (
          <AnimatedSection key={cert.title} delay={i * 0.1}>
            <Card className="relative overflow-hidden h-full">
              {/* Top accent */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '2px',
                background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
              }} />

              <CardHeader>
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: i * 0.5 }}
                  style={{
                    width: '52px', height: '52px', borderRadius: '14px',
                    background: `${cert.color}12`,
                    border: `1px solid ${cert.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', marginBottom: '4px',
                  }}
                >
                  {cert.icon}
                </motion.div>
                <CardTitle>{cert.title}</CardTitle>
                <CardDescription>{cert.issuer}</CardDescription>
              </CardHeader>

              <CardFooter className="flex justify-between items-center">
                <Badge variant={certBadgeVariant[cert.color] || 'default'}>
                  {cert.date}
                </Badge>
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  style={{
                    color: 'rgba(196,181,253,0.4)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  <FaExternalLinkAlt />
                </motion.div>
              </CardFooter>

              {/* Background orb */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.05, 0.1, 0.05],
                }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                style={{
                  position: 'absolute',
                  bottom: '-30px', right: '-30px',
                  width: '100px', height: '100px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${cert.color}15, transparent)`,
                  pointerEvents: 'none',
                }}
              />
            </Card>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
