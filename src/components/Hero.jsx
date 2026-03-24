import { useEffect, useState } from 'react'

const words = ['Exquisite', 'Memorable', 'Unforgettable', 'Sublime']

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % words.length)
        setFade(true)
      }, 500)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToReservation = () => {
    document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0f0f0f] z-10" />
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] z-[1]" />

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <p className="text-[#d4af37] tracking-[0.4em] uppercase text-sm font-light mb-4 animate-fade-in">
          Fine Dining Experience
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-white mb-4 animate-slide-up">
          Culinary
          <span
            className={`block text-[#d4af37] transition-all duration-500 ${
              fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {words[wordIndex]}
          </span>
          Excellence
        </h1>
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed animate-fade-in-delay">
          Where artistry meets flavor. Experience Michelin-starred cuisine in an intimate, luxurious setting.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-more">
          <button
            onClick={scrollToReservation}
            className="px-10 py-4 bg-[#d4af37] text-[#0f0f0f] font-semibold tracking-widest uppercase text-sm hover:bg-[#e5c158] hover:scale-105 transition-all duration-300 shadow-lg shadow-[#d4af37]/20"
          >
            Reserve a Table
          </button>
          <a
            href="#dishes"
            className="px-10 py-4 border border-white/30 text-white font-light tracking-widest uppercase text-sm hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
          >
            View Menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce-slow">
        <a href="#dishes" className="text-white/60 hover:text-[#d4af37] transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
