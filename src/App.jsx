import SpaceScene from './components/three/SpaceScene'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Certifications from './components/sections/Certifications'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', cursor: 'none' }}>
      <CustomCursor />
      {/* 3D Background */}
      <SpaceScene />

      {/* Nebula overlay */}
      <div className="nebula-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
