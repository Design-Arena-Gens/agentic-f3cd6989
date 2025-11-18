'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function SolutionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      title: "Capital Call Interception",
      description: "AI monitors every GP portal, email, and document repository 24/7. Extracts call dates, amounts, and wire instructions in real-time.",
      metric: "100% capture rate",
      icon: "🎯"
    },
    {
      title: "90-Day Liquidity Forecast",
      description: "Machine learning models predict your exact cash needs using historical call patterns, GP deployment rates, and fund vintage curves.",
      metric: "±2.3% accuracy",
      icon: "📊"
    },
    {
      title: "Yield Optimization Engine",
      description: "Automatically allocates excess cash to T-bills, money market funds, or overnight repos based on your liquidity timeline.",
      metric: "+4.8% yield vs. cash",
      icon: "⚡"
    },
    {
      title: "Zero-Default Guarantee",
      description: "We monitor your accounts. If you miss a capital call due to our system failure, we cover the default penalty up to $1M.",
      metric: "$1M liability coverage",
      icon: "🛡️"
    }
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-vault-dark to-vault-darker">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The <span className="text-gold">Accrue Flow</span> System
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Military-grade AI meets Swiss bank precision. Your PE liquidity, finally under control.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="relative group"
            >
              <div className="bg-vault-darker border-2 border-gold/20 p-10 h-full hover:border-gold transition-all duration-300 hover:shadow-2xl hover:shadow-gold/20">
                <div className="text-5xl mb-6">{feature.icon}</div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                <div className="pt-6 border-t border-gold/30">
                  <p className="text-lg font-bold text-gold">
                    {feature.metric}
                  </p>
                </div>

                {/* Hover effect corner */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] border-t-gold border-r-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-gold/20 to-gold/5 border-2 border-gold px-12 py-8">
            <p className="text-2xl text-white font-light mb-2">Average First-Year Value Creation</p>
            <p className="text-6xl font-bold text-gold">$523,000</p>
            <p className="text-sm text-gray-400 mt-4">Based on 47 founding member portfolios ($20M-$200M AUM)</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
