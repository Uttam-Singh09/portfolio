import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import BigMoon from './BigMoon'
import Earth from './Earth'
import Moon from './Moon'
import Stars from './Stars'
import ShootingStars from './ShootingStars'

function CameraRig() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    // Subtle camera sway
    state.camera.position.x = Math.sin(t * 0.05) * 0.5
    state.camera.position.y = Math.cos(t * 0.03) * 0.3
    state.camera.lookAt(0, 0, -10)

    // Mouse parallax
    const { x, y } = mouse.current
    state.camera.rotation.y = x * 0.02
    state.camera.rotation.x = y * 0.02
  })

  return null
}

export default function SpaceScene() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 500 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.2 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <CameraRig />

          {/* Ambient light */}
          <ambientLight intensity={0.12} />

          {/* Directional light (simulating distant sun light) */}
          <directionalLight
            position={[10, 5, 5]}
            intensity={0.5}
            color="#ffeecc"
          />

          {/* Celestial bodies */}
          <BigMoon />
          <Earth />
          <Moon />

          {/* Star field */}
          <Stars />
          <ShootingStars />

          {/* Nebula/fog */}
          <fog attach="fog" args={['#030014', 60, 150]} />
        </Suspense>
      </Canvas>
    </div>
  )
}
