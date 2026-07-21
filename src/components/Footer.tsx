import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react'

const categories = ['Flat Mops', 'Wet Mops', 'Dry Mops', 'Dust Mops', 'Accessories']
const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Store', to: '/store' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white py-16 px-6 md:px-16">
      <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white text-[#111111] flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-poppins font-bold text-lg">Top Mops</span>
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Pakistan's leading manufacturer and exporter of premium cleaning solutions. Quality you can trust.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-xs font-bold">FB</a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-xs font-bold">IG</a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-xs font-bold">X</a>
          </div>
        </div>

        <div>
          <h4 className="font-poppins font-semibold text-lg mb-4">Categories</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {categories.map((c) => (
              <li key={c}><Link to="/store" className="hover:text-white transition">{c}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-poppins font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {quickLinks.map((l) => (
              <li key={l.label}><Link to={l.to} className="hover:text-white transition">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-poppins font-semibold text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@topmops.com</li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" /> Plot 45, Block 6, Karachi, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/50">
        © 2026 Top Mops. All rights reserved.
      </div>
    </footer>
  )
}
