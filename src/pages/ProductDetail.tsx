import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, MessageCircle } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const products = [
  { id: 1, name: 'Pro Flat Mop', category: 'Flat Mops', price: '$29.99', image: 'https://picsum.photos/seed/topmops-product-1/500/500', desc: 'Professional flat mop with ultra-absorbent microfiber head. Perfect for smooth surfaces and quick daily cleaning.' },
  { id: 2, name: 'Wet Mop Pro', category: 'Wet Mops', price: '$34.99', image: 'https://picsum.photos/seed/topmops-product-2/500/500', desc: 'Heavy-duty wet mop designed for deep cleaning. Durable strands that hold water and clean effectively.' },
  { id: 3, name: 'Dry Mop Elite', category: 'Dry Mops', price: '$24.99', image: 'https://picsum.photos/seed/topmops-product-3/500/500', desc: 'Premium dry mop for dusting floors without water. Soft strands that trap dust and debris safely.' },
  { id: 4, name: 'Dust Mop Set', category: 'Dust Mops', price: '$19.99', image: 'https://picsum.photos/seed/topmops-product-4/500/500', desc: 'Complete dust mop set with extendable handle. Reaches tight corners and under furniture with ease.' },
  { id: 5, name: 'Microfiber Kit', category: 'Accessories', price: '$39.99', image: 'https://picsum.photos/seed/topmops-product-5/500/500', desc: 'Ultra-fine microfiber cleaning kit. Includes multiple pads for different surfaces and streak-free shine.' },
  { id: 6, name: 'Heavy Duty Mop', category: 'Wet Mops', price: '$44.99', image: 'https://picsum.photos/seed/topmops-product-6/500/500', desc: 'Industrial-grade wet mop built for commercial spaces. Reinforced head and absorbent core for maximum coverage.' },
  { id: 7, name: 'Spin Mop Bucket', category: 'Accessories', price: '$49.99', image: 'https://picsum.photos/seed/topmops-product-7/500/500', desc: 'Innovative spin mop bucket with hands-free wringer. Makes mopping faster and more hygienic.' },
  { id: 8, name: 'Cotton Mop Classic', category: 'Dry Mops', price: '$22.99', image: 'https://picsum.photos/seed/topmops-product-8/500/500', desc: 'Traditional cotton mop with classic design. Durable, washable, and perfect for everyday household use.' },
]

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const related = products.filter((p) => p.id !== Number(id)).slice(0, 4)

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F7F8F6] flex items-center justify-center">
        <p className="text-[#111111]/70">Product not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8F6]">
      <div className="pt-28 px-6 md:px-16">
        <Link to="/store" className="inline-flex items-center gap-2 text-sm text-[#111111]/70 hover:text-[#111111] mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Store
        </Link>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal>
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#F7F8F6]">
              <img src="https://picsum.photos/seed/topmops-detail/800/800" alt={product.name} className="w-full h-full object-cover" />
            </div>
          </ScrollReveal>

          <div className="flex flex-col justify-center">
            <ScrollReveal delay={0.1}>
              <span className="text-sm font-semibold text-[#16a34a]">{product.category}</span>
              <h1 className="font-poppins font-bold text-3xl sm:text-4xl text-[#111111] mt-2">{product.name}</h1>
              <div className="flex items-center gap-1 mt-3">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#16a34a] text-[#16a34a]" />
                ))}
                <span className="text-sm text-[#111111]/60 ml-2">(4.8)</span>
              </div>
              <p className="font-poppins font-bold text-3xl text-[#16a34a] mt-4">{product.price}</p>
              <p className="text-[#111111]/70 mt-4 leading-relaxed">{product.desc}</p>

              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2">
                  <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-[#111111] hover:bg-gray-50 transition">-</button>
                  <span className="font-semibold text-[#111111] w-4 text-center">1</span>
                  <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-[#111111] hover:bg-gray-50 transition">+</button>
                </div>
                <button className="bg-[#111111] text-white rounded-2xl px-8 py-3 font-semibold hover:scale-[1.02] active:scale-95 transition-all">
                  Add to Cart
                </button>
              </div>

              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 text-[#16a34a] font-semibold hover:underline">
                <MessageCircle className="h-4 w-4" /> Inquire on WhatsApp
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 md:px-16 py-20">
        <ScrollReveal>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[#111111] mb-10">You Might Also Like</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.1}>
              <Link to={`/product/${p.id}`} className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-square overflow-hidden bg-[#F7F8F6]">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-[#16a34a]">{p.category}</span>
                  <h3 className="font-poppins font-semibold text-[#111111] mt-1">{p.name}</h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-poppins font-bold text-[#16a34a]">{p.price}</span>
                    <button className="bg-[#111111] text-white rounded-full px-5 py-2 text-sm font-semibold hover:scale-[1.02] active:scale-95 transition-all">Check Out</button>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  )
}
