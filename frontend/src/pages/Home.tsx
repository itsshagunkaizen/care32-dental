import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import Treatments from '../components/sections/Treatments'
import ClinicGallery from '../components/sections/ClinicGallery'
import GoogleReviews from '../components/sections/GoogleReviews'
import Contact from '../components/sections/Contact'
import FloatingActions from '../components/ui/FloatingActions'

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <ClinicGallery />
        <Treatments />
        <GoogleReviews />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
    </>
  )
}