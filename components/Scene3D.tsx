'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import CashFlowParticles from './CashFlowParticles'
import NeuralNetwork from './NeuralNetwork'

export default function Scene3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />

          <NeuralNetwork />
          <CashFlowParticles />
        </Suspense>
      </Canvas>
    </div>
  )
}
