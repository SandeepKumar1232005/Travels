'use client'

import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Shield, Clock } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const start = Date.now()
    const timer = setInterval(() => {
      const p = Math.min((Date.now() - start) / duration, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target))
      if (p >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, ref }
}

const stats = [
  { icon: MapPin, value: 50, suffix: '+', label: 'Cities Covered' },
  { icon: Shield, value: 10, suffix: 'K+', label: 'Safe Rides' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Available' },
]

function AnimatedStat({ stat }) {
  const Icon = stat.icon
  const { count, ref } = useCountUp(stat.value)

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center">
        <Icon size={20} className="text-yellow-400" />
      </div>
      <div>
        <p className="text-2xl font-bold tabular-nums">{count}{stat.suffix}</p>
        <p className="text-xs text-gray-500">{stat.label}</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 bg-black/75" />
      <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-yellow-400/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
          <span className="text-yellow-400 text-xs font-medium tracking-wide">
            Trusted Travel Partner Since 2015
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.1] tracking-tight"
        >
          Your Trusted
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">
            Travel Partner
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-base md:text-lg text-gray-400 max-w-lg mx-auto leading-relaxed"
        >
          Premium airport pickups, outstation trips, family tours, and a
          trusted driver network — all across Tamil Nadu.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex justify-center gap-3 flex-wrap"
        >
          <a
            href="https://wa.me/919999999999"
            id="hero-book-whatsapp"
            className="bg-yellow-400 text-black px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-yellow-300 transition-colors duration-200 flex items-center gap-2"
          >
            Book on WhatsApp
            <ArrowRight size={16} />
          </a>
          <a
            href="#services"
            id="hero-explore-services"
            className="border border-white/25 px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition-colors duration-200 flex items-center gap-2"
          >
            Explore Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 flex justify-center gap-10 md:gap-14 flex-wrap"
        >
          {stats.map((stat) => <AnimatedStat key={stat.label} stat={stat} />)}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  )
}
