'use client'

import { motion } from 'framer-motion'
import { Smartphone, Car, CheckCircle } from 'lucide-react'

const steps = [
  { icon: Smartphone, step: '01', title: 'Book Your Ride', description: 'Send trip details via WhatsApp or use our booking form.' },
  { icon: Car, step: '02', title: 'Driver Arrives', description: 'Verified driver reaches your location on time.' },
  { icon: CheckCircle, step: '03', title: 'Enjoy the Journey', description: 'Relax and enjoy a safe, comfortable ride.' },
]

export default function HowItWorks() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">How It Works</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-flex mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center">
                    <Icon size={28} className="text-yellow-400" />
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-yellow-400 text-black text-xs font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[240px] mx-auto">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
