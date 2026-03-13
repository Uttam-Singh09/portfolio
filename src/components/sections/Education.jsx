import { motion } from 'framer-motion'
import AnimatedSection from '../AnimatedSection'
import { education } from '../../data/constants'
import { Card, CardContent } from '../ui/card'
import { Badge } from '../ui/badge'

export default function Education() {
  return (
    <section id="education" className="section-container">
      <AnimatedSection>
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">
          Star systems where my knowledge was forged
        </p>
      </AnimatedSection>

      <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute',
          left: '24px', top: '0', bottom: '0',
          width: '2px',
          background: 'linear-gradient(180deg, #6366f1, #8b5cf6, #ec4899, transparent)',
        }} />

        {education.map((edu, i) => (
          <AnimatedSection key={i} delay={i * 0.2} direction="left">
            <div style={{
              display: 'flex', gap: '24px',
              marginBottom: '40px', position: 'relative',
            }}>
              {/* Timeline node */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3 + i * 0.2, type: 'spring', stiffness: 200 }}
                viewport={{ once: true }}
                style={{
                  width: '50px', height: '50px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.3rem', flexShrink: 0, zIndex: 2,
                  boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
                }}
              >
                {edu.icon}
              </motion.div>

              {/* Content */}
              <Card className="flex-1 relative overflow-hidden">
                {/* Left accent */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, bottom: 0,
                  width: '3px',
                  background: 'linear-gradient(180deg, #6366f1, #8b5cf6)',
                  borderRadius: '0 2px 2px 0',
                }} />

                <CardContent className="p-6">
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'start', flexWrap: 'wrap', gap: '8px',
                    marginBottom: '12px',
                  }}>
                    <h3 style={{
                      fontSize: '1.05rem',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 600, color: '#ffffff',
                    }}>
                      {edu.institution}
                    </h3>
                    <Badge variant="default">{edu.period}</Badge>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: '#c4b5fd', marginBottom: '12px' }}>
                    {edu.degree}
                  </p>

                  <Badge variant="purple" className="font-semibold">
                    {edu.grade}
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
