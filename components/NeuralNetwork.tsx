'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null)
  const linesRef = useRef<THREE.LineSegments>(null)

  // Create nodes and connections
  const nodes: THREE.Vector3[] = []
  const connections: number[] = []

  const layers = [6, 8, 8, 6]
  const layerSpacing = 2.5

  for (let layer = 0; layer < layers.length; layer++) {
    const nodeCount = layers[layer]
    const ySpacing = 5 / nodeCount

    for (let node = 0; node < nodeCount; node++) {
      const y = (node - nodeCount / 2) * ySpacing
      const x = (layer - layers.length / 2) * layerSpacing
      nodes.push(new THREE.Vector3(x, y, 0))

      // Connect to next layer
      if (layer < layers.length - 1) {
        const nextLayerCount = layers[layer + 1]
        for (let nextNode = 0; nextNode < nextLayerCount; nextNode++) {
          connections.push(nodes.length - 1, nodes.length + nextNode)
        }
      }
    }
  }

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime()
      groupRef.current.rotation.y = Math.sin(time * 0.2) * 0.2
    }

    if (linesRef.current) {
      const material = linesRef.current.material as THREE.LineBasicMaterial
      material.opacity = 0.15 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -2]}>
      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={connections.length}
            array={new Float32Array(
              connections.flatMap((idx) => [nodes[idx].x, nodes[idx].y, nodes[idx].z])
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#D4AF37" transparent opacity={0.2} />
      </lineSegments>

      {/* Nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#D4AF37" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}
