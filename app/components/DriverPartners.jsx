'use client'

import { motion } from 'framer-motion'
import { Car, TrendingUp, Handshake, ArrowRight } from 'lucide-react'

const benefits = [
  { icon: Car, title: 'Attach Your Vehicle', description: 'Register your car and start earning from day one.' },
  { icon: TrendingUp, title: 'Regular Bookings', description: 'Get consistent rides through our network.' },
  { icon: Handshake, title: 'Fair Earnings', description: 'Transparent pricing with timely payments.' },
]

export default function DriverPartners() {
  return (
    <section id="partners" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-3xl p-8 md:p-14">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-black/50 text-xs font-semibold uppercase tracking-widest">Grow With Us</span>
              <h2 className="text-3xl md:text-4xl font-black text-black mt-2 leading-tight">
                Become a Driver Partner
              </h2>
              <p className="mt-4 text-black/60 text-sm leading-relaxed">
                Join our growing network. Attach your vehicle and get regular bookings with fair earnings.
              </p>
              <a
                href="https://wa.me/919999999999?text=I%20want%20to%20join%20as%20a%20driver%20partner"
                id="join-driver-network"
                className="mt-6 inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-gray-900 transition-colors duration-200"
              >
                Join Our Network
                <ArrowRight size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              {benefits.map((b, i) => {
                const Icon = b.icon
                return (
                  <div key={i} className="flex gap-4 bg-black/10 rounded-xl p-4">
                    <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-yellow-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-black">{b.title}</h3>
                      <p className="text-black/50 text-xs mt-0.5">{b.description}</p>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
