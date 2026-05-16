'use client'

import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa'

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Book a Ride', href: '#booking' },
  { label: 'Driver Partners', href: '#partners' },
  { label: 'Reviews', href: '#reviews' },
]

const serviceLinks = [
  'Airport Pickup & Drop',
  'Outstation Trips',
  'Local Cab Service',
  'Corporate Travel',
  'Family Tours',
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="relative border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center font-black text-black text-lg">
                S
              </div>
              <span className="text-xl font-bold">
                Sandy<span className="text-yellow-400">Travels</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted cab and travel partner across Tamil Nadu. Premium rides, professional drivers, 24/7 availability.
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/919999999999" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-green-500 hover:border-green-500 transition-all duration-300" aria-label="WhatsApp">
                <FaWhatsapp size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-500 hover:border-pink-500 transition-all duration-300" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500 hover:border-blue-500 transition-all duration-300" aria-label="Facebook">
                <FaFacebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-5 text-yellow-400">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-5 text-yellow-400">Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service} className="text-gray-400 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-5 text-yellow-400">Contact Us</h3>
            <div className="space-y-4">
              <a href="tel:+919999999999" className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors">
                <Phone size={16} className="text-yellow-400" />
                +91 99999 99999
              </a>
              <a href="mailto:info@sandytravels.com" className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors">
                <Mail size={16} className="text-yellow-400" />
                info@sandytravels.com
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-yellow-400 mt-0.5 shrink-0" />
                Coimbatore, Tamil Nadu, India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 Sandy Travels. All rights reserved.
          </p>
          <button onClick={scrollToTop} className="w-10 h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center hover:scale-110 transition-transform" aria-label="Scroll to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
