import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/** Noyau en fil de fer entouré d'un nuage de particules qui suit le pointeur. */
function Core() {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)

  const points = useMemo(() => {
    const n = 2200
    const pos = new Float32Array(n * 3)
    const col = new Float32Array(n * 3)
    const a = new THREE.Color('#f5b83d')
    const b = new THREE.Color('#ff5d3d')
    const c = new THREE.Color('#7aa2ff')
    for (let i = 0; i < n; i++) {
      // Coquille sphérique épaisse, densité plus forte près du noyau
      const r = 2.2 + Math.pow(Math.random(), 2.2) * 3.2
      const t = Math.random() * Math.PI * 2
      const p = Math.acos(2 * Math.random() - 1)
      pos.set([r * Math.sin(p) * Math.cos(t), r * Math.cos(p) * 0.75, r * Math.sin(p) * Math.sin(t)], i * 3)
      const m = Math.random()
      const k = m < 0.5 ? a.clone().lerp(b, m * 2) : b.clone().lerp(c, (m - 0.5) * 2)
      col.set([k.r, k.g, k.b], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [])

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    g.rotation.y += dt * 0.08
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.35, 0.04)
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.25, 0.04)
    if (inner.current) {
      inner.current.rotation.x -= dt * 0.25
      inner.current.rotation.y += dt * 0.18
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04
      inner.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={group}>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#f5b83d" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[1.9, 0]} />
        <meshBasicMaterial color="#ff5d3d" wireframe transparent opacity={0.18} />
      </mesh>
      <points geometry={points}>
        <pointsMaterial size={0.028} vertexColors transparent opacity={0.85} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  )
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
      <Core />
    </Canvas>
  )
}
