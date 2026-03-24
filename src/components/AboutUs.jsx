export default function AboutUs() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 relative">
          <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1074&auto=format&fit=crop"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-[#d4af37]/50 rounded-sm hidden lg:block" />
          </div>
        </div>

        <div className="flex-1">
          <p className="text-[#d4af37] tracking-[0.4em] uppercase text-sm font-light mb-4">Our Story</p>
          <h2 className="font-display text-5xl md:text-6xl font-semibold text-white mb-8">
            A Legacy of
            <span className="block text-[#d4af37]">Culinary Excellence</span>
          </h2>
          <div className="w-24 h-px bg-[#d4af37] mb-8" />
          <div className="space-y-6 text-white/80 font-light leading-relaxed">
            <p>
              For over three decades, L'Étoile d'Or has been a beacon of refined dining in the heart of the city.
              Founded by Chef Pierre Laurent, our restaurant has earned two Michelin stars and countless accolades
              for our commitment to exceptional cuisine.
            </p>
            <p>
              Every plate tells a story—of heritage ingredients sourced from local artisans, of techniques perfected
              over generations, and of a passion for creating moments that linger long after the last bite.
            </p>
            <p>
              Our intimate dining room accommodates only 40 guests, ensuring each visit feels like a private
              celebration. From the moment you arrive until your final farewell, we strive to make every detail
              perfect.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <p className="text-4xl font-display font-semibold text-[#d4af37]">2</p>
              <p className="text-white/60 text-sm tracking-widest uppercase mt-1">Michelin Stars</p>
            </div>
            <div>
              <p className="text-4xl font-display font-semibold text-[#d4af37]">35+</p>
              <p className="text-white/60 text-sm tracking-widest uppercase mt-1">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-display font-semibold text-[#d4af37]">40</p>
              <p className="text-white/60 text-sm tracking-widest uppercase mt-1">Seats Only</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
