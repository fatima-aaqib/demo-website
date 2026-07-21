import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ScrollReveal from '../components/ScrollReveal'

const products = [
  { id: 1, name: 'Pro Flat Mop', category: 'Flat Mops', price: '$29.99', image: 'https://picsum.photos/seed/topmops-product-1/500/500' },
  { id: 2, name: 'Wet Mop Pro', category: 'Wet Mops', price: '$34.99', image: 'https://picsum.photos/seed/topmops-product-2/500/500' },
  { id: 3, name: 'Dry Mop Elite', category: 'Dry Mops', price: '$24.99', image: 'https://picsum.photos/seed/topmops-product-3/500/500' },
  { id: 4, name: 'Dust Mop Set', category: 'Dust Mops', price: '$19.99', image: 'https://picsum.photos/seed/topmops-product-4/500/500' },
  { id: 5, name: 'Microfiber Kit', category: 'Accessories', price: '$39.99', image: 'https://picsum.photos/seed/topmops-product-5/500/500' },
  { id: 6, name: 'Heavy Duty Mop', category: 'Wet Mops', price: '$44.99', image: 'https://picsum.photos/seed/topmops-product-6/500/500' },
  { id: 7, name: 'Spin Mop Bucket', category: 'Accessories', price: '$49.99', image: 'https://picsum.photos/seed/topmops-product-7/500/500' },
  { id: 8, name: 'Cotton Mop Classic', category: 'Dry Mops', price: '$22.99', image: 'https://picsum.photos/seed/topmops-product-8/500/500' },
]

const categories = ['All', 'Flat Mops', 'Wet Mops', 'Dry Mops', 'Dust Mops', 'Accessories']

export default function Store() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-[#F7F8F6]">
      <PageHeader title="Our Store" />

      <div className="max-w-7xl mx-auto px-6 md:px-16 -mt-7 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-4 flex items-center gap-3">
          <Search className="h-5 w-5 text-[#111111]/50" />
            <input
              type="text"
              placeholder="Search from here..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none text-[#111111] placeholder:text-[#111111]/40"
            />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-[#111111] text-white'
                  : 'bg-white text-[#111111] border border-[#111111]/10 hover:border-[#111111]/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.08}>
              <Link to={`/product/${product.id}`} className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-square overflow-hidden bg-[#F7F8F6]">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-[#16a34a]">{product.category}</span>
                  <h3 className="font-poppins font-semibold text-[#111111] mt-1">{product.name}</h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-poppins font-bold text-[#16a34a]">{product.price}</span>
                    <button className="bg-[#111111] text-white rounded-full px-5 py-2 text-sm font-semibold hover:scale-[1.02] active:scale-95 transition-all">Check Out</button>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[#111111]/60 mt-12">No products found.</p>
        )}

        {filtered.length > 0 && (
          <div className="flex justify-center mt-12">
            <button className="bg-[#111111] text-white rounded-2xl px-8 py-3 font-semibold hover:scale-[1.02] active:scale-95 transition-all">
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
