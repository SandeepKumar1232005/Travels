import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Fleet from './components/Fleet'
import BookingForm from './components/BookingForm'
import DriverPartners from './components/DriverPartners'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Fleet />
      <BookingForm />
      <DriverPartners />
      <Testimonials />
      <Footer />
    </main>
  )
}
