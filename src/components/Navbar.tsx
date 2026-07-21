import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Sparkles, ShoppingBag, Menu, X } from 'lucide-react'

interface NavbarProps {
  variant?: 'dark' | 'light'
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors duration-200 ${
    isActive ? 'bg-white text-[#111111] rounded-full px-4 py-1.5' : 'text-white/85 hover:text-white'
  }`

const lightLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors duration-200 ${
    isActive ? 'bg-[#111111] text-white rounded-full px-4 py-1.5' : 'text-[#111111]/70 hover:text-[#111111]'
  }`

export default function Navbar({ variant = 'dark' }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const isDark = variant === 'dark'
  const linkBase = isDark ? linkClass : lightLinkClass

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDark ? 'bg-[#111111] text-white' : 'bg-white text-[#111111]'}`}>
          <Sparkles className="h-5 w-5" />
        </div>
        <Link to="/" className={`font-poppins font-bold text-lg ${isDark ? 'text-white' : 'text-[#111111]'}`}>
          Top Mops
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-md rounded-full px-2 py-2">
        <NavLink to="/" end className={linkBase}>Home</NavLink>
        <NavLink to="/store" className={linkBase}>Store</NavLink>
        <NavLink to="/about" className={linkBase}>About</NavLink>
        <NavLink to="/contact" className={linkBase}>Contact</NavLink>
      </div>

      <div className="hidden sm:flex items-center gap-3">
        <Link
          to="/store"
          className={`rounded-2xl px-6 py-2.5 font-semibold transition-all ${
            isDark ? 'bg-white text-[#111111] hover:scale-[1.02] active:scale-95' : 'bg-[#111111] text-white hover:scale-[1.02] active:scale-95'
          }`}
        >
          Get Quote
        </Link>
        <button className={`relative rounded-full p-2.5 ${isDark ? 'bg-white/20 text-white' : 'bg-gray-100 text-[#111111]'}`} aria-label="Cart">
          <ShoppingBag className="h-5 w-5" />
        </button>
      </div>

      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? <X className={`h-6 w-6 ${isDark ? 'text-white' : 'text-[#111111]'}`} /> : <Menu className={`h-6 w-6 ${isDark ? 'text-white' : 'text-[#111111]'}`} />}
      </button>

      {open && (
        <div className="absolute inset-0 top-0 z-40 bg-[#111111] text-white flex flex-col items-center justify-center gap-6 md:hidden">
          <NavLink to="/" end className="text-xl font-medium" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/store" className="text-xl font-medium" onClick={() => setOpen(false)}>Store</NavLink>
          <NavLink to="/about" className="text-xl font-medium" onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/contact" className="text-xl font-medium" onClick={() => setOpen(false)}>Contact</NavLink>
          <Link to="/store" className="mt-4 bg-white text-[#111111] rounded-2xl px-8 py-3 font-semibold" onClick={() => setOpen(false)}>Get Quote</Link>
        </div>
      )}
    </nav>
  )
}
