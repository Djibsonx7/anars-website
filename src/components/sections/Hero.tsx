'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400',
    title: 'Ensemble, préservons nos liens, valorisons notre expérience, transmettons notre héritage.',
    subtitle: "L'ANARS, au service des retraités de la SONATEL.",
  },
  {
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=1400',
    title: 'La solidarité au cœur de notre engagement pour les anciens de la SONATEL.',
    subtitle: "Unis pour défendre vos droits et valoriser votre parcours.",
  },
  {
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1400',
    title: 'Préserver la mémoire et le patrimoine des bâtisseurs des télécommunications.',
    subtitle: "Votre histoire mérite d'être célébrée et transmise.",
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)
  const next = () => setCurrent((c) => (c + 1) % slides.length)

  return (
    <section className="relative w-full h-[600px] overflow-hidden" id="hero">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-cover transition-all duration-700"
        style={{ backgroundImage: `url('${slides[current].image}')` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1B3A6B] opacity-65" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-20 max-w-3xl">
        <h1 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-4">
          {slides[current].title}
        </h1>
        <p className="text-gray-200 text-lg mb-8">{slides[current].subtitle}</p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#mission"
            className="bg-[#2563EB] text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Découvrir l&apos;association
          </a>
          <a
            href="#actualites"
            className="bg-[#F97316] text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Voir les actualités
          </a>
        </div>
      </div>

      {/* Arrow left */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
        aria-label="Précédent"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Arrow right */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
        aria-label="Suivant"
      >
        <ChevronRight size={28} />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? 'bg-[#F97316] scale-125' : 'bg-white/60'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
