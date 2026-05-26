'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { User, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'À propos', href: '/about' },
  { label: 'Bureau', href: '/bureau' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Événements', href: '/evenements' },
  { label: 'Galerie', href: '/galerie' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 flex-shrink-0" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="#EEF2FF" stroke="#1B3A6B" strokeWidth="2"/>
            <circle cx="24" cy="24" r="13" stroke="#1B3A6B" strokeWidth="1.5"/>
            <line x1="11" y1="24" x2="37" y2="24" stroke="#1B3A6B" strokeWidth="1.5"/>
            <ellipse cx="24" cy="24" rx="7" ry="13" stroke="#1B3A6B" strokeWidth="1.5"/>
            <path d="M13.5 18.5 Q24 15.5 34.5 18.5" stroke="#1B3A6B" strokeWidth="1" strokeLinecap="round"/>
            <path d="M13.5 29.5 Q24 32.5 34.5 29.5" stroke="#1B3A6B" strokeWidth="1" strokeLinecap="round"/>
            <circle cx="24" cy="11" r="2.5" fill="#F97316"/>
          </svg>
          <div>
            <div className="text-[#1B3A6B] font-bold leading-tight" style={{ fontSize: '24px' }}>ANARS</div>
            <div className="text-gray-500 text-[10px] leading-tight max-w-[200px]">
              Association Nationale des Agents Retraités de la SONATEL
            </div>
          </div>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[#F97316] ${
                isActive(link.href)
                  ? 'text-[#1B3A6B] border-b-2 border-[#F97316] pb-0.5'
                  : 'text-gray-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + burger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:flex items-center gap-2 bg-[#F97316] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-orange-600 transition-colors"
          >
            <User size={16} />
            Espace membres
          </Link>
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
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium ${
                isActive(link.href) ? 'text-[#F97316]' : 'text-gray-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 bg-[#F97316] text-white text-sm font-semibold px-4 py-2 rounded-full w-fit hover:bg-orange-600 transition-colors"
          >
            <User size={16} />
            Espace membres
          </Link>
        </div>
      )}
    </header>
  )
}
