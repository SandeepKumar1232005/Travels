'use client'

import { Phone, Mail, MapPin } from 'lucide-react'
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
  return (
    <footer id="contact" className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-400 flex items-center justify-center font-black text-black text-sm">S</div>
              <span className="text-base font-bold">Sandy<span className="text-yellow-400">Travels</span></span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed mb-5">Your trusted cab and travel partner across Tamil Nadu.</p>
            <div className="flex gap-2">
              <a href="https://wa.me/919999999999" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all duration-200" aria-label="WhatsApp"><FaWhatsapp size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:bg-pink-500 hover:text-white transition-all duration-200" aria-label="Instagram"><FaInstagram size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:bg-blue-500 hover:text-white transition-all duration-200" aria-label="Facebook"><FaFacebook size={14} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4 text-yellow-400">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-500 text-xs hover:text-white transition-colors duration-200">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4 text-yellow-400">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (<li key={s} className="text-gray-500 text-xs">{s}</li>))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4 text-yellow-400">Contact</h3>
            <div className="space-y-3">
              <a href="tel:+919999999999" className="flex items-center gap-2 text-gray-500 text-xs hover:text-white transition-colors">
                <Phone size={13} className="text-yellow-400" />+91 99999 99999
              </a>
              <a href="mailto:info@sandytravels.com" className="flex items-center gap-2 text-gray-500 text-xs hover:text-white transition-colors">
                <Mail size={13} className="text-yellow-400" />info@sandytravels.com
              </a>
              <div className="flex items-start gap-2 text-gray-500 text-xs">
                <MapPin size={13} className="text-yellow-400 mt-0.5 shrink-0" />Coimbatore, Tamil Nadu, India
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-gray-600 text-xs">© 2026 Sandy Travels. All rights reserved.</p>
          <p className="text-gray-700 text-[11px]">Designed with ❤️ in Coimbatore</p>
        </div>
      </div>
    </footer>
  )
}
