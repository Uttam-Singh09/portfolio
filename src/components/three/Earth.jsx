import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Earth() {
  const earthRef = useRef()
  const cloudsRef = useRef()
  const atmosphereRef = useRef()

  const earthMaterial = useMemo(() => {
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
        uniform float time;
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
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p *= 2.0;
            a *= 0.5;
          }
          return v;
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Generate continents
          float continent = fbm(uv * 8.0 + vec2(time * 0.01, 0.0));
          float detail = fbm(uv * 20.0 + vec2(time * 0.005, 0.0));
          
          // Ocean color (deep blue)
          vec3 ocean = mix(
            vec3(0.02, 0.05, 0.2),
            vec3(0.05, 0.15, 0.4),
            noise(uv * 30.0 + time * 0.02)
          );
          
          // Land color
          vec3 land = mix(
            vec3(0.1, 0.3, 0.05),
            vec3(0.15, 0.4, 0.1),
            detail
          );
          
          // Ice caps
          vec3 ice = vec3(0.9, 0.95, 1.0);
          float iceMask = smoothstep(0.85, 0.95, abs(uv.y - 0.5) * 2.0);
          
          // Desert
          vec3 desert = vec3(0.6, 0.5, 0.3);
          float desertMask = smoothstep(0.55, 0.65, continent) * (1.0 - abs(uv.y - 0.5) * 2.0);
          
          // Combine
          float landMask = smoothstep(0.45, 0.5, continent);
          vec3 color = mix(ocean, land, landMask);
          color = mix(color, desert, desertMask * landMask);
          color = mix(color, ice, iceMask);
          
          // Atmosphere rim lighting
          float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.0);
          color += vec3(0.3, 0.5, 1.0) * fresnel * 0.6;
          
          // Sun illumination
          vec3 lightDir = normalize(vec3(-1.0, 0.5, 0.8));
          float diffuse = max(dot(vNormal, lightDir), 0.0);
          color *= 0.3 + diffuse * 0.8;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    earthMaterial.uniforms.time.value = t

    if (earthRef.current) {
      earthRef.current.rotation.y = t * 0.1
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = t * 0.12
      cloudsRef.current.rotation.x = Math.sin(t * 0.05) * 0.02
    }
    if (atmosphereRef.current) {
      const pulse = 1.0 + Math.sin(t * 0.5) * 0.01
      atmosphereRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group position={[5, -1, -8]}>
      {/* Earth core */}
      <mesh ref={earthRef} material={earthMaterial}>
        <sphereGeometry args={[1.5, 64, 64]} />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.53, 48, 48]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[1.7, 32, 32]} />
        <meshBasicMaterial
          color="#4488ff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Atmosphere outer */}
      <mesh>
        <sphereGeometry args={[1.85, 32, 32]} />
        <meshBasicMaterial
          color="#6699ff"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  )
}
