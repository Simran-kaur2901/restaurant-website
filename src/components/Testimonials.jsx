const testimonials = [
  {
    quote: "An extraordinary dining experience. Every course was a masterpiece—delicate flavors, impeccable presentation. Worth every penny.",
    author: "Sarah Mitchell",
    title: "Food Critic, Epicurean Magazine",
    rating: 5,
  },
  {
    quote: "L'Étoile d'Or redefines fine dining. The wagyu was transcendent, and the service was flawless. We'll be back for our anniversary.",
    author: "James & Emily Chen",
    title: "Regular Guests",
    rating: 5,
  },
  {
    quote: "From the moment we stepped in, we knew we were somewhere special. The sommelier's pairing was perfect. A truly unforgettable evening.",
    author: "Michael Roberts",
    title: "Wine Enthusiast",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-[#d4af37] tracking-[0.4em] uppercase text-sm font-light mb-4">Kind Words</p>
          <h2 className="font-display text-5xl md:text-6xl font-semibold text-white mb-4">
            Guest Testimonials
          </h2>
          <div className="w-24 h-px bg-[#d4af37] mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.author}
              className="group bg-[#1a1a1a] border border-white/5 p-8 hover:border-[#d4af37]/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-[#d4af37]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-white/90 font-light leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>
              <div className="pt-6 border-t border-white/10">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-white/60 text-sm">{testimonial.title}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
