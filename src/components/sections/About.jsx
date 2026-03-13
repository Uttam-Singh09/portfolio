import { motion } from 'framer-motion'
import AnimatedSection from '../AnimatedSection'
import { personalInfo, education } from '../../data/constants'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { FaMapMarkerAlt, FaGraduationCap, FaCode, FaProjectDiagram } from 'react-icons/fa'

export default function About() {
  const stats = [
    { label: 'CGPA', value: '7.54', icon: <FaGraduationCap /> },
    { label: 'Projects', value: '3+', icon: <FaProjectDiagram /> },
    { label: 'Skills', value: '15+', icon: <FaCode /> },
  ]

  return (
    <section id="about" className="section-container">
      <AnimatedSection>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Navigating through the cosmos of code
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Bio Card */}
        <AnimatedSection delay={0.1} className="lg:col-span-7">
          <Card className="h-full">
            <CardHeader>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                }}>🧑‍🚀</div>
                <div>
                  <CardTitle>{personalInfo.name}</CardTitle>
                  <p style={{ fontSize: '0.85rem', color: '#a5b4fc', marginTop: '2px' }}>{personalInfo.title}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p style={{ color: 'rgba(196,181,253,0.65)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '20px' }}>
                A passionate Computer Science student at Oriental Institute of Science and Technology, Bhopal.
                I love building full-stack web applications, exploring AI integrations, and solving complex problems.
                My journey through code is like navigating the cosmos — always discovering new frontiers.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Badge variant="default">
                  <FaMapMarkerAlt style={{ marginRight: '6px', fontSize: '0.7rem' }} />
                  {personalInfo.location}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Stats + Education */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Stats */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <Card key={stat.label} className="text-center h-full">
                  <CardContent className="p-5">
                    <div style={{ fontSize: '1.2rem', marginBottom: '8px', color: '#6366f1' }}>
                      {stat.icon}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 200 }}
                      viewport={{ once: true }}
                      style={{
                        fontSize: '1.6rem',
                        fontWeight: 700,
                        fontFamily: "'Space Grotesk', sans-serif",
                        background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div style={{ fontSize: '0.7rem', color: '#c4b5fd', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>

          {/* Quick Education */}
          <AnimatedSection delay={0.3}>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2" style={{ color: '#a5b4fc' }}>
                  <FaGraduationCap /> Quick Background
                </CardTitle>
              </CardHeader>
              <CardContent>
                {education.map((edu, i) => (
                  <div key={i} style={{
                    padding: '12px 0',
                    borderBottom: i < education.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 500, color: '#e4e4ff' }}>{edu.degree}</div>
                        <div style={{ fontSize: '0.78rem', color: 'rgba(196,181,253,0.5)', marginTop: '4px' }}>{edu.institution}</div>
                      </div>
                      <Badge variant="purple">{edu.grade}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
