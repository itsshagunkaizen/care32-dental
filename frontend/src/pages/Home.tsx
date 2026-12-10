import GoogleReviews from '../components/sections/GoogleReviews'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import Hero from '../components/sections/Hero'
import Doctor from '../components/sections/Doctor'
import Treatments from '../components/sections/Treatments'
import ClinicGallery from '../components/sections/ClinicGallery'
import Appointment from '../components/sections/Appointment'
import FAQ from '../components/sections/FAQ'
import Contact from '../components/sections/Contact'

import FloatingActions from '../components/ui/FloatingActions'

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Doctor />
        <Treatments />
        <ClinicGallery />
        <Appointment />
        <FAQ />
        <GoogleReviews />
      <Contact />
      </main>

      <Footer />

      <FloatingActions />
    </>
  )
}

