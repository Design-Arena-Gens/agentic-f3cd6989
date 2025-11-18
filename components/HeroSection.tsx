'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false })

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-vault-darker">
      {/* 3D Background */}
      <Scene3D />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-white tracking-tight leading-[1.1]">
            Your Private Equity<br />Cash Flow.{' '}
            <span className="text-gold">Visualized.</span><br />
            <span className="text-gold">Guaranteed.</span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto font-light leading-relaxed">
            AI that watches your capital calls 24/7. Forecasts cash needs 90 days out.<br />
            Guarantees zero defaults.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 text-xl font-semibold text-vault-darker bg-gold hover:bg-gold-light transition-all duration-300 rounded-none shadow-2xl hover:shadow-gold/50"
          >
            See Your Capital Stack Now →
          </motion.button>

          <p className="mt-8 text-sm text-gray-400">
            90-second audit · No login required · $500K+ hidden yield revealed
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-gold rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-vault-darker pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-vault-darker/40 via-transparent to-vault-darker/40 pointer-events-none" />
    </section>
  )
}
