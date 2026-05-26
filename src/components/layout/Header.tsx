'use client'

import { useState } from 'react'
import { User, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Accueil', href: '#' },
  { label: 'À propos', href: '#mission' },
  { label: 'Bureau', href: '#bureau' },
  { label: 'Actualités', href: '#actualites' },
  { label: 'Événements', href: '#evenements' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [active, setActive] = useState('Accueil')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="w-12 h-12 rounded-full border-2 border-[#1B3A6B] flex items-center justify-center select-none">
            <span className="text-[#1B3A6B] font-black text-base tracking-tight leading-none">AN</span>
          </div>
          <div>
            <div className="text-[#1B3A6B] font-bold leading-tight" style={{ fontSize: '24px' }}>ANARS</div>
            <div className="text-gray-500 text-[10px] leading-tight max-w-[200px]">
              Association Nationale des Agents Retraités de la SONATEL
            </div>
          </div>
        </div>

        {/* Nav desktop */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`text-sm font-medium transition-colors hover:text-[#F97316] ${
                active === link.label
                  ? 'text-[#1B3A6B] border-b-2 border-[#F97316] pb-0.5'
                  : 'text-gray-600'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + burger */}
        <div className="flex items-center gap-3">
          <a
            href="#espace-membres"
            className="hidden sm:flex items-center gap-2 bg-[#F97316] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-orange-600 transition-colors"
          >
            <User size={16} />
            Espace membres
          </a>
          <button
            className="lg:hidden text-[#1B3A6B]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => { setActive(link.label); setMenuOpen(false) }}
              className={`text-sm font-medium ${
                active === link.label ? 'text-[#F97316]' : 'text-gray-700'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#espace-membres"
            className="flex items-center gap-2 bg-[#F97316] text-white text-sm font-semibold px-4 py-2 rounded-full w-fit hover:bg-orange-600 transition-colors"
          >
            <User size={16} />
            Espace membres
          </a>
        </div>
      )}
    </header>
  )
}
