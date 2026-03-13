import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function BigMoon() {
  const moonRef = useRef()
  const glowRef = useRef()

  const moonMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        lightDir: { value: new THREE.Vector3(1, 0.5, 0.5).normalize() },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 lightDir;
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
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = p * 2.1 + vec2(0.12, -0.23);
            a *= 0.5;
          }
          return v;
        }
        
        float crater(vec2 uv, vec2 center, float radius) {
          float d = distance(uv, center);
          float rim = smoothstep(radius, radius * 0.85, d) * (1.0 - smoothstep(radius * 0.85, radius * 0.7, d));
          float bowl = smoothstep(radius * 0.85, radius * 0.3, d);
          return rim * 0.35 - bowl * 0.2;
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Base lunar surface tone
          float baseNoise = fbm(uv * 8.0) * 0.3 + 0.6;
          float fine = fbm(uv * 20.0) * 0.1;
          float micro = fbm(uv * 50.0) * 0.05;
          
          // Lunar maria (dark patches)
          float maria1 = smoothstep(0.55, 0.45, fbm(uv * 3.0 + 1.5));
          float maria2 = smoothstep(0.6, 0.4, fbm(uv * 2.0 + 3.0));
          
          // Craters
          float craters = 0.0;
          craters += crater(uv, vec2(0.3, 0.4), 0.08);
          craters += crater(uv, vec2(0.6, 0.3), 0.06);
          craters += crater(uv, vec2(0.5, 0.7), 0.07);
          craters += crater(uv, vec2(0.2, 0.6), 0.05);
          craters += crater(uv, vec2(0.7, 0.5), 0.04);
          craters += crater(uv, vec2(0.8, 0.7), 0.055);
          craters += crater(uv, vec2(0.4, 0.2), 0.035);
          craters += crater(uv, vec2(0.15, 0.3), 0.045);
          craters += crater(uv, vec2(0.85, 0.25), 0.03);
          craters += crater(uv, vec2(0.45, 0.55), 0.065);
          craters += crater(uv, vec2(0.65, 0.8), 0.04);
          craters += crater(uv, vec2(0.25, 0.85), 0.05);
          
          // Combine surface
          float surface = baseNoise + fine + micro + craters;
          surface -= maria1 * 0.18;
          surface -= maria2 * 0.12;
          
          // Moon colors - silver/grey tones
          vec3 lightHighland = vec3(0.82, 0.80, 0.78);
          vec3 darkMaria = vec3(0.45, 0.43, 0.42);
          vec3 midTone = vec3(0.65, 0.62, 0.60);
          
          vec3 color = mix(darkMaria, lightHighland, surface);
          color = mix(color, midTone, fine * 2.0);
          
          // Lighting - soft directional
          float diffuse = max(dot(vNormal, lightDir), 0.0);
          diffuse = pow(diffuse, 0.7); // softer falloff
          float ambient = 0.08;
          
          // Subtle blue-ish ambient (earthshine)
          vec3 earthshine = vec3(0.15, 0.2, 0.35) * (1.0 - diffuse) * 0.15;
          
          color = color * (ambient + diffuse * 0.9) + earthshine;
          
          // Limb brightening for atmosphere-less body
          float fresnel = 1.0 - max(dot(normalize(-vPosition), vNormal), 0.0);
          float limb = pow(fresnel, 4.0);
          color += vec3(0.3, 0.35, 0.5) * limb * 0.12;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    moonMaterial.uniforms.time.value = t
    if (moonRef.current) {
      moonRef.current.rotation.y = t * 0.015
    }
    if (glowRef.current) {
      const s = 1.08 + Math.sin(t * 0.5) * 0.02
      glowRef.current.scale.set(s, s, s)
    }
  })

  return (
    <group position={[-8, 3.5, -18]}>
      {/* Moon surface */}
      <mesh ref={moonRef} material={moonMaterial}>
        <sphereGeometry args={[2.5, 64, 64]} />
      </mesh>

      {/* Subtle glow halo */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[2.5, 48, 48]} />
        <meshBasicMaterial
          color="#8899bb"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Soft light */}
      <pointLight color="#aabbdd" intensity={15} distance={60} decay={2} />
    </group>
  )
}
