import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Services from './components/Services'
import Fleet from './components/Fleet'
import PopularRoutes from './components/PopularRoutes'
import BookingForm from './components/BookingForm'
import DriverPartners from './components/DriverPartners'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'
import ScrollProgress from './components/ScrollProgress'
import FloatingBackToTop from './components/FloatingBackToTop'

export default function Home() {
  return (
    <main className="bg-black text-white">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <HowItWorks />
      <Services />
      <Fleet />
      <PopularRoutes />
      <BookingForm />
      <DriverPartners />
      <Testimonials />
      <Footer />
      <WhatsAppFAB />
      <FloatingBackToTop />
    </main>
  )
}
