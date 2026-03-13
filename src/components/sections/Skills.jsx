import { motion } from 'framer-motion'
import AnimatedSection from '../AnimatedSection'
import { skills } from '../../data/constants'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'

const colorVariantMap = {
  '#6366f1': 'default',
  '#8b5cf6': 'purple',
  '#ec4899': 'pink',
  '#f59e0b': 'amber',
  '#10b981': 'green',
  '#06b6d4': 'teal',
}

export default function Skills() {
  const categories = Object.entries(skills)

  return (
    <section id="skills" className="section-container">
      <AnimatedSection>
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">
          Tools and technologies I orbit around daily
        </p>
      </AnimatedSection>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '32px',
      }}>
        {categories.map(([category, data], i) => (
          <AnimatedSection key={category} delay={i * 0.1}>
            <Card className="relative overflow-hidden h-full">
              {/* Accent top border */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '2px',
                background: `linear-gradient(90deg, transparent, ${data.color}, transparent)`,
              }} />

              <CardHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                    style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: `${data.color}12`,
                      border: `1px solid ${data.color}25`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.3rem',
                    }}
                  >
                    {data.icon}
                  </motion.div>
                  <CardTitle className="text-sm">{category}</CardTitle>
                </div>
              </CardHeader>

              <CardContent>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {data.items.map((skill, j) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + j * 0.05, type: 'spring', stiffness: 200 }}
                      viewport={{ once: true }}
                    >
                      <Badge variant={colorVariantMap[data.color] || 'default'}>
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>

              {/* Background orb */}
              <motion.div
                animate={{
                  x: [0, 10, -5, 0],
                  y: [0, -8, 5, 0],
                  opacity: [0.08, 0.15, 0.08],
                }}
                transition={{ duration: 6, repeat: Infinity, delay: i * 0.8 }}
                style={{
                  position: 'absolute',
                  bottom: '-20px', right: '-20px',
                  width: '80px', height: '80px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${data.color}18, transparent)`,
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
