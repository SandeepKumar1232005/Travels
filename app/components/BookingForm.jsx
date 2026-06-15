'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MapPin, Navigation, User, Phone, Calendar, MessageSquare, CheckCircle, X } from 'lucide-react'

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '', pickup: '', destination: '', phone: '', date: '', tripType: 'one-way',
  })
  const [focused, setFocused] = useState(null)
  const [showToast, setShowToast] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = `🚕 *New Booking Request*%0A%0A👤 Name: ${form.name}%0A📍 Pickup: ${form.pickup}%0A🏁 Destination: ${form.destination}%0A📞 Phone: ${form.phone}%0A📅 Date: ${form.date}%0A🔄 Trip: ${form.tripType}`
    window.open(`https://wa.me/919999999999?text=${message}`)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 4000)
    setForm({ name: '', pickup: '', destination: '', phone: '', date: '', tripType: 'one-way' })
  }

  const inputClass = (field) =>
    `w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border text-sm text-white placeholder-gray-500 outline-none transition-all duration-200 ${
      focused === field
        ? 'border-yellow-400/50 bg-yellow-400/5'
        : 'border-white/15 hover:border-white/25'
    }`

  return (
    <section id="booking" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-7 md:p-10"
        >
          <div className="text-center mb-8">
            <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Easy Booking</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Book Your Ride</h2>
            <p className="mt-2 text-gray-500 text-sm">Fill in details and we&apos;ll connect on WhatsApp.</p>
          </div>

          {/* Trip Type */}
          <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 border border-white/10">
            {['one-way', 'round-trip', 'rental'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setForm({ ...form, tripType: type })}
                className={`flex-1 py-2.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                  form.tripType === type
                    ? 'bg-yellow-400 text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {type.replace('-', ' ')}
              </button>
            ))}
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <InputField icon={User} name="name" placeholder="Your Name" value={form.name} onChange={handleChange} focused={focused} setFocused={setFocused} inputClass={inputClass} required />

            <div className="grid md:grid-cols-2 gap-4">
              <InputField icon={MapPin} name="pickup" placeholder="Pickup Location" value={form.pickup} onChange={handleChange} focused={focused} setFocused={setFocused} inputClass={inputClass} required />
              <InputField icon={Navigation} name="destination" placeholder="Destination" value={form.destination} onChange={handleChange} focused={focused} setFocused={setFocused} inputClass={inputClass} required />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <InputField icon={Phone} name="phone" placeholder="Phone Number" type="tel" value={form.phone} onChange={handleChange} focused={focused} setFocused={setFocused} inputClass={inputClass} required />
              <InputField icon={Calendar} name="date" type="date" value={form.date} onChange={handleChange} focused={focused} setFocused={setFocused} inputClass={inputClass} />
            </div>

            <button
              type="submit"
              id="booking-submit"
              className="w-full bg-yellow-400 text-black font-bold py-3.5 rounded-xl hover:bg-yellow-300 transition-colors duration-200 flex items-center justify-center gap-2 text-sm mt-2"
            >
              <MessageSquare size={18} />
              Send Booking via WhatsApp
            </button>
          </form>

          <p className="text-center text-gray-600 text-[11px] mt-5">
            🔒 Your information is only used for booking purposes.
          </p>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 text-sm"
          >
            <CheckCircle size={18} />
            <span className="font-medium">Booking sent! We&apos;ll confirm on WhatsApp.</span>
            <button onClick={() => setShowToast(false)} className="text-white/60 hover:text-white ml-1"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function InputField({ icon: Icon, name, placeholder, type = 'text', value, onChange, focused, setFocused, inputClass, required }) {
  return (
    <div className="relative">
      <Icon size={16} className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focused === name ? 'text-yellow-400' : 'text-gray-500'}`} />
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(name)}
        onBlur={() => setFocused(null)}
        required={required}
        className={inputClass(name)}
        id={`booking-${name}`}
      />
    </div>
  )
}
