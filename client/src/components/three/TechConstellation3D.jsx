import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './TechConstellation3D.css'

const TECH_NODES = [
  { name: 'React.js', category: 'Frontend', level: 94, color: '#38BDF8' },
  { name: 'Node.js', category: 'Backend', level: 92, color: '#34D399' },
  { name: 'MongoDB', category: 'Backend', level: 88, color: '#10B981' },
  { name: 'Express.js', category: 'Backend', level: 90, color: '#E2E8F0' },
  { name: 'Python', category: 'Data & AI', level: 88, color: '#F59E0B' },
  { name: 'Socket.io', category: 'Real-Time', level: 85, color: '#22D3EE' },
  { name: 'Next.js', category: 'Frontend', level: 86, color: '#F8FAFC' },
  { name: 'PostgreSQL', category: 'Data & AI', level: 85, color: '#60A5FA' },
  { name: 'Docker', category: 'DevOps', level: 80, color: '#38BDF8' },
  { name: 'Pandas', category: 'Data & AI', level: 84, color: '#818CF8' },
  { name: 'Redux', category: 'Frontend', level: 88, color: '#A78BFA' },
  { name: 'TailwindCSS', category: 'Frontend', level: 90, color: '#38BDF8' },
  { name: 'REST APIs', category: 'Architecture', level: 94, color: '#F59E0B' },
  { name: 'JWT Auth', category: 'Security', level: 90, color: '#FB7185' },
  { name: 'Chart.js', category: 'Data & AI', level: 89, color: '#34D399' },
  { name: 'Linux Ops', category: 'DevOps', level: 85, color: '#FBBF24' },
]

/**
 * True WebGL Three.js 3D Tech Constellation with Fibonacci sphere distribution,
 * neural filament connections, drag-to-rotate inertia, and depth-projected labels.
 */
export default function TechConstellation3D() {
  const hostRef = useRef(null)
  const labelRefs = useRef([])
  const [activeNode, setActiveNode] = useState(TECH_NODES[0])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    const getSize = () => ({
      w: host.clientWidth || 340,
      h: host.clientHeight || 340,
    })

    let { w, h } = getSize()
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100)
    camera.position.set(0, 0, 5.4)

    scene.add(new THREE.AmbientLight(0xffffff, 0.7))
    const pLight = new THREE.PointLight(0x38bdf8, 22, 20)
    pLight.position.set(4, 4, 5)
    scene.add(pLight)

    const group = new THREE.Group()
    scene.add(group)

    // Outer translucent geodesic glass sphere
    const shellGeo = new THREE.IcosahedronGeometry(1.72, 2)
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    })
    group.add(new THREE.Mesh(shellGeo, shellMat))

    // Fibonacci sphere positions
    const radius = 1.68
    const nodePositions = TECH_NODES.map((tech, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / TECH_NODES.length)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      )
    })

    // Glowing 3D nodes
    const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16)
    const nodeMeshes = nodePositions.map((pos, idx) => {
      const col = new THREE.Color(TECH_NODES[idx].color)
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 1.2,
        metalness: 0.4,
        roughness: 0.2,
      })
      const mesh = new THREE.Mesh(nodeGeo, mat)
      mesh.position.copy(pos)
      group.add(mesh)
      return mesh
    })

    // Connecting neural filaments between nearby nodes
    const linePoints = []
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.55) {
          linePoints.push(nodePositions[i], nodePositions[j])
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    })
    group.add(new THREE.LineSegments(lineGeo, lineMat))

    // Drag & inertia controls
    let isDragging = false
    let prevX = 0
    let prevY = 0
    let velX = 0.0045
    let velY = 0.0022
    let isVisible = true

    const onPointerDown = (e) => {
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
    }
    const onPointerMove = (e) => {
      if (!isDragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      velX = dx * 0.004
      velY = dy * 0.004
      prevX = e.clientX
      prevY = e.clientY
    }
    const onPointerUp = () => {
      isDragging = false
    }

    host.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    const resizeObserver = new ResizeObserver(() => {
      const size = getSize()
      w = size.w
      h = size.h
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(host)

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    visObserver.observe(host)

    const tempVec = new THREE.Vector3()
    let animId = null

    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!isVisible) return

      group.rotation.y += velX
      group.rotation.x += velY

      if (!isDragging) {
        velX = velX * 0.96 + 0.0042 * 0.04
        velY = velY * 0.96 + 0.0014 * 0.04
      }

      group.updateMatrixWorld()

      // Project 3D nodes onto 2D overlay labels with Z-depth scaling
      nodeMeshes.forEach((mesh, idx) => {
        const el = labelRefs.current[idx]
        if (!el) return
        tempVec.setFromMatrixPosition(mesh.matrixWorld)
        const zDepth = tempVec.z // -1.68 .. +1.68
        tempVec.project(camera)

        const x = (tempVec.x * 0.5 + 0.5) * w
        const y = (-tempVec.y * 0.5 + 0.5) * h
        const normDepth = (zDepth + radius) / (2 * radius) // 0..1
        const scale = 0.72 + normDepth * 0.42
        const opacity = 0.25 + normDepth * 0.75

        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(2)
        el.style.zIndex = String(Math.round(normDepth * 30))
      })

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (animId) cancelAnimationFrame(animId)
      host.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      resizeObserver.disconnect()
      visObserver.disconnect()

      shellGeo.dispose()
      shellMat.dispose()
      nodeGeo.dispose()
      nodeMeshes.forEach((m) => m.material.dispose())
      lineGeo.dispose()
      lineMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="constellation-wrapper">
      <div ref={hostRef} className="constellation-canvas-host">
        <div className="constellation-labels">
          {TECH_NODES.map((tech, idx) => (
            <button
              key={tech.name}
              type="button"
              ref={(el) => { labelRefs.current[idx] = el }}
              className={`constellation-tag ${activeNode?.name === tech.name ? 'active' : ''}`}
              style={{ '--node-color': tech.color }}
              onClick={() => setActiveNode(tech)}
            >
              <span className="constellation-dot" />
              <span>{tech.name}</span>
            </button>
          ))}
        </div>
      </div>

      {activeNode && (
        <div className="constellation-inspector">
          <div className="ci-left">
            <span className="ci-dot" style={{ background: activeNode.color }} />
            <span className="ci-name">{activeNode.name}</span>
            <span className="ci-cat">{activeNode.category}</span>
          </div>
          <div className="ci-right">
            <span className="ci-level">{activeNode.level}%</span>
          </div>
        </div>
      )}
      <div className="constellation-hint">// Drag to orbit 3D WebGL constellation • Click any node</div>
    </div>
  )
}
