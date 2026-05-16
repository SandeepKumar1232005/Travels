'use client'

import { motion } from 'framer-motion'
import { Users, Fuel, Settings, Star } from 'lucide-react'

const cars = [
  {
    name: 'Toyota Etios',
    type: 'Sedan',
    seats: '4 Seats',
    fuel: 'Diesel',
    transmission: 'Manual',
    rating: '4.8',
    price: 'From ₹12/km',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    features: ['AC', 'Music System', 'GPS Tracking'],
  },
  {
    name: 'Toyota Innova',
    type: 'SUV',
    seats: '7 Seats',
    fuel: 'Diesel',
    transmission: 'Manual',
    rating: '4.9',
    price: 'From ₹16/km',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80',
    features: ['AC', 'Captain Seats', 'Luggage Space'],
  },
  {
    name: 'Swift Dzire',
    type: 'Compact Sedan',
    seats: '4 Seats',
    fuel: 'Petrol',
    transmission: 'Manual',
    rating: '4.7',
    price: 'From ₹10/km',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80',
    features: ['AC', 'Fuel Efficient', 'Compact'],
  },
  {
    name: 'Tempo Traveller',
    type: 'Mini Bus',
    seats: '12 Seats',
    fuel: 'Diesel',
    transmission: 'Manual',
    rating: '4.6',
    price: 'From ₹22/km',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
    features: ['AC', 'Push-back Seats', 'Group Travel'],
  },
]

export default function Fleet() {
  return (
    <section id="fleet" className="relative py-40 px-6">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent pointer-events-none" />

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
            Our Fleet
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Choose Your Ride
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
            Well-maintained vehicles driven by experienced professionals for every type of journey.
          </p>
        </motion.div>

        {/* Vehicle Cards */}
        <div className="grid md:grid-cols-2 gap-12">
          {cars.map((car, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden hover:border-yellow-400/30 transition-all duration-500"
            >
              {/* Car Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-yellow-400/90 text-black px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-sm">
                  {car.price}
                </div>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-semibold">{car.rating}</span>
                </div>
              </div>

              {/* Car Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{car.name}</h3>
                    <p className="text-gray-400 text-sm mt-1">{car.type}</p>
                  </div>
                </div>

                {/* Specs */}
                <div className="flex gap-4 mb-5">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Users size={16} className="text-yellow-400" />
                    {car.seats}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Fuel size={16} className="text-yellow-400" />
                    {car.fuel}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Settings size={16} className="text-yellow-400" />
                    {car.transmission}
                  </div>
                </div>

                {/* Features */}
                <div className="flex gap-2 flex-wrap">
                  {car.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-gray-400"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Book Button */}
                <a
                  href="#booking"
                  className="mt-6 block w-full text-center bg-white/5 border border-white/10 py-3 rounded-xl font-semibold hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300"
                >
                  Book This Vehicle
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
