'use client'

import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Clock, Star } from 'lucide-react'

const routes = [
  { from: 'Coimbatore', to: 'Ooty', distance: '86 km', duration: '~3 hrs', sedan: '₹2,400', suv: '₹3,800', popular: true },
  { from: 'Coimbatore', to: 'Chennai', distance: '505 km', duration: '~8 hrs', sedan: '₹6,500', suv: '₹9,000', popular: false },
  { from: 'Coimbatore', to: 'Bangalore', distance: '365 km', duration: '~6 hrs', sedan: '₹4,800', suv: '₹7,200', popular: true },
  { from: 'Coimbatore', to: 'Kodaikanal', distance: '170 km', duration: '~4 hrs', sedan: '₹3,200', suv: '₹5,000', popular: false },
  { from: 'Coimbatore', to: 'Munnar', distance: '160 km', duration: '~4.5 hrs', sedan: '₹3,000', suv: '₹4,800', popular: true },
  { from: 'Coimbatore Airport', to: 'City Center', distance: '12 km', duration: '~30 min', sedan: '₹500', suv: '₹800', popular: false },
]

export default function PopularRoutes() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Transparent Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Popular Routes</h2>
          <p className="mt-3 text-gray-500 max-w-md mx-auto text-sm">No hidden charges, no surge pricing.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {routes.map((route, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all duration-300"
            >
              {route.popular && (
                <span className="absolute -top-2.5 right-4 flex items-center gap-1 bg-yellow-400 text-black px-2.5 py-0.5 rounded text-[10px] font-bold">
                  <Star size={8} className="fill-black" /> Popular
                </span>
              )}

              <div className="flex items-center gap-2 mb-3">
                <MapPin size={14} className="text-yellow-400 shrink-0" />
                <span className="text-sm font-medium">{route.from}</span>
                <ArrowRight size={12} className="text-gray-600 shrink-0" />
                <span className="text-sm font-medium text-yellow-400">{route.to}</span>
              </div>

              <div className="flex items-center gap-3 mb-4 text-[11px] text-gray-500">
                <span>{route.distance}</span>
                <span className="flex items-center gap-1"><Clock size={10} />{route.duration}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-0.5">Sedan</p>
                  <p className="text-sm font-bold">{route.sedan}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-0.5">SUV</p>
                  <p className="text-sm font-bold text-yellow-400">{route.suv}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-[11px] mt-6">
          * Estimates for one-way trips. Toll and parking charges extra.
        </p>
      </div>
    </section>
  )
}
