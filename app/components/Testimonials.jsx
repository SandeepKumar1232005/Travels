'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Arun Kumar',
    location: 'Coimbatore',
    rating: 5,
    text: 'Very professional service and safe driving. The driver was punctual and the vehicle was spotlessly clean. Highly recommend!',
    initials: 'AK',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Priya Shankar',
    location: 'Chennai',
    rating: 5,
    text: 'Best airport pickup service in Coimbatore. Used Sandy Travels for our family trip to Ooty and the experience was wonderful.',
    initials: 'PS',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Suresh Rajan',
    location: 'Madurai',
    rating: 5,
    text: 'Clean vehicle and very friendly driver. The WhatsApp booking process was super easy. Great value for money on outstation trips.',
    initials: 'SR',
    gradient: 'from-emerald-500 to-teal-500',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-40 px-6 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <span className="text-yellow-400 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">What Our Customers Say</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">Real reviews from real customers who trust Sandy Travels.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-yellow-400/20 transition-all duration-500">
              <Quote size={32} className="text-yellow-400/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed mb-6 text-sm">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-bold`}>{t.initials}</div>
                <div>
                  <h4 className="font-semibold text-sm">{t.name}</h4>
                  <p className="text-gray-500 text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
