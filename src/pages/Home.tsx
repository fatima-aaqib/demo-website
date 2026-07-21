import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Award, Factory, Users, Globe, Star } from 'lucide-react'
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

const categories = [
  { name: 'Flat Mops', image: 'https://picsum.photos/seed/topmops-flatmop/600/450' },
  { name: 'Wet Mops', image: 'https://picsum.photos/seed/topmops-wetmop/600/450' },
  { name: 'Dry Mops', image: 'https://picsum.photos/seed/topmops-drymop/600/450' },
  { name: 'Dust Mops', image: 'https://picsum.photos/seed/topmops-dustmop/600/450' },
  { name: 'Accessories', image: 'https://picsum.photos/seed/topmops-accessories/600/450' },
]

const features = [
  { icon: Award, title: 'Premium Quality', desc: 'ISO-certified materials and rigorous quality control.' },
  { icon: Factory, title: 'Local Manufacturing', desc: 'Made in Pakistan with world-class facilities.' },
  { icon: Users, title: '5000+ Happy Clients', desc: 'Trusted by homes, offices, and industries nationwide.' },
  { icon: Globe, title: 'Export Ready', desc: 'Shipping to 20+ countries with reliable logistics.' },
]

const testimonials = [
  { name: 'Ali Raza', text: 'Top Mops transformed our cleaning routine. The quality is unmatched!', avatar: 'https://i.pravatar.cc/150?img=11' },
  { name: 'Sara Khan', text: 'Durable, affordable, and delivered on time. Highly recommended for commercial use.', avatar: 'https://i.pravatar.cc/150?img=12' },
  { name: 'Bilal Ahmed', text: 'The best cleaning products in Pakistan. Our office switched exclusively to Top Mops.', avatar: 'https://i.pravatar.cc/150?img=13' },
]

const clients = [
  'https://logo.clearbit.com/unilever.com',
  'https://logo.clearbit.com/gerrys.com',
  'https://logo.clearbit.com/getzpharma.com',
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-[#16a34a] rounded-b-[80px] md:rounded-b-[140px] overflow-hidden pt-28 pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium mb-6 anim anim-fade">
              <Sparkles className="h-4 w-4" /> Pakistan's #1 Cleaning Solutions Brand
            </span>
            <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05] mt-5 anim anim-reveal">
              Clean Floors,<br />Clear Standards.
            </h1>
            <p className="mt-5 text-white/85 text-base max-w-md anim anim-fade" style={{ animationDelay: '0.2s' }}>
              Pakistan's leading manufacturer and exporter of wet mops, dry mops, dust mops, and commercial cleaning accessories.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 anim anim-fade" style={{ animationDelay: '0.35s' }}>
              <Link to="/store" className="inline-flex items-center gap-2 bg-white text-[#111111] rounded-2xl px-8 py-3.5 font-semibold hover:scale-[1.02] active:scale-95 transition-all">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/20 text-white rounded-2xl px-8 py-3.5 font-semibold hover:bg-white/30 transition-all">
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute -top-10 -right-10 w-[420px] h-[420px] rounded-full bg-white/10 blur-2xl" style={{ backgroundImage: `url(https://picsum.photos/seed/topmops-blob/1200/1200)`, backgroundSize: 'cover' }} />
            <img
              src="https://picsum.photos/seed/topmops-hero/900/1100"
              alt="Top Mops Hero Product"
              className="relative z-10 w-full max-w-sm anim-float"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] py-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-4">Cleaning Categories We Offer</h2>
            <p className="text-center text-[#111111]/70 max-w-2xl mx-auto mb-12">Explore our full range of professional-grade mops and accessories designed for every cleaning need.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.name} delay={i * 0.1}>
                <Link to="/store" className="group block rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden bg-[#F7F8F6]">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-poppins font-semibold text-[#111111]">{cat.name}</h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-4">Popular Products</h2>
            <p className="text-center text-[#111111]/70 max-w-2xl mx-auto mb-12">Our best-selling mops trusted by thousands across Pakistan.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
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
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-12">Why Choose Us</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="w-14 h-14 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center mx-auto mb-4">
                    <f.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-poppins font-semibold text-lg text-[#111111] mb-2">{f.title}</h3>
                  <p className="text-sm text-[#111111]/70">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-12">What Our Clients Say</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#16a34a] text-[#16a34a]" />
                    ))}
                  </div>
                  <p className="text-[#111111]/80 mb-6">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-semibold text-[#111111] text-sm">{t.name}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-center text-[#111111] mb-12">Organizations We Proudly Serve</h2>
          </ScrollReveal>
          <div className="relative">
            <div className="flex marquee">
              {[...clients, ...clients].map((src, i) => (
                <div key={i} className="flex-shrink-0 w-40 h-20 bg-white rounded-2xl flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300">
                  <img src={src} alt="Client logo" className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] pb-20 px-6 md:px-16">
        <div className="mx-auto max-w-5xl">
          <div className="bg-[#111111] text-white rounded-3xl p-10 text-center">
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl mb-4">Need Bulk Orders or Wholesale Pricing?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Get in touch for bulk orders, custom branding, or wholesale inquiries. We deliver across Pakistan and worldwide.</p>
            <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#16a34a] text-white rounded-2xl px-8 py-3.5 font-semibold hover:scale-[1.02] active:scale-95 transition-all">
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
