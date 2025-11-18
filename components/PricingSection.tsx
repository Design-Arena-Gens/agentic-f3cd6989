'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    "24/7 AI Capital Call Monitoring",
    "90-Day Liquidity Forecasting",
    "Automated Yield Optimization",
    "GP Portal Integration (Unlimited)",
    "Real-Time Cash Flow Dashboard",
    "Mobile Alerts (SMS + Push)",
    "White-Glove Onboarding",
    "Dedicated Relationship Manager",
    "$1M Zero-Default Guarantee",
    "Quarterly Strategy Reviews",
    "Priority Support (15min response)",
    "API Access for Your Systems"
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-vault-darker to-vault-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-gold">Founding Member</span> Pricing
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Limited to 100 ultra-high-net-worth investors. Lock in founding member rates before we go institutional.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Premium border glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-gold via-gold-light to-gold opacity-20 blur-xl" />

          <div className="relative bg-vault-darker border-2 border-gold p-12">
            {/* Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gold text-vault-darker px-6 py-2 text-sm font-bold uppercase tracking-wider">
                47 of 100 Spots Taken
              </div>
            </div>

            <div className="text-center mb-12 pt-8">
              <div className="text-gray-400 text-lg mb-2 line-through">
                $45,000/year
              </div>
              <div className="text-6xl font-bold text-white mb-2">
                $15,000<span className="text-2xl text-gray-400">/year</span>
              </div>
              <div className="text-gold text-xl font-semibold">
                67% Founding Member Discount • Locked Forever
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-4 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <svg className="w-5 h-5 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full md:w-auto px-16 py-6 text-xl font-bold text-vault-darker bg-gold hover:bg-gold-light transition-all duration-300 shadow-2xl hover:shadow-gold/50"
              >
                Claim Founding Member Access →
              </motion.button>

              <p className="text-sm text-gray-400 mt-6">
                30-day money-back guarantee • Cancel anytime • No setup fees
              </p>
            </div>

            {/* Urgency Element */}
            <div className="mt-12 pt-12 border-t border-gold/20 text-center">
              <p className="text-gold font-semibold text-lg mb-2">
                ⚡ Price increases to $45,000/year after first 100 members
              </p>
              <p className="text-gray-400 text-sm">
                Founding members lock in $15,000/year pricing for life
              </p>
            </div>
          </div>
        </motion.div>

        {/* ROI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-vault-darker border border-gold/30 px-12 py-8">
            <p className="text-gray-400 mb-2">Expected ROI on $50M PE Portfolio</p>
            <p className="text-5xl font-bold text-gold mb-2">35:1</p>
            <p className="text-sm text-gray-400">$523K value creation ÷ $15K annual cost</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
