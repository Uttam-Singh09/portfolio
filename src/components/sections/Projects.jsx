import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../AnimatedSection'
import { projects } from '../../data/constants'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { FaChevronDown, FaChevronUp, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

const projectBadgeVariant = {
  '#6366f1': 'default',
  '#ec4899': 'pink',
  '#f59e0b': 'amber',
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <AnimatedSection delay={index * 0.15} className="h-full">
      <Card className="relative overflow-hidden h-full flex flex-col">
        {/* Color accent */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '3px',
          background: `linear-gradient(90deg, ${project.color}, ${project.color}88, transparent)`,
          zIndex: 20
        }} />

        {/* Project Image */}
        {project.image && (
          <div className="w-full relative overflow-hidden group/image" style={{ aspectRatio: '16/9', backgroundColor: `${project.color}15` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.95)] to-transparent z-10" />
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
              onError={(e) => {
                e.currentTarget.style.opacity = 0;
              }}
            />
          </div>
        )}

        <CardHeader className="relative z-20">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: `${project.color}12`,
                  border: `1px solid ${project.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                {project.icon}
              </motion.div>
              <div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription style={{ color: project.color, fontWeight: 500, marginTop: '4px' }}>
                  {project.subtitle}
                </CardDescription>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '4px' }}>
              {project.github && (
                <Button variant="ghost" size="icon" className="shrink-0 hover:bg-slate-800" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" title="View GitHub Repo">
                    <FaGithub style={{ fontSize: '1.2rem', color: '#c4b5fd' }} />
                  </a>
                </Button>
              )}
              {project.live && (
                <Button variant="ghost" size="icon" className="shrink-0 hover:bg-slate-800" asChild>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" title="View Live Site">
                    <FaExternalLinkAlt style={{ fontSize: '0.9rem', color: '#c4b5fd' }} />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-grow relative z-20">
          {/* Tech Stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
            {project.techStack.map((tech) => (
              <Badge key={tech} variant={projectBadgeVariant[project.color] || 'default'}>
                {tech}
              </Badge>
            ))}
          </div>

          {/* Description */}
          <p style={{
            color: 'rgba(196,181,253,0.65)',
            fontSize: '0.88rem',
            lineHeight: 1.7,
          }}>
            {project.description[0]}
          </p>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  marginTop: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}>
                  {project.description.slice(1).map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      style={{
                        color: 'rgba(196,181,253,0.55)',
                        fontSize: '0.83rem',
                        lineHeight: 1.6,
                        paddingLeft: '16px',
                        position: 'relative',
                      }}
                    >
                      <span style={{
                        position: 'absolute',
                        left: 0, top: '7px',
                        width: '5px', height: '5px',
                        borderRadius: '50%',
                        background: project.color,
                        opacity: 0.6,
                      }} />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter className="relative z-20">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>Show Less <FaChevronUp style={{ fontSize: '0.7rem' }} /></>
            ) : (
              <>Show Details <FaChevronDown style={{ fontSize: '0.7rem' }} /></>
            )}
          </Button>
        </CardFooter>

        {/* Background glow */}
        <div style={{
          position: 'absolute',
          bottom: '-40px', right: '-40px',
          width: '120px', height: '120px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${project.color}10, transparent)`,
          pointerEvents: 'none',
        }} />
      </Card>
    </AnimatedSection>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <AnimatedSection>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Stellar creations from across the development galaxy
        </p>
      </AnimatedSection>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '48px',
      }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
