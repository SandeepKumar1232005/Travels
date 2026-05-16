'use client'

import { motion } from 'framer-motion'
import { Plane, MapPinned, Car, Building2, Users, Clock } from 'lucide-react'

const services = [
  {
    title: 'Airport Pickup & Drop',
    description: 'Punctual, comfortable rides to and from all major airports in Tamil Nadu.',
    icon: Plane,
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
    borderHover: 'hover:border-blue-400/50',
  },
  {
    title: 'Outstation Trips',
    description: 'Long-distance travel with experienced drivers. Comfortable and safe.',
    icon: MapPinned,
    gradient: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-400',
    borderHover: 'hover:border-emerald-400/50',
  },
  {
    title: 'Local Cab Service',
    description: 'Quick and affordable local rides for daily commuting and errands.',
    icon: Car,
    gradient: 'from-yellow-500/20 to-amber-500/20',
    iconColor: 'text-yellow-400',
    borderHover: 'hover:border-yellow-400/50',
  },
  {
    title: 'Corporate Travel',
    description: 'Dedicated fleet and billing solutions for corporate clients.',
    icon: Building2,
    gradient: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
    borderHover: 'hover:border-purple-400/50',
  },
  {
    title: 'Family Tours',
    description: 'Spacious vehicles with experienced drivers for family vacations.',
    icon: Users,
    gradient: 'from-rose-500/20 to-orange-500/20',
    iconColor: 'text-rose-400',
    borderHover: 'hover:border-rose-400/50',
  },
  {
    title: '24/7 Availability',
    description: 'Round-the-clock booking and support via WhatsApp and phone.',
    icon: Clock,
    gradient: 'from-indigo-500/20 to-violet-500/20',
    iconColor: 'text-indigo-400',
    borderHover: 'hover:border-indigo-400/50',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-40 px-6">
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <span className="text-yellow-400 text-sm font-semibold uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Our Premium Services
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
            From quick local rides to premium outstation travel — we&apos;ve got every journey covered.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.06] ${service.borderHover} transition-all duration-500 cursor-default overflow-hidden`}
              >
                {/* Gradient Blob on Hover */}
                <div
                  className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5`}>
                    <Icon size={28} className={service.iconColor} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
