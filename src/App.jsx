import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedDishes from './components/FeaturedDishes'
import AboutUs from './components/AboutUs'
import Reservation from './components/Reservation'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar />
      <main>
        <Hero />
        <FeaturedDishes />
        <AboutUs />
        <Reservation />
        <Testimonials />
        <Footer />
      </main>
    </div>
  )
}

export default App
