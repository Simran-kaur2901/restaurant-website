import { useState } from 'react'

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your reservation request! We will confirm your booking shortly.')
    setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' })
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="reservation" className="py-24 px-6 bg-[#0f0f0f] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#0f0f0f]/95 to-[#0f0f0f]" />
      <div className="max-w-3xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-[#d4af37] tracking-[0.4em] uppercase text-sm font-light mb-4">Book Your Experience</p>
          <h2 className="font-display text-5xl md:text-6xl font-semibold text-white mb-4">
            Reserve a Table
          </h2>
          <div className="w-24 h-px bg-[#d4af37] mx-auto mb-6" />
          <p className="text-white/70 font-light">
            Experience culinary excellence. Reservations recommended for weekends.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#1a1a1a]/90 border border-white/10 p-8 md:p-12 backdrop-blur-sm"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white placeholder-white/30 focus:border-[#d4af37] focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white placeholder-white/30 focus:border-[#d4af37] focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white placeholder-white/30 focus:border-[#d4af37] focus:outline-none transition-colors"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Number of Guests</label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
                <option value="9+">9+ Guests</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-white/80 text-sm tracking-widest uppercase mb-2">Special Requests</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 bg-[#0f0f0f] border border-white/10 text-white placeholder-white/30 focus:border-[#d4af37] focus:outline-none transition-colors resize-none"
              placeholder="Dietary requirements, allergies, celebrations..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#d4af37] text-[#0f0f0f] font-semibold tracking-widest uppercase text-sm hover:bg-[#e5c158] transition-all duration-300"
          >
            Request Reservation
          </button>
        </form>
      </div>
    </section>
  )
}
