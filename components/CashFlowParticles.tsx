'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function CashFlowParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 5000

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Create flowing paths through space
      const t = (i / count) * Math.PI * 2
      const radius = 4 + Math.random() * 3
      positions[i3] = Math.cos(t) * radius + (Math.random() - 0.5) * 2
      positions[i3 + 1] = (Math.random() - 0.5) * 8
      positions[i3 + 2] = Math.sin(t) * radius + (Math.random() - 0.5) * 2

      // Gold gradient colors
      const goldBase = 0.8 + Math.random() * 0.2
      colors[i3] = goldBase      // R
      colors[i3 + 1] = goldBase * 0.7  // G
      colors[i3 + 2] = goldBase * 0.2  // B
    }

    return { positions, colors }
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return

    const time = state.clock.getElapsedTime()

    // Rotate the entire particle system
    pointsRef.current.rotation.y = time * 0.05
    pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.1

    // Animate individual particles
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const y = positions[i3 + 1]

      // Flow upward and reset
      positions[i3 + 1] = y > 4 ? -4 : y + 0.01

      // Add wave motion
      positions[i3] += Math.sin(time + i * 0.01) * 0.002
      positions[i3 + 2] += Math.cos(time + i * 0.01) * 0.002
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particlesPosition.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
