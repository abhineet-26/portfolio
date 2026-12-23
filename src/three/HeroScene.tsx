import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Window-level pointer in normalized device coordinates (-1..1), updated by a
 * global listener so the scene reacts to the mouse even though the canvas is
 * behind the page content (pointer-events: none). R3F's own pointer only fires
 * when the canvas receives events, which it can't here.
 */
const pointer = { x: 0, y: 0 }
function useWindowPointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

const SILK_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const SILK_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform vec3 uInk;
  uniform vec3 uWarm;
  uniform vec3 uWarmB;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  float fbm(vec2 p){
    float v = 0.0; float amp = 0.5;
    for (int i = 0; i < 6; i++) { v += amp * noise(p); p *= 2.0; amp *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5);
    p.x *= 1.6;

    // Vignette factor (declared first so it can be reused safely).
    float vig = smoothstep(1.35, 0.1, length(p));

    // Time drives an obvious upward flow (scrolling silk).
    float t = uTime * 0.16;

    // Domain warp, with a strong horizontal advection so veins stream across.
    vec2 q = vec2(
      fbm(p * 2.2 + vec2(t, t * 0.4)),
      fbm(p * 2.2 + vec2(-t * 0.6, t + 5.2))
    );
    vec2 r = vec2(
      fbm(p * 2.4 + 2.0 * q + vec2(1.7, 9.2) + 0.30 * t),
      fbm(p * 2.4 + 2.0 * q + vec2(8.3, 2.8) - 0.24 * t)
    );
    float f = fbm(p * 2.4 + 2.0 * r - vec2(0.0, t * 1.1));

    // Pointer light pool.
    vec2 mp = (uPointer * 0.5 + 0.5);
    mp.y = 1.0 - mp.y;
    float d = distance(uv, mp);
    float light = smoothstep(0.6, 0.0, d) * 0.7;

    float veins = smoothstep(0.20, 0.85, f + light * 0.8 + uScroll * 0.12);
    float foam = 0.5 + 0.5 * sin(f * 9.0 - uTime * 1.2);
    veins = mix(veins, veins * (0.6 + 0.7 * foam), 0.5);

    // Warm neutral and amber palette used by the light-only portfolio.
    vec3 col = mix(uInk, uWarm, clamp(veins * 0.52, 0.0, 1.0));
    col = mix(col, uWarmB, smoothstep(0.55, 1.0, f) * 0.18);
    col *= mix(0.85, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`

function SilkBackdrop({ reducedMotion }: { reducedMotion: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const ptr = useRef(new THREE.Vector2(0, 0))

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uInk: { value: new THREE.Color('#f5efe7') },
      uWarm: { value: new THREE.Color('#e58b58') },
      uWarmB: { value: new THREE.Color('#f4af7a') },
    }),
    [],
  )

  useFrame((_, delta) => {
    const m = matRef.current
    if (!m) return
    if (!reducedMotion) m.uniforms.uTime.value += delta
    ptr.current.x += (pointer.x - ptr.current.x) * 0.05
    ptr.current.y += (pointer.y - ptr.current.y) * 0.05
    m.uniforms.uPointer.value.copy(ptr.current)
    const target = Math.min(window.scrollY / window.innerHeight, 1)
    m.uniforms.uScroll.value += (target - m.uniforms.uScroll.value) * 0.08
  })

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={SILK_VERT}
        fragmentShader={SILK_FRAG}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  )
}

function Scene({ reducedMotion }: { reducedMotion: boolean }) {
  useWindowPointer()
  return (
    <>
      <SilkBackdrop reducedMotion={reducedMotion} />
    </>
  )
}

export interface HeroSceneProps {
  reducedMotion: boolean
}

export function HeroScene({ reducedMotion }: HeroSceneProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Scene reducedMotion={reducedMotion} />
    </Canvas>
  )
}

export default HeroScene
