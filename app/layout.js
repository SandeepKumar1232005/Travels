import './globals.css'
import { Inter, Space_Grotesk } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
