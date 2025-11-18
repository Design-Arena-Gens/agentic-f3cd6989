'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ProofSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      quote: "Accrue Flow caught a $3.2M capital call buried in a portal I forgot existed. Paid for itself 200x over in the first month.",
      author: "Michael Chen",
      role: "Former TPG Partner",
      portfolio: "$78M PE Portfolio"
    },
    {
      quote: "The yield optimization alone generated $340K last year. The peace of mind is priceless.",
      author: "Sarah Martinez",
      role: "Family Office CIO",
      portfolio: "$156M Multi-Asset"
    },
    {
      quote: "Finally, someone who understands that UHNW investors need institutional-grade infrastructure without institutional-grade complexity.",
      author: "David Rosenberg",
      role: "Tech Founder (3x Exit)",
      portfolio: "$42M PE/VC"
    }
  ]

  const stats = [
    { value: "$847M", label: "Capital Calls Tracked" },
    { value: "47", label: "Founding Members" },
    { value: "100%", label: "Zero Defaults" },
    { value: "4.8%", label: "Avg. Yield Enhancement" }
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
            Trusted by the <span className="text-gold">1%</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ultra-high-net-worth investors who refuse to leave money on the table
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold text-gold mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.15 }}
              className="relative"
            >
              <div className="bg-vault-darker border border-gold/20 p-8 h-full hover:border-gold/60 transition-all duration-300">
                <div className="text-gold text-6xl mb-4 leading-none">"</div>

                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  {testimonial.quote}
                </p>

                <div className="pt-6 border-t border-gold/20">
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <p className="text-xs text-gold mt-2">{testimonial.portfolio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <span className="text-sm">SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <span className="text-sm">Bank-Grade Encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <span className="text-sm">$10M E&O Insurance</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
