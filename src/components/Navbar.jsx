import React from 'react'
import { Menu, X, Phone } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = React.useState(false)

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="py-4 max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-600 rounded-md flex items-center justify-center text-white font-bold text-lg">DM</div>
          <div>
            <div className="font-semibold text-lg text-white">Dar Marrakech</div>
            <div className="text-xs text-slate-200">Authentic Moroccan Cuisine</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-white text-sm">
          <a href="#home" className="uppercase tracking-wide hover:opacity-90">Home</a>
          <a href="#menu" className="uppercase tracking-wide hover:opacity-90">Menu</a>
          <a href="#reservations" className="uppercase tracking-wide hover:opacity-90">Reservations</a>
          <a href="#contact" className="uppercase tracking-wide hover:opacity-90">Contact</a>
          <div className="ml-6 flex items-center gap-4">
              <a href="tel:+212600000000" aria-label="Call Dar Marrakech" title="Call Dar Marrakech" className="text-white/90 hover:opacity-90"><Phone size={16}/> </a>
              <a href="#book" className="ml-2 px-5 py-2 rounded-full bg-[#b91c6b] text-white font-medium hover:opacity-95">Book a Table</a>
            </div>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="p-2 rounded-md text-white/90 hover:bg-white/10">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mt-4 md:hidden">
          <div className="flex flex-col gap-3 max-w-2xl mx-auto text-center">
            <a href="#home" className="block py-2">Home</a>
            <a href="#menu" className="block py-2">Menu</a>
            <a href="#about" className="block py-2">About</a>
            <a href="#contact" className="block py-2">Contact</a>
            <a href="#book" className="mx-auto px-4 py-2 rounded-md bg-amber-600 text-white">Book a Table</a>
          </div>
        </div>
      )}
    </header>
  )
}
