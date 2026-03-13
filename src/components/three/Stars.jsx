import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Stars() {
  const starsRef1 = useRef()
  const starsRef2 = useRef()
  const starsRef3 = useRef()

  const [positions1, sizes1, colors1] = useMemo(() => {
    const count = 3000
    const pos = new Float32Array(count * 3)
    const size = new Float32Array(count)
    const col = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 50 + Math.random() * 100
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i3 + 2] = radius * Math.cos(phi)
      size[i] = Math.random() * 2 + 0.5

      // Star colors - white, blue-white, yellow
      const temp = Math.random()
      if (temp < 0.6) {
        col[i3] = 0.95; col[i3+1] = 0.95; col[i3+2] = 1.0
      } else if (temp < 0.8) {
        col[i3] = 0.7; col[i3+1] = 0.8; col[i3+2] = 1.0
      } else {
        col[i3] = 1.0; col[i3+1] = 0.9; col[i3+2] = 0.7
      }
    }
    return [pos, size, col]
  }, [])

  const [positions2, sizes2] = useMemo(() => {
    const count = 2000
    const pos = new Float32Array(count * 3)
    const size = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 30 + Math.random() * 60
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i3 + 2] = radius * Math.cos(phi)
      size[i] = Math.random() * 1.5 + 0.3
    }
    return [pos, size]
  }, [])

  const [positions3, sizes3] = useMemo(() => {
    const count = 500
    const pos = new Float32Array(count * 3)
    const size = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 20 + Math.random() * 40
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i3 + 2] = radius * Math.cos(phi)
      size[i] = Math.random() * 3 + 1.5
    }
    return [pos, size]
  }, [])

  const starMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        pixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vSize;
        uniform float time;
        uniform float pixelRatio;
        
        void main() {
          vColor = color;
          vSize = size;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float twinkle = sin(time * 2.0 + position.x * 10.0 + position.y * 7.0) * 0.3 + 0.7;
          gl_PointSize = size * pixelRatio * (100.0 / -mvPosition.z) * twinkle;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vSize;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
          alpha = pow(alpha, 1.5);
          
          // Glow effect
          float glow = exp(-dist * 4.0);
          vec3 color = vColor + glow * 0.3;
          
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    starMaterial.uniforms.time.value = t

    if (starsRef1.current) starsRef1.current.rotation.y = t * 0.003
    if (starsRef2.current) starsRef2.current.rotation.y = -t * 0.005
    if (starsRef3.current) starsRef3.current.rotation.y = t * 0.002
  })

  return (
    <>
      {/* Deep layer */}
      <points ref={starsRef1}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={3000}
            array={positions1}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={3000}
            array={sizes1}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-color"
            count={3000}
            array={colors1}
            itemSize={3}
          />
        </bufferGeometry>
        <primitive object={starMaterial} />
      </points>

      {/* Mid layer */}
      <points ref={starsRef2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2000}
            array={positions2}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={2000}
            array={sizes2}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#aabbff"
          transparent
          opacity={0.6}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Bright layer */}
      <points ref={starsRef3}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={500}
            array={positions3}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={500}
            array={sizes3}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#ffffff"
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  )
}
