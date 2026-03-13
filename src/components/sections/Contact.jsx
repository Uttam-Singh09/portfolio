import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../AnimatedSection'
import { personalInfo } from '../../data/constants'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactItems = [
    { icon: <FaEnvelope />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: '#6366f1' },
    { icon: <FaPhone />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: '#8b5cf6' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: personalInfo.location, href: '#', color: '#ec4899' },
  ]

  return (
    <section id="contact" className="section-container">
      <AnimatedSection>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Send a signal across the cosmos — let's connect
        </p>
      </AnimatedSection>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px' }}>
        {/* Contact Info */}
        <AnimatedSection delay={0.1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {contactItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ scale: 1.02, x: 5 }}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <Card className="cursor-pointer">
                  <CardContent className="p-5 flex items-center gap-4">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                      style={{
                        width: '44px', height: '44px', borderRadius: '12px',
                        background: `${item.color}15`,
                        border: `1px solid ${item.color}25`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: item.color, fontSize: '1.1rem', flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </motion.div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(196,181,253,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#e4e4ff', fontWeight: 500 }}>
                        {item.value}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}

            {/* Social buttons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
              {[
                { icon: <FaGithub />, href: personalInfo.github, label: 'GitHub' },
                { icon: <FaLinkedin />, href: personalInfo.linkedin, label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ flex: 1, textDecoration: 'none' }}
                >
                  <Button variant="outline" className="w-full gap-2">
                    {social.icon} {social.label}
                  </Button>
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Contact Form */}
        <AnimatedSection delay={0.2}>
          <Card>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'rgba(196,181,253,0.5)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Your Name
                  </label>
                  <Input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'rgba(196,181,253,0.5)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Email Address
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'rgba(196,181,253,0.5)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Message
                  </label>
                  <Textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  variant={submitted ? 'default' : 'glow'}
                  size="lg"
                  className="w-full"
                  style={submitted ? { background: 'linear-gradient(135deg, #10b981, #059669)' } : {}}
                >
                  {submitted ? (
                    <>✓ Message Sent!</>
                  ) : (
                    <><FaPaperPlane /> Send Message</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  )
}
