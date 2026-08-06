import {
  BufferAttribute,
  BufferGeometry,
  Clock,
  Color,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
  WireframeGeometry,
} from 'three'

export interface HeroSceneOptions {
  canvas: HTMLCanvasElement
  /** 0 = top of page, 1 = hero fully scrolled past. Driven by the page scroll. */
  getScrollProgress: () => number
  reducedMotion: boolean
}

export interface HeroSceneHandle {
  start: () => void
  stop: () => void
  setTheme: (theme: 'dark' | 'light') => void
  dispose: () => void
}

const PARTICLE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPointer;
  uniform float uSize;
  attribute float aScale;
  attribute float aSeed;
  varying float vFade;

  void main() {
    vec3 pos = position;

    // Slow, organic drift: three cheap sine terms instead of a noise texture.
    float t = uTime * 0.16 + aSeed * 6.2831;
    pos.x += sin(t + pos.y * 0.35) * 0.42;
    pos.y += cos(t * 0.82 + pos.z * 0.28) * 0.36;
    pos.z += sin(t * 0.65 + pos.x * 0.22) * 0.30;

    // The field recedes and disperses as the hero scrolls away.
    pos.z -= uScroll * 12.0;
    pos.xy *= 1.0 + uScroll * 0.22;
    pos.x += uPointer * (0.6 + aSeed * 0.8);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mv.z;
    vFade = smoothstep(46.0, 6.0, dist) * (1.0 - uScroll * 0.85);

    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * (26.0 / max(dist, 0.6));
  }
`

const PARTICLE_FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vFade;

  void main() {
    // Round, soft-edged sprite without a texture fetch.
    vec2 uv = gl_PointCoord - 0.5;
    float d = dot(uv, uv);
    if (d > 0.25) discard;
    float alpha = smoothstep(0.25, 0.0, d) * vFade * uOpacity;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(mix(uColorA, uColorB, vFade), alpha);
  }
`

const THEME = {
  dark: { a: '#38bdf8', b: '#c7d2fe', wire: '#7dd3fc', opacity: 0.9, wireOpacity: 0.24 },
  light: { a: '#2563eb', b: '#6366f1', wire: '#4f46e5', opacity: 0.55, wireOpacity: 0.16 },
} as const

function particleCount(width: number) {
  if (width < 640) return 900
  if (width < 1280) return 1800
  return 2800
}

/**
 * Hero background: a drifting particle field wrapped around a slowly rotating
 * wireframe icosahedron. Everything is GPU-side; the CPU only updates uniforms.
 */
export function createHeroScene({
  canvas,
  getScrollProgress,
  reducedMotion,
}: HeroSceneOptions): HeroSceneHandle {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  })
  renderer.setClearAlpha(0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(52, 1, 0.1, 120)
  camera.position.set(0, 0, 26)

  const count = particleCount(window.innerWidth)
  const positions = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const seeds = new Float32Array(count)

  for (let i = 0; i < count; i += 1) {
    // Spherical shell distribution keeps density even and avoids a boxy cluster.
    const radius = 9 + Math.pow(Math.random(), 0.6) * 20
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.35
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.8
    positions[i * 3 + 2] = radius * Math.cos(phi) * 0.55 - 6
    scales[i] = 0.4 + Math.random() * 1.5
    seeds[i] = Math.random()
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('aScale', new BufferAttribute(scales, 1))
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))

  const material = new ShaderMaterial({
    vertexShader: PARTICLE_VERTEX,
    fragmentShader: PARTICLE_FRAGMENT,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: 0 },
      uSize: { value: 1 },
      uOpacity: { value: THEME.dark.opacity },
      uColorA: { value: new Color(THEME.dark.a) },
      uColorB: { value: new Color(THEME.dark.b) },
    },
  })

  const points = new Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  const wireSource = new IcosahedronGeometry(6.4, 1)
  const wireGeometry = new WireframeGeometry(wireSource)
  const wireMaterial = new LineBasicMaterial({
    color: new Color(THEME.dark.wire),
    transparent: true,
    opacity: THEME.dark.wireOpacity,
  })
  const wireframe = new LineSegments(wireGeometry, wireMaterial)
  wireframe.position.z = -4
  scene.add(wireframe)

  const clock = new Clock(false)
  let frame = 0
  let running = false
  let pointerTarget = 0
  let pointer = 0
  let scroll = 0

  const resize = () => {
    const { clientWidth, clientHeight } = canvas
    if (clientWidth === 0 || clientHeight === 0) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setSize(clientWidth, clientHeight, false)
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    material.uniforms.uSize.value = clientWidth < 640 ? 0.85 : 1.15
  }

  const renderFrame = () => {
    const delta = Math.min(clock.getDelta(), 0.05)
    const elapsed = clock.getElapsedTime()

    scroll = MathUtils.lerp(scroll, getScrollProgress(), 0.08)
    pointer = MathUtils.lerp(pointer, pointerTarget, 0.05)

    material.uniforms.uTime.value = elapsed
    material.uniforms.uScroll.value = scroll
    material.uniforms.uPointer.value = pointer

    wireframe.rotation.y += delta * 0.09
    wireframe.rotation.x = Math.sin(elapsed * 0.16) * 0.24 + scroll * 0.9
    wireframe.position.y = -scroll * 9
    wireMaterial.opacity = (1 - scroll) * wireMaterial.userData.baseOpacity

    camera.position.x = pointer * 1.6
    camera.position.y = -pointer * 0.4
    camera.lookAt(0, 0, 0)

    renderer.render(scene, camera)
  }

  wireMaterial.userData.baseOpacity = THEME.dark.wireOpacity

  const loop = () => {
    frame = requestAnimationFrame(loop)
    renderFrame()
  }

  const onPointerMove = (event: PointerEvent) => {
    pointerTarget = (event.clientX / window.innerWidth) * 2 - 1
  }

  const start = () => {
    if (running) return
    running = true
    resize()
    if (reducedMotion) {
      // Render one static frame so the composition is still present.
      clock.start()
      renderFrame()
      return
    }
    clock.start()
    frame = requestAnimationFrame(loop)
  }

  const stop = () => {
    if (!running) return
    running = false
    cancelAnimationFrame(frame)
    clock.stop()
  }

  const setTheme = (theme: 'dark' | 'light') => {
    const palette = THEME[theme]
    ;(material.uniforms.uColorA.value as Color).set(palette.a)
    ;(material.uniforms.uColorB.value as Color).set(palette.b)
    material.uniforms.uOpacity.value = palette.opacity
    wireMaterial.color.set(palette.wire)
    wireMaterial.userData.baseOpacity = palette.wireOpacity
    wireMaterial.opacity = palette.wireOpacity
    if (!running || reducedMotion) renderFrame()
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  if (!reducedMotion) window.addEventListener('pointermove', onPointerMove, { passive: true })

  const dispose = () => {
    stop()
    resizeObserver.disconnect()
    window.removeEventListener('pointermove', onPointerMove)
    geometry.dispose()
    material.dispose()
    wireGeometry.dispose()
    wireSource.dispose()
    wireMaterial.dispose()
    renderer.dispose()
  }

  return { start, stop, setTheme, dispose }
}
