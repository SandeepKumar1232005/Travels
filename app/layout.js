import './globals.css'
import { Playfair_Display, Lora } from 'next/font/google'

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata = {
  title: 'Sandy Travels | Trusted Cab & Travel Partner',
  description: 'Premium cab booking, airport pickup/drop, outstation rides, and driver network services across Tamil Nadu. Book your ride with Sandy Travels today.',
  keywords: 'cab booking, airport pickup, outstation trips, travel service, Tamil Nadu, Coimbatore, driver partner',
  openGraph: {
    title: 'Sandy Travels | Trusted Cab & Travel Partner',
    description: 'Premium cab booking, airport pickup/drop, outstation rides, and driver network services across Tamil Nadu.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lora.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <a href="#services" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  )
}
