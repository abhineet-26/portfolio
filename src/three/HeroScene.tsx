import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { TextureLoader } from 'three'
import { meta } from '../content/site'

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

    // Brighter, clearly animated warm filaments.
    float veins = smoothstep(0.20, 0.85, f + light * 0.8 + uScroll * 0.12);
    // moving foam layer adds visible shimmer
    float foam = 0.5 + 0.5 * sin(f * 9.0 - uTime * 1.2);
    veins = mix(veins, veins * (0.6 + 0.7 * foam), 0.5);

    // A clearly visible warm silk: warm-dark base + strong gold veins + glow.
    vec3 col = mix(uInk, uWarm, veins * 1.5);
    col = mix(col, uWarmB, smoothstep(0.45, 1.0, f) * 0.8 + light * 0.6);
    // strong global warm floor so the whole hero glows warm, never black
    col += uWarm * (0.32 + 0.12 * foam);
    col = mix(col, col + uWarm * 0.25, 1.0 - vig);

    // Vignette (gentle so edges keep warmth).
    col *= mix(0.78, 1.0, vig);
    col += uWarm * uScroll * 0.05;

    gl_FragColor = vec4(col, 1.0);
  }
`

function SilkBackdrop({ theme, reducedMotion }: { theme: 'dark' | 'light'; reducedMotion: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const ptr = useRef(new THREE.Vector2(0, 0))

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uInk: { value: new THREE.Color('#2a1c12') },
      uWarm: { value: new THREE.Color('#e58b58') },
      uWarmB: { value: new THREE.Color('#f7ba86') },
    }),
    [],
  )

  // Warm-dark base tuned per theme (set on change, NOT every frame).
  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uInk.value.set(theme === 'dark' ? '#2a1c12' : '#3a2a1c')
    }
  }, [theme])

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

function FloatingCore({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const [imageAspect, setImageAspect] = useState(3 / 4)
  const [isNarrow, setIsNarrow] = useState(
    typeof window !== 'undefined' && window.innerWidth < 768,
  )

  // React to viewport resizes so the avatar reflows immediately (was computed
  // only at mount before, causing a long lag when switching breakpoints).
  useEffect(() => {
    const onResize = () => setIsNarrow(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    onResize()
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    let active = true
    const loader = new TextureLoader()
    loader.load(
      meta.avatar,
      (tex) => {
        if (!active) return
        tex.colorSpace = THREE.SRGBColorSpace
        setTexture(tex)
        if (tex.image && tex.image.width) setImageAspect(tex.image.width / tex.image.height)
      },
      undefined,
      () => {
        // Texture failed — keep the warm frame without the photo. Scene still renders.
      },
    )
    return () => {
      active = false
    }
  }, [])

  useFrame((_, delta) => {
    if (!group.current) return
    const px = pointer.x
    const py = pointer.y
    group.current.rotation.y += (px * 0.35 - group.current.rotation.y) * 0.04
    group.current.rotation.x += (-py * 0.2 - group.current.rotation.x) * 0.04
    if (!reducedMotion) group.current.rotation.z += delta * 0.02
  })

  const posX = isNarrow ? 0 : 1.5
  const posY = isNarrow ? -1.7 : 0
  const scale = isNarrow ? 0.66 : 1

  const frameW = 2.6
  const frameH = frameW / imageAspect
  const inner = (
    <group>
      {/* warm rim / backing */}
      <mesh position={[0, 0, -0.06]}>
        <planeGeometry args={[frameW + 0.28, frameH + 0.28]} />
        <meshBasicMaterial color="#e58b58" />
      </mesh>
      {/* photo (only if loaded) */}
      {texture && (
        <mesh>
          <planeGeometry args={[frameW, frameH]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      )}
    </group>
  )

  return (
    <group ref={group} position={[posX, posY, 0]} scale={scale}>
      {reducedMotion ? inner : <Float speed={0.9} rotationIntensity={0.25} floatIntensity={0.7}>{inner}</Float>}
    </group>
  )
}

function Scene({ theme, reducedMotion }: { theme: 'dark' | 'light'; reducedMotion: boolean }) {
  useWindowPointer()
  return (
    <>
      <SilkBackdrop theme={theme} reducedMotion={reducedMotion} />
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 6]} intensity={40} color="#ffb27a" />
      <pointLight position={[-6, -3, 2]} intensity={18} color="#e58b58" />
      <FloatingCore reducedMotion={reducedMotion} />
    </>
  )
}

export interface HeroSceneProps {
  theme: 'dark' | 'light'
  reducedMotion: boolean
}

export function HeroScene({ theme, reducedMotion }: HeroSceneProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Scene theme={theme} reducedMotion={reducedMotion} />
    </Canvas>
  )
}

export default HeroScene
