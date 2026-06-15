'use client'

import { motion } from 'framer-motion'
import { Users, Fuel, Settings, Star } from 'lucide-react'

const cars = [
  {
    name: 'Toyota Etios', type: 'Sedan', seats: '4 Seats', fuel: 'Diesel',
    transmission: 'Manual', rating: '4.8', price: 'From ₹12/km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Toyota_Etios_Sedan_Brazil.jpg/800px-Toyota_Etios_Sedan_Brazil.jpg',
    features: ['AC', 'Music System', 'GPS Tracking'],
  },
  {
    name: 'Toyota Innova', type: 'SUV', seats: '7 Seats', fuel: 'Diesel',
    transmission: 'Manual', rating: '4.9', price: 'From ₹16/km',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Innova_Crysta_2.4_Z_front_right.jpg?width=800',
    features: ['AC', 'Captain Seats', 'Luggage Space'],
  },
  {
    name: 'Swift Dzire', type: 'Compact Sedan', seats: '4 Seats', fuel: 'Petrol',
    transmission: 'Manual', rating: '4.7', price: 'From ₹10/km',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Suzuki_Dzire_1.2_GL%2B_2019.jpg?width=800',
    features: ['AC', 'Fuel Efficient', 'Compact'],
  },
  {
    name: 'Tempo Traveller', type: 'Mini Bus', seats: '12 Seats', fuel: 'Diesel',
    transmission: 'Manual', rating: '4.6', price: 'From ₹22/km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Force_Traveller_in_India.jpg/800px-Force_Traveller_in_India.jpg',
    features: ['AC', 'Push-back Seats', 'Group Travel'],
  },
]

export default function Fleet() {
  return (
    <section id="fleet" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Our Fleet</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Choose Your Ride</h2>
          <p className="mt-3 text-gray-500 max-w-md mx-auto text-sm">
            Well-maintained vehicles driven by experienced professionals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {cars.map((car, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-3 right-3 bg-yellow-400 text-black px-3 py-1 rounded-lg text-xs font-bold">
                  {car.price}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-sm">
                  <Star size={13} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-medium">{car.rating}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold">{car.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{car.type}</p>

                <div className="flex gap-4 mt-3 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Users size={13} className="text-yellow-400" />{car.seats}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Fuel size={13} className="text-yellow-400" />{car.fuel}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Settings size={13} className="text-yellow-400" />{car.transmission}
                  </div>
                </div>

                <div className="flex gap-1.5 flex-wrap mb-4">
                  {car.features.map((f) => (
                    <span key={f} className="text-[11px] bg-white/10 border border-white/10 rounded-md px-2.5 py-0.5 text-gray-400">
                      {f}
                    </span>
                  ))}
                </div>

                <a
                  href="#booking"
                  className="block w-full text-center bg-white/5 border border-white/15 py-2.5 rounded-lg text-sm font-medium hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-200"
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
