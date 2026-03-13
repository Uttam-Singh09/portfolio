import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Sun() {
  const sunRef = useRef()
  const glow1Ref = useRef()
  const glow2Ref = useRef()
  const glow3Ref = useRef()
  const raysRef = useRef()

  // Realistic sun surface shader
  const sunMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        uniform float time;
        
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
        vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
        
        float snoise(vec3 v) {
          const vec2 C = vec2(1.0/6.0, 1.0/3.0);
          const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
          vec3 i = floor(v + dot(v, C.yyy));
          vec3 x0 = v - i + dot(i, C.xxx);
          vec3 g = step(x0.yzx, x0.xyz);
          vec3 l = 1.0 - g;
          vec3 i1 = min(g.xyz, l.zxy);
          vec3 i2 = max(g.xyz, l.zxy);
          vec3 x1 = x0 - i1 + C.xxx;
          vec3 x2 = x0 - i2 + C.yyy;
          vec3 x3 = x0 - D.yyy;
          i = mod289(i);
          vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
          float n_ = 0.142857142857;
          vec3 ns = n_ * D.wyz - D.xzx;
          vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
          vec4 x_ = floor(j * ns.z);
          vec4 y_ = floor(j - 7.0 * x_);
          vec4 x = x_ * ns.x + ns.yyyy;
          vec4 y = y_ * ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          vec4 s0 = floor(b0)*2.0 + 1.0;
          vec4 s1 = floor(b1)*2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
          p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
          vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
          m = m * m;
          return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
        }
        
        void main() {
          vUv = uv;
          vNormal = normal;
          vec3 pos = position;
          
          // Multi-layered turbulence for realistic solar surface
          float turbulence = 0.0;
          turbulence += snoise(pos * 3.0 + time * 0.15) * 0.08;
          turbulence += snoise(pos * 6.0 + time * 0.25) * 0.04;
          turbulence += snoise(pos * 12.0 + time * 0.4) * 0.02;
          
          pos += normal * turbulence;
          vPosition = pos;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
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
          return mix(
            mix(hash(i), hash(i + vec2(1,0)), f.x),
            mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
            f.y
          );
        }
        
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 6; i++) {
            v += a * noise(p);
            p = p * 2.1 + vec2(0.12, -0.23);
            a *= 0.5;
          }
          return v;
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Solar granulation pattern
          float gran1 = fbm(uv * 15.0 + time * 0.03);
          float gran2 = fbm(uv * 25.0 - time * 0.02 + 3.14);
          float gran3 = fbm(uv * 8.0 + time * 0.015 + 1.57);
          
          // Sunspot-like darker regions
          float spots = fbm(uv * 4.0 + time * 0.008);
          float spotMask = smoothstep(0.55, 0.65, spots);
          
          // Solar flare regions (brighter)
          float flares = fbm(uv * 6.0 - time * 0.012 + 2.0);
          float flareMask = smoothstep(0.6, 0.75, flares);
          
          // Base colors - deep sun palette
          vec3 coreHot = vec3(1.0, 0.95, 0.8);      // White-hot core
          vec3 midOrange = vec3(1.0, 0.65, 0.15);     // Orange mid
          vec3 surfaceRed = vec3(0.95, 0.35, 0.05);   // Red-orange surface
          vec3 spotDark = vec3(0.6, 0.15, 0.02);      // Dark sunspots
          vec3 flareWhite = vec3(1.0, 0.9, 0.6);      // Bright flare
          
          // Layer the colors
          vec3 color = mix(midOrange, surfaceRed, gran1);
          color = mix(color, coreHot, gran2 * 0.3);
          color = mix(color, spotDark, spotMask * 0.6);
          color = mix(color, flareWhite, flareMask * 0.4);
          
          // Limb darkening (realistic!)
          float fresnel = dot(vNormal, vec3(0.0, 0.0, 1.0));
          float limbDarkening = pow(max(fresnel, 0.0), 0.4);
          color *= 0.4 + limbDarkening * 0.7;
          
          // Edge glow (chromosphere)
          float edgeGlow = pow(1.0 - max(fresnel, 0.0), 3.0);
          color += vec3(1.0, 0.3, 0.05) * edgeGlow * 0.8;
          
          // Pulsation
          float pulse = sin(time * 1.5) * 0.03 + 1.0;
          color *= pulse;
          
          // HDR-like bloom boost
          color *= 1.3;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    })
  }, [])

  // Volumetric glow shader
  const glowMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        glowColor: { value: new THREE.Color('#ff6600') },
        intensity: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        uniform float intensity;
        uniform float time;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float rim = 1.0 - abs(dot(viewDir, vNormal));
          float glow = pow(rim, 2.5) * intensity;
          
          // Animated intensity
          glow *= 0.8 + sin(time * 1.2) * 0.2;
          
          vec3 col = glowColor * glow * 2.0;
          float alpha = glow * 0.6;
          
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    sunMaterial.uniforms.time.value = t
    glowMaterial.uniforms.time.value = t

    if (sunRef.current) {
      sunRef.current.rotation.y = t * 0.03
      sunRef.current.rotation.x = Math.sin(t * 0.01) * 0.1
    }
    if (glow1Ref.current) {
      const s = 1.25 + Math.sin(t * 1.0) * 0.03
      glow1Ref.current.scale.set(s, s, s)
    }
    if (glow2Ref.current) {
      const s = 1.45 + Math.sin(t * 0.7) * 0.05
      glow2Ref.current.scale.set(s, s, s)
    }
    if (glow3Ref.current) {
      const s = 1.8 + Math.sin(t * 0.5) * 0.08
      glow3Ref.current.scale.set(s, s, s)
    }
  })

  return (
    <group position={[-10, 4, -20]}>
      {/* Sun core sphere */}
      <mesh ref={sunRef} material={sunMaterial}>
        <sphereGeometry args={[2.8, 128, 128]} />
      </mesh>

      {/* Inner corona glow */}
      <mesh ref={glow1Ref} material={glowMaterial}>
        <sphereGeometry args={[2.8, 64, 64]} />
      </mesh>

      {/* Mid corona - orange */}
      <mesh ref={glow2Ref}>
        <sphereGeometry args={[2.8, 48, 48]} />
        <meshBasicMaterial
          color="#ff5500"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Outer corona - soft red */}
      <mesh ref={glow3Ref}>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshBasicMaterial
          color="#ff3300"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Light sources */}
      <pointLight color="#ff8844" intensity={80} distance={120} decay={2} />
      <pointLight color="#ffaa66" intensity={30} distance={60} decay={2} />
    </group>
  )
}
