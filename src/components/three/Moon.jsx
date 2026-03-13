import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Moon() {
  const moonRef = useRef()
  const orbitRef = useRef()

  const moonMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1,0)), f.x),
            mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
            f.y
          );
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Moon surface with craters
          float surface = noise(uv * 12.0) * 0.5 + 0.5;
          float craters = 1.0 - smoothstep(0.3, 0.35, noise(uv * 25.0));
          craters *= noise(uv * 40.0);
          
          vec3 baseColor = vec3(0.6, 0.6, 0.62);
          vec3 darkColor = vec3(0.3, 0.3, 0.32);
          
          vec3 color = mix(darkColor, baseColor, surface);
          color -= craters * 0.15;
          
          // Lighting
          vec3 lightDir = normalize(vec3(-1.0, 0.5, 0.8));
          float diffuse = max(dot(vNormal, lightDir), 0.0);
          color *= 0.15 + diffuse * 0.85;
          
          // Subtle rim light
          float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 4.0);
          color += vec3(0.2, 0.2, 0.3) * fresnel * 0.3;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    moonMaterial.uniforms.time.value = t

    if (orbitRef.current) {
      // Orbit around Earth position
      const orbitSpeed = 0.15
      const orbitRadius = 3
      orbitRef.current.position.x = 5 + Math.cos(t * orbitSpeed) * orbitRadius
      orbitRef.current.position.z = -8 + Math.sin(t * orbitSpeed) * orbitRadius
      orbitRef.current.position.y = -1 + Math.sin(t * orbitSpeed * 0.5) * 0.5
    }
    if (moonRef.current) {
      moonRef.current.rotation.y = t * 0.08
    }
  })

  return (
    <group ref={orbitRef}>
      <mesh ref={moonRef} material={moonMaterial}>
        <sphereGeometry args={[0.4, 32, 32]} />
      </mesh>
      {/* Subtle glow */}
      <mesh>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshBasicMaterial
          color="#aaaacc"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  )
}
