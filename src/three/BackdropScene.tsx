import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Theme } from '../hooks/useTheme'

/* Shared flowing-silk fragment shader (same family as the hero, tuned softer). */
const SILK_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform vec3 uInk;
  uniform vec3 uWarm;
  uniform vec3 uCool;

  // hash + value noise
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0;
    float amp = 0.5;
    for(int i = 0; i < 5; i++){
      v += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    float t = uTime * 0.06;

    // scrolling flow field (upward + diagonal drift) -> visible motion
    vec2 q = uv * vec2(2.4, 3.2);
    q.y -= t * 1.6;
    q.x += t * 0.35 + uScroll * 0.5;
    q += uPointer * 0.18;

    float f = fbm(q + fbm(q * 1.7 + t));
    float light = fbm(q * 2.3 - t * 0.9 + 4.0);

    // brighter, clearly animated warm filaments
    float veins = smoothstep(0.34, 0.96, f + light * 0.55 + uScroll * 0.10);
    float foam = 0.5 + 0.5 * sin(f * 11.0 + uTime * 0.8 + uPointer.x * 3.0);
    veins *= 0.7 + 0.3 * foam;

    vec3 col = uInk;
    col += uWarm * veins * 0.85;
    col += uCool * smoothstep(0.55, 1.0, light) * 0.18;

    // subtle vignette so the centre stays readable
    float vig = distance(uv, vec2(0.5));
    col *= mix(1.0, 0.62, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`

const SILK_VERT = /* glsl */ `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

function useWindowPointer() {
  const { pointer } = useThree()
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [pointer])
}

function SilkBackdrop({
  theme,
  reducedMotion,
}: {
  theme: Theme
  reducedMotion: boolean
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  useWindowPointer()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uInk: {
        value: new THREE.Color(
          theme === 'dark' ? '#07080b' : '#0e0c0a',
        ),
      },
      uWarm: {
        value: new THREE.Color(
          theme === 'dark' ? '#e58b58' : '#d9772f',
        ),
      },
      uCool: {
        value: new THREE.Color(
          theme === 'dark' ? '#7aa0c8' : '#5b86b0',
        ),
      },
    }),
    [theme],
  )

  // keep scroll uniform in sync
  useEffect(() => {
    const onScroll = () => {
      if (matRef.current) {
        const max = document.body.scrollHeight - window.innerHeight
        matRef.current.uniforms.uScroll.value = max > 0 ? window.scrollY / max : 0
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame((state, delta) => {
    if (!matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value += reducedMotion ? 0 : delta
    const p = state.pointer
    u.uPointer.value.x += (p.x - u.uPointer.value.x) * 0.05
    u.uPointer.value.y += (p.y - u.uPointer.value.y) * 0.05
  })

  return (
    <mesh renderOrder={-1}>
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

export function BackdropScene({
  theme,
  reducedMotion,
}: {
  theme: Theme
  reducedMotion: boolean
}) {
  return (
    <Canvas
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      orthographic
      camera={{ position: [0, 0, 1] }}
    >
      <SilkBackdrop theme={theme} reducedMotion={reducedMotion} />
    </Canvas>
  )
}
