import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Persistent GPU-accelerated WebGL 3D Spatial Universe.
 * Responds smoothly to page scroll (3D camera fly-through) and mouse parallax.
 */
export default function SpatialUniverse3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return // Graceful fallback if WebGL is unavailable
    }

    const width = window.innerWidth
    const height = window.innerHeight
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x030712, 0.022)

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 160)
    camera.position.set(0, 1.5, 22)

    // Soft luxury lighting for 3D monoliths
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.45)
    scene.add(ambientLight)

    const cyanLight = new THREE.PointLight(0x06b6d4, 28, 60)
    cyanLight.position.set(12, 8, 10)
    scene.add(cyanLight)

    const goldLight = new THREE.PointLight(0xf59e0b, 18, 55)
    goldLight.position.set(-14, -6, 6)
    scene.add(goldLight)

    const violetLight = new THREE.PointLight(0x8b5cf6, 22, 65)
    violetLight.position.set(0, 10, -18)
    scene.add(violetLight)

    // 1. Custom GLSL Starfield Particle Cloud
    const starCount = isMobile ? 650 : 1600
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)
    const sizes = new Float32Array(starCount)

    const palette = [
      new THREE.Color('#38BDF8'), // electric cyan
      new THREE.Color('#E2E8F0'), // titanium silver
      new THREE.Color('#F59E0B'), // luxury gold
      new THREE.Color('#818CF8'), // soft indigo
    ]

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 95
      positions[i3 + 1] = (Math.random() - 0.5) * 75
      positions[i3 + 2] = (Math.random() - 0.5) * 110 - 15

      const col = palette[Math.floor(Math.random() * palette.length)]
      colors[i3] = col.r
      colors[i3 + 1] = col.g
      colors[i3 + 2] = col.b

      sizes[i] = Math.random() * 2.4 + 0.7
    }

    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))

    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: `
        attribute float aSize;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPixelRatio;

        void main() {
          vColor = color;
          vec3 pos = position;
          pos.y += sin(uTime * 0.35 + pos.x * 0.15) * 0.35;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (140.0 / -mvPosition.z);
          gl_PointSize = clamp(gl_PointSize, 1.0, 10.0);
          vAlpha = smoothstep(-90.0, -5.0, mvPosition.z) * 0.85;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float strength = pow(1.0 - dist * 2.0, 2.2);
          gl_FragColor = vec4(vColor, strength * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    })

    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // 2. Architectural Spatial Horizon Grid
    const gridHelper = new THREE.GridHelper(120, 48, 0x0ea5e9, 0x1e293b)
    gridHelper.position.set(0, -14, -20)
    gridHelper.material.opacity = 0.14
    gridHelper.material.transparent = true
    scene.add(gridHelper)

    // 3. Floating Glassmorphic Obsidian-Crystal Monoliths along the Z-corridor
    const monolithGroup = new THREE.Group()
    scene.add(monolithGroup)

    const monolithSpecs = [
      { geo: new THREE.OctahedronGeometry(2.2, 0), pos: [-16, 6, -6], color: 0x06b6d4 },
      { geo: new THREE.IcosahedronGeometry(1.8, 0), pos: [17, -4, -18], color: 0x818cf8 },
      { geo: new THREE.TorusKnotGeometry(1.5, 0.36, 72, 12), pos: [-15, -5, -34], color: 0xf59e0b },
      { geo: new THREE.OctahedronGeometry(2.5, 0), pos: [16, 7, -48], color: 0x38bdf8 },
    ]

    const monolithMeshes = monolithSpecs.map((spec) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        emissive: spec.color,
        emissiveIntensity: 0.12,
        metalness: 0.85,
        roughness: 0.18,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      })
      const mesh = new THREE.Mesh(spec.geo, mat)
      mesh.position.set(...spec.pos)
      monolithGroup.add(mesh)
      return mesh
    })

    // Scroll & Mouse state
    let targetScroll = 0
    let smoothScroll = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    onScroll()

    const clock = new THREE.Clock()
    let animId = null
    let isTabVisible = !document.hidden

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden
      if (isTabVisible && !animId) {
        clock.getDelta()
        animate()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const animate = () => {
      if (!isTabVisible) {
        animId = null
        return
      }
      animId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      smoothScroll += (targetScroll - smoothScroll) * 0.055
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04

      starMat.uniforms.uTime.value = prefersReducedMotion ? 0 : elapsed

      // Scroll-choreographed 3D camera journey
      camera.position.z = 22 - smoothScroll * 38
      camera.position.x = mouse.x * 2.2 + Math.sin(smoothScroll * Math.PI * 2) * 2.4
      camera.position.y = 1.5 - mouse.y * 1.4 - smoothScroll * 3.5
      camera.lookAt(mouse.x * 0.8, -smoothScroll * 2.5, camera.position.z - 22)

      // Gentle drift of starfield & monoliths
      if (!prefersReducedMotion) {
        stars.rotation.y = elapsed * 0.014
        stars.rotation.x = smoothScroll * 0.15

        monolithMeshes.forEach((mesh, idx) => {
          mesh.rotation.x = elapsed * (0.14 + idx * 0.03)
          mesh.rotation.y = elapsed * (0.2 + idx * 0.025)
          mesh.position.y += Math.sin(elapsed * 0.7 + idx * 1.5) * 0.004
        })
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (animId) cancelAnimationFrame(animId)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)

      starGeo.dispose()
      starMat.dispose()
      gridHelper.geometry.dispose()
      gridHelper.material.dispose()
      monolithMeshes.forEach((m) => {
        m.geometry.dispose()
        m.material.dispose()
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  )
}
