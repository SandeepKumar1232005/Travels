'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  { name: 'Arun Kumar', location: 'Coimbatore', rating: 5, text: 'Very professional service and safe driving. The driver was punctual and the vehicle was spotlessly clean.', initials: 'AK' },
  { name: 'Priya Shankar', location: 'Chennai', rating: 5, text: 'Best airport pickup service in Coimbatore. Our family trip to Ooty was wonderful.', initials: 'PS' },
  { name: 'Suresh Rajan', location: 'Madurai', rating: 5, text: 'Clean vehicle, friendly driver, and super easy WhatsApp booking. Great value for outstation trips.', initials: 'SR' },
  { name: 'Meera Devi', location: 'Trichy', rating: 5, text: 'Booked a Tempo Traveller for our temple trip. Driver knew all the routes well. Will book again!', initials: 'MD' },
  { name: 'Rajesh Krishnan', location: 'Bangalore', rating: 5, text: 'Comfortable ride, fair pricing, and extremely courteous driver for my Coimbatore-Bangalore trip.', initials: 'RK' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => setCurrent((p) => (p + 1) % testimonials.length), [])
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [paused, next])

  return (
    <section id="reviews" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">What Our Customers Say</h2>
        </motion.div>

        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
            >
              <Quote size={24} className="text-yellow-400/30 mx-auto mb-4" />
              <div className="flex justify-center gap-0.5 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-lg mx-auto">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-9 h-9 rounded-full bg-yellow-400/15 flex items-center justify-center text-xs font-bold text-yellow-400">
                  {testimonials[current].initials}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">{testimonials[current].name}</p>
                  <p className="text-xs text-gray-500">{testimonials[current].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center gap-4 mt-6">
            <button onClick={prev} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15 transition-colors" aria-label="Previous">
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-yellow-400' : 'w-1.5 bg-white/20'}`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/15 transition-colors" aria-label="Next">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
