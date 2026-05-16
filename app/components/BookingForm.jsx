'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MapPin, Navigation, User, Phone, Calendar, MessageSquare } from 'lucide-react'

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    pickup: '',
    destination: '',
    phone: '',
    date: '',
    tripType: 'one-way',
  })

  const [focused, setFocused] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `🚕 *New Booking Request*%0A%0A👤 Name: ${form.name}%0A📍 Pickup: ${form.pickup}%0A🏁 Destination: ${form.destination}%0A📞 Phone: ${form.phone}%0A📅 Date: ${form.date}%0A🔄 Trip: ${form.tripType}`

    window.open(`https://wa.me/919999999999?text=${message}`)
  }

  const inputClasses = (fieldName) =>
    `w-full pl-12 pr-4 py-4 rounded-2xl bg-white/[0.03] border transition-all duration-300 text-white placeholder-gray-500 outline-none ${
      focused === fieldName
        ? 'border-yellow-400/60 bg-yellow-400/5 shadow-lg shadow-yellow-400/5'
        : 'border-white/10 hover:border-white/20'
    }`

  return (
    <section id="booking" className="relative py-40 px-6">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-white/[0.03] border border-white/10 rounded-[2rem] p-10 md:p-16 backdrop-blur-sm"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-yellow-400 text-sm font-semibold uppercase tracking-widest">
              Easy Booking
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Book Your Ride
            </h2>
            <p className="mt-3 text-gray-400">
              Fill in the details and we&apos;ll connect with you on WhatsApp instantly.
            </p>
          </div>

          {/* Trip Type Selector */}
          <div className="flex gap-6 mb-12 bg-white/[0.03] rounded-2xl p-1.5 border border-white/10">
            {['one-way', 'round-trip', 'rental'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setForm({ ...form, tripType: type })}
                className={`flex-1 py-4 rounded-xl text-sm font-semibold capitalize transition-all duration-300 ${
                  form.tripType === type
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {type.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Form */}
          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="relative">
              <User size={20} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focused === 'name' ? 'text-yellow-400' : 'text-gray-500'}`} />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                required
                className={inputClasses('name')}
                id="booking-name"
              />
            </div>

            {/* Pickup & Destination Row */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <MapPin size={20} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focused === 'pickup' ? 'text-yellow-400' : 'text-gray-500'}`} />
                <input
                  type="text"
                  name="pickup"
                  placeholder="Pickup Location"
                  value={form.pickup}
                  onChange={handleChange}
                  onFocus={() => setFocused('pickup')}
                  onBlur={() => setFocused(null)}
                  required
                  className={inputClasses('pickup')}
                  id="booking-pickup"
                />
              </div>
              <div className="relative">
                <Navigation size={20} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focused === 'destination' ? 'text-yellow-400' : 'text-gray-500'}`} />
                <input
                  type="text"
                  name="destination"
                  placeholder="Destination"
                  value={form.destination}
                  onChange={handleChange}
                  onFocus={() => setFocused('destination')}
                  onBlur={() => setFocused(null)}
                  required
                  className={inputClasses('destination')}
                  id="booking-destination"
                />
              </div>
            </div>

            {/* Phone & Date Row */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <Phone size={20} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focused === 'phone' ? 'text-yellow-400' : 'text-gray-500'}`} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => setFocused('phone')}
                  onBlur={() => setFocused(null)}
                  required
                  className={inputClasses('phone')}
                  id="booking-phone"
                />
              </div>
              <div className="relative">
                <Calendar size={20} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focused === 'date' ? 'text-yellow-400' : 'text-gray-500'}`} />
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  onFocus={() => setFocused('date')}
                  onBlur={() => setFocused(null)}
                  className={inputClasses('date')}
                  id="booking-date"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="booking-submit"
              className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-yellow-400/20 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 text-lg"
            >
              <MessageSquare size={22} />
              Send Booking via WhatsApp
              <Send size={18} />
            </button>
          </form>

          {/* Trust Note */}
          <p className="text-center text-gray-500 text-xs mt-6">
            🔒 Your information is secure and only used for booking purposes.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
