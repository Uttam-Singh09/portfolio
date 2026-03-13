import { useRef, useState, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function ShootingStar({ delay }) {
  const ref = useRef()
  const [active, setActive] = useState(false)
  const startTime = useRef(0)

  const trail = useMemo(() => {
    const points = []
    for (let i = 0; i < 20; i++) {
      points.push(new THREE.Vector3(i * 0.5, 0, 0))
    }
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [])

  const startPos = useMemo(() => ({
    x: (Math.random() - 0.5) * 60,
    y: 10 + Math.random() * 20,
    z: -20 - Math.random() * 30,
  }), [])

  const direction = useMemo(() => new THREE.Vector3(
    (Math.random() - 0.3) * 2,
    -(Math.random() * 1.5 + 0.5),
    (Math.random() - 0.5) * 0.5,
  ).normalize(), [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive(true)
      startTime.current = performance.now() / 1000
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  useFrame((state) => {
    if (!active || !ref.current) return
    const t = state.clock.getElapsedTime()
    const elapsed = t - startTime.current

    if (elapsed < 0) return

    const speed = 25
    const duration = 2

    if (elapsed > duration) {
      setActive(false)
      startTime.current = t + Math.random() * 8 + 3
      setTimeout(() => setActive(true), (Math.random() * 8000 + 3000))
      return
    }

    const progress = elapsed * speed
    ref.current.position.set(
      startPos.x + direction.x * progress,
      startPos.y + direction.y * progress,
      startPos.z + direction.z * progress,
    )

    const opacity = elapsed < 0.3
      ? elapsed / 0.3
      : elapsed > duration - 0.5
        ? (duration - elapsed) / 0.5
        : 1.0

    ref.current.material.opacity = opacity * 0.6
  })

  if (!active) return null

  return (
    <line ref={ref} geometry={trail}>
      <lineBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </line>
  )
}

export default function ShootingStars() {
  return (
    <group>
      {Array.from({ length: 5 }).map((_, i) => (
        <ShootingStar key={i} delay={i * 3000 + Math.random() * 5000} />
      ))}
    </group>
  )
}
