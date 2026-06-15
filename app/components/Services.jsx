'use client'

import { motion } from 'framer-motion'
import { Plane, MapPinned, Car, Building2, Users, Clock } from 'lucide-react'

const services = [
  { title: 'Airport Pickup & Drop', description: 'Punctual rides to and from all major airports.', icon: Plane },
  { title: 'Outstation Trips', description: 'Long-distance travel with experienced drivers.', icon: MapPinned },
  { title: 'Local Cab Service', description: 'Quick and affordable local rides.', icon: Car },
  { title: 'Corporate Travel', description: 'Dedicated fleet and billing for businesses.', icon: Building2 },
  { title: 'Family Tours', description: 'Spacious vehicles for family vacations.', icon: Users },
  { title: '24/7 Availability', description: 'Round-the-clock booking and support.', icon: Clock },
]

export default function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Our Services</h2>
          <p className="mt-3 text-gray-500 max-w-md mx-auto text-sm">
            From quick local rides to premium outstation travel — we&apos;ve got every journey covered.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-yellow-400/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-yellow-400" />
                </div>
                <h3 className="text-base font-semibold mb-1.5">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
