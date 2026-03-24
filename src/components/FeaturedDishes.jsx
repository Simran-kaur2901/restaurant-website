const dishes = [
  {
    name: 'Lobster Thermidor',
    description: 'Maine lobster in cognac cream sauce with gruyère gratin',
    price: '$68',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1080&auto=format&fit=crop',
    featured: true,
  },
  {
    name: 'Wagyu Ribeye',
    description: 'A5 Japanese wagyu, truffle mashed potatoes, seasonal vegetables',
    price: '$125',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1169&auto=format&fit=crop',
    featured: true,
  },
  {
    name: 'Foie Gras Terrine',
    description: 'Duck liver terrine with fig compote and brioche',
    price: '$42',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1235&auto=format&fit=crop',
    featured: true,
  },
  {
    name: 'Black Truffle Risotto',
    description: 'Arborio rice, parmesan foam, fresh black truffle',
    price: '$52',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=1170&auto=format&fit=crop',
    featured: true,
  },
  {
    name: 'Chocolate Soufflé',
    description: 'Valrhona chocolate soufflé with vanilla bean ice cream',
    price: '$24',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1074&auto=format&fit=crop',
    featured: true,
  },
  {
    name: 'Scallops à la Royale',
    description: 'Diver scallops, cauliflower purée, caviar beurre blanc',
    price: '$48',
    image: 'https://images.unsplash.com/photo-1599021434140-4b660b7a0e6e?q=80&w=1169&auto=format&fit=crop',
    featured: true,
  },
]

export default function FeaturedDishes() {
  return (
    <section id="dishes" className="py-24 px-6 bg-[#0f0f0f] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-[#d4af37] tracking-[0.4em] uppercase text-sm font-light mb-4">Our Signature</p>
          <h2 className="font-display text-5xl md:text-6xl font-semibold text-white mb-4">
            Featured Dishes
          </h2>
          <div className="w-24 h-px bg-[#d4af37] mx-auto mb-6" />
          <p className="text-white/70 max-w-2xl mx-auto font-light">
            Each dish is crafted with the finest ingredients and presented with artistry worthy of our Michelin stars.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, i) => (
            <article
              key={dish.name}
              className="group relative bg-[#1a1a1a] rounded-sm overflow-hidden border border-white/5 hover:border-[#d4af37]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <p className="text-white/90 text-sm font-light">{dish.description}</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#d4af37] transition-colors">
                  {dish.name}
                </h3>
                <p className="text-[#d4af37] font-semibold text-lg mt-2">{dish.price}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
