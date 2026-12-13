import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { FiAward, FiCpu, FiZap } from 'react-icons/fi'
import './HeroNeuralCore3D.css'

/**
 * Hero 3D Interactive Holographic Neural Core (Three.js + Custom GLSL Shaders).
 * Features a real-time liquid-energy morphing core, geodesic crystal cage,
 * 3 metallic gyroscopic orbital rings, and interactive click-pulse physics.
 */
export default function HeroNeuralCore3D() {
  const canvasHostRef = useRef(null)
  const pulseRef = useRef(0)
  const [pulseCount, setPulseCount] = useState(0)

  useEffect(() => {
    const host = canvasHostRef.current
    if (!host) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const getSize = () => ({
      w: host.clientWidth || 460,
      h: host.clientHeight || 460,
    })

    const { w, h } = getSize()
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100)
    camera.position.set(0, 0, 7.6)

    // Lighting for metallic orbital rings & satellites
    scene.add(new THREE.AmbientLight(0xcbd5e1, 0.65))
    const keyLight = new THREE.PointLight(0x38bdf8, 42, 30)
    keyLight.position.set(5, 5, 6)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0xf59e0b, 32, 28)
    rimLight.position.set(-6, -4, 4)
    scene.add(rimLight)

    const backLight = new THREE.PointLight(0x818cf8, 28, 28)
    backLight.position.set(0, 5, -6)
    scene.add(backLight)

    const coreGroup = new THREE.Group()
    scene.add(coreGroup)

    // 1. Custom GLSL Liquid-Glass Iridescent Neural Core
    const coreGeo = new THREE.IcosahedronGeometry(1.42, 36)
    const coreMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uHover: { value: 0 },
        uColorDeep: { value: new THREE.Color('#04091a') },
        uColorCyan: { value: new THREE.Color('#06b6d4') },
        uColorGold: { value: new THREE.Color('#f59e0b') },
        uColorViolet: { value: new THREE.Color('#818cf8') },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uPulse;
        uniform float uHover;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying float vDisplacement;

        // Compact 3D turbulence
        float waveNoise(vec3 p, float t) {
          float n = sin(p.x * 2.4 + t * 1.4) * cos(p.y * 2.4 - t * 1.1) * sin(p.z * 2.4 + t * 0.9);
          n += 0.5 * sin(p.x * 4.8 - t * 2.1 + p.z * 3.1);
          n += 0.25 * cos(p.y * 6.5 + t * 2.7 - p.x * 4.0);
          return n;
        }

        void main() {
          float amp = 0.14 + uHover * 0.06 + uPulse * 0.22;
          float disp = waveNoise(normal, uTime) * amp;
          vDisplacement = disp;

          vec3 newPos = position + normal * disp;
          vec4 worldPos = modelMatrix * vec4(newPos, 1.0);
          vWorldPos = worldPos.xyz;
          vNormal = normalize(normalMatrix * normal);

          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uPulse;
        uniform vec3 uColorDeep;
        uniform vec3 uColorCyan;
        uniform vec3 uColorGold;
        uniform vec3 uColorViolet;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying float vDisplacement;

        void main() {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.6);

          float energy = smoothstep(-0.18, 0.24, vDisplacement);
          vec3 accent = mix(uColorCyan, uColorViolet, 0.5 + 0.5 * sin(uTime * 0.65 + vWorldPos.y));
          accent = mix(accent, uColorGold, clamp(uPulse * 0.9 + fresnel * 0.35, 0.0, 1.0));

          vec3 baseCol = mix(uColorDeep, accent * 0.55, energy * 0.65);
          vec3 finalCol = baseCol + accent * fresnel * (1.55 + uPulse * 0.8);

          // Subtle specular highlight
          vec3 lightDir = normalize(vec3(0.6, 0.8, 0.9));
          float spec = pow(max(dot(reflect(-lightDir, normalize(vNormal)), viewDir), 0.0), 28.0);
          finalCol += vec3(0.85, 0.96, 1.0) * spec * 0.65;

          gl_FragColor = vec4(finalCol, 0.96);
        }
      `,
      transparent: true,
    })

    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    coreGroup.add(coreMesh)

    // 2. Geodesic Crystalline Wireframe Shell
    const cageGeo = new THREE.IcosahedronGeometry(1.78, 1)
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    const cageMesh = new THREE.Mesh(cageGeo, cageMat)
    coreGroup.add(cageMesh)

    // 3. Three Metallic Gyroscopic Orbital Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.022, 16, 120),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.7,
        metalness: 0.92,
        roughness: 0.15,
      })
    )
    ring1.rotation.x = Math.PI * 0.34
    coreGroup.add(ring1)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.52, 0.018, 16, 120),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.65,
        metalness: 0.95,
        roughness: 0.12,
      })
    )
    ring2.rotation.x = -Math.PI * 0.28
    ring2.rotation.y = Math.PI * 0.22
    coreGroup.add(ring2)

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.012, 16, 120),
      new THREE.MeshStandardMaterial({
        color: 0x818cf8,
        emissive: 0x6366f1,
        emissiveIntensity: 0.55,
        metalness: 0.85,
        roughness: 0.2,
        transparent: true,
        opacity: 0.75,
      })
    )
    ring3.rotation.y = Math.PI * 0.42
    coreGroup.add(ring3)

    // 4. Orbiting Luminous Stack Satellites
    const satColors = [0x38bdf8, 0x34d399, 0xf59e0b, 0x818cf8, 0x22d3ee, 0xfbbf24]
    const satellites = satColors.map((hex, i) => {
      const satGeo = new THREE.OctahedronGeometry(0.11, 1)
      const satMat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 1.4,
        metalness: 0.6,
        roughness: 0.2,
      })
      const sat = new THREE.Mesh(satGeo, satMat)
      coreGroup.add(sat)
      return {
        mesh: sat,
        radius: 2.15 + (i % 3) * 0.36,
        speed: 0.45 + i * 0.11,
        phase: (i * Math.PI * 2) / satColors.length,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.4 + i * 0.12),
      }
    })

    // 5. Ambient Micro-Particles Aura
    const auraCount = 180
    const auraPos = new Float32Array(auraCount * 3)
    for (let i = 0; i < auraCount; i++) {
      const r = 2.0 + Math.random() * 1.45
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      auraPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      auraPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      auraPos[i * 3 + 2] = r * Math.cos(phi)
    }
    const auraGeo = new THREE.BufferGeometry()
    auraGeo.setAttribute('position', new THREE.BufferAttribute(auraPos, 3))
    const auraMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.04,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    })
    const auraPoints = new THREE.Points(auraGeo, auraMat)
    coreGroup.add(auraPoints)

    // Interaction state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, hover: 0 }
    let isVisible = true

    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect()
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      pointer.hover = 1
    }

    const onPointerLeave = () => {
      pointer.tx = 0
      pointer.ty = 0
      pointer.hover = 0
    }

    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerleave', onPointerLeave)

    const resizeObserver = new ResizeObserver(() => {
      const { w: nw, h: nh } = getSize()
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    })
    resizeObserver.observe(host)

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    visObserver.observe(host)

    const clock = new THREE.Clock()
    let animId = null

    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = clock.getElapsedTime()

      pointer.x += (pointer.tx - pointer.x) * 0.07
      pointer.y += (pointer.ty - pointer.y) * 0.07
      pulseRef.current *= 0.92

      coreMat.uniforms.uTime.value = t
      coreMat.uniforms.uPulse.value = pulseRef.current
      coreMat.uniforms.uHover.value += (pointer.hover - coreMat.uniforms.uHover.value) * 0.08

      coreGroup.rotation.y = t * 0.16 + pointer.x * 0.55
      coreGroup.rotation.x = Math.sin(t * 0.35) * 0.12 + pointer.y * 0.42

      cageMesh.rotation.y = -t * 0.22
      cageMesh.rotation.z = t * 0.14

      ring1.rotation.z = t * 0.42
      ring2.rotation.z = -t * 0.32
      ring3.rotation.x = t * 0.25

      auraPoints.rotation.y = -t * 0.09

      satellites.forEach((s) => {
        const angle = t * s.speed + s.phase
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.1) * Math.sin(s.tilt) * s.radius * 0.65,
          Math.sin(angle) * s.radius
        )
        s.mesh.rotation.x = t * 1.4
        s.mesh.rotation.y = t * 1.8
      })

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (animId) cancelAnimationFrame(animId)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      resizeObserver.disconnect()
      visObserver.disconnect()

      coreGeo.dispose()
      coreMat.dispose()
      cageGeo.dispose()
      cageMat.dispose()
      ring1.geometry.dispose()
      ring1.material.dispose()
      ring2.geometry.dispose()
      ring2.material.dispose()
      ring3.geometry.dispose()
      ring3.material.dispose()
      satellites.forEach((s) => {
        s.mesh.geometry.dispose()
        s.mesh.material.dispose()
      })
      auraGeo.dispose()
      auraMat.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [])

  const triggerPulse = () => {
    pulseRef.current = 1.0
    setPulseCount((c) => c + 1)
  }

  return (
    <div className="neural-core-stage" onClick={triggerPulse} title="Click to pulse 3D Neural Core">
      <div className="neural-core-glow" />
      <div ref={canvasHostRef} className="neural-core-canvas-host" />

      {/* Minimal Floating Luxury Telemetry Chips */}
      <div className="core-hud-chip core-hud-top glass-card">
        <FiAward className="core-hud-icon gold" />
        <div>
          <div className="core-hud-title">3.96 / 4.0 GPA</div>
          <div className="core-hud-sub">Very Great Distinction • Admas Univ.</div>
        </div>
      </div>

      <div className="core-hud-chip core-hud-bottom glass-card">
        <FiCpu className="core-hud-icon cyan" />
        <div>
          <div className="core-hud-title">FullStack • Data • AI</div>
          <div className="core-hud-sub">
            {pulseCount > 0 ? `Core Pulsed ×${pulseCount}` : 'Interactive 3D Core • Click to Pulse'}
          </div>
        </div>
        <FiZap className="core-hud-zap" />
      </div>
    </div>
  )
}
