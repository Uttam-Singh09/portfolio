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

      {/* Top Row: Photo + Bio Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
        {/* Photo Card */}
        <AnimatedSection delay={0.1} className="lg:col-span-4 mb-8 lg:mb-0">
          <Card className="overflow-hidden relative group border-2 border-indigo-500/20 w-full h-full" style={{ minHeight: '350px' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            <img
              src="/profile.jpg"
              alt="Profile"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              className="scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </Card>

        </AnimatedSection>

        {/* Bio Card */}
        <AnimatedSection delay={0.2} className="lg:col-span-8">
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
                I enjoy building full-stack web applications that are not just functional but also user-friendly.
                Over time, I’ve developed strong skills in HTML, CSS, JavaScript, and React, and I’m always trying to improve.
                I’m particularly interested in integrating AI into real-world projects to make smarter and more efficient systems.
                Problem-solving excites me, especially when it involves data structures and logical thinking.
                I like exploring new technologies and understanding how things work behind the scenes.
                Working on projects helps me learn faster and apply concepts in a practical way.
                I believe consistency and curiosity are the key to growing in tech.
                My journey through code feels like exploring something vast, where there’s always something new to learn.
                I’m aiming to become a skilled developer who can build impactful and scalable solutions.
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
      </div>

      {/* Stats Full Width Row */}
      <AnimatedSection delay={0.3} className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {/* Quick Education Full Width Card */}
      <AnimatedSection delay={0.4}>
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
    </section>
  )
}
