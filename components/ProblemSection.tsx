'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const problems = [
    {
      title: "$2.3M Default",
      description: "Your $48M PE portfolio just issued 4 simultaneous capital calls. Your treasury manager is on vacation. You miss one.",
      impact: "Default fee + GP reputation damage"
    },
    {
      title: "Cash Drag Bleeding",
      description: "You're sitting on $5M in 'dry powder' earning 0.1% because you don't know when the next call hits.",
      impact: "$247K annual opportunity cost"
    },
    {
      title: "Excel Archaeology",
      description: "17 spreadsheets. 9 email threads. 3 portals. Zero confidence in your liquidity forecast.",
      impact: "12 hours/week of manual reconciliation"
    }
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-vault-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The <span className="text-gold">$500K Problem</span> You Don't Know You Have
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ultra-high-net-worth investors lose 6 figures annually to preventable PE liquidity mistakes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative group"
            >
              <div className="bg-vault-darker border border-gold/20 p-8 h-full hover:border-gold/60 transition-all duration-300">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-gold to-transparent" />

                <h3 className="text-2xl font-bold text-gold mb-4">
                  {problem.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {problem.description}
                </p>

                <div className="pt-6 border-t border-gold/20">
                  <p className="text-sm font-semibold text-red-400">
                    ⚠️ {problem.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-gold/10 border border-gold/30 px-8 py-6">
            <p className="text-xl text-gold font-semibold">
              Industry Average: <span className="text-3xl">$487K</span> in preventable losses per $50M PE portfolio annually
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
