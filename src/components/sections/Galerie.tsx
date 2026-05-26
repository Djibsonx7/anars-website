import Image from 'next/image'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300',
    alt: 'Réunion membres',
  },
  {
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300',
    alt: 'Conférence ANARS',
  },
  {
    src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=300',
    alt: 'Assemblée générale',
  },
  {
    src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300',
    alt: 'Journée festive',
  },
  {
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300',
    alt: 'Souvenirs ANARS',
    overlay: true,
  },
]

export default function Galerie() {
  return (
    <section id="galerie" className="bg-[#F8FAFC] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#1B3A6B]">Souvenirs en images</h2>
          <a href="#" className="text-[#F97316] text-sm font-semibold hover:underline">
            Voir toute la galerie →
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {photos.map((photo, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden h-40 group cursor-pointer">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 20vw"
              />
              {photo.overlay && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">+25 photos</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
