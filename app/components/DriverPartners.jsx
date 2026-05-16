'use client'

import { motion } from 'framer-motion'
import { Car, TrendingUp, Handshake, ArrowRight } from 'lucide-react'

const benefits = [
  {
    icon: Car,
    title: 'Attach Your Vehicle',
    description: 'Register your car or van and start earning from day one.',
  },
  {
    icon: TrendingUp,
    title: 'Regular Bookings',
    description: 'Get consistent customer rides through our network.',
  },
  {
    icon: Handshake,
    title: 'Fair Earnings',
    description: 'Transparent pricing with timely payments to all partners.',
  },
]

export default function DriverPartners() {
  return (
    <section id="partners" className="relative py-40 px-6 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-500" />

      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 border-2 border-black rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-2 border-black rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 border-2 border-black rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-black/60 text-sm font-semibold uppercase tracking-widest">
              Grow With Us
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-black mt-3 leading-tight">
              Become a Driver Partner
            </h2>
            <p className="mt-5 text-black/70 text-lg leading-relaxed">
              Join our growing network of professional drivers. Attach your vehicle
              and get regular customer bookings with fair earnings and support.
            </p>

            <a
              href="https://wa.me/919999999999?text=I%20want%20to%20join%20as%20a%20driver%20partner"
              id="join-driver-network"
              className="mt-8 inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-900 hover:scale-105 transition-all duration-300 shadow-xl shadow-black/20 group"
            >
              Join Our Network
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Right - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.15 }}
                  className="flex gap-5 bg-black/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-black/20 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center shrink-0">
                    <Icon size={24} className="text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black">
                      {benefit.title}
                    </h3>
                    <p className="text-black/60 mt-1">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
