import { Calendar } from 'lucide-react'
import Image from 'next/image'

const articles = [
  {
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400',
    title: 'Assemblée Générale Ordinaire 2024',
    description:
      "Les membres de l'ANARS se sont réunis pour faire le bilan de l'année et élire les nouveaux représentants.",
    date: '12 Mars 2024',
  },
  {
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
    title: 'Journée de la Retraite 2024',
    description:
      'Une journée festive dédiée à la célébration des anciens et à la convivialité entre membres.',
    date: '5 Avril 2024',
  },
  {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    title: 'Visite à la Direction Générale de SONATEL',
    description:
      "Une délégation de l'ANARS a rencontré la direction générale pour discuter des préoccupations des retraités.",
    date: '20 Avril 2024',
  },
]

export default function Actualites() {
  return (
    <div id="actualites">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1B3A6B]">Actualités récentes</h2>
        <a href="#" className="text-[#F97316] text-sm font-semibold hover:underline">
          Voir toutes les actualités →
        </a>
      </div>
      <div className="flex flex-col gap-4">
        {articles.map((article) => (
          <div
            key={article.title}
            className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-row gap-4 p-4 items-start hover:shadow-md transition-shadow"
          >
            {/* Thumbnail */}
            <div className="relative flex-shrink-0 rounded-lg overflow-hidden" style={{ width: '100px', height: '80px' }}>
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                sizes="100px"
              />
            </div>
            {/* Text */}
            <div className="flex-1 min-w-0">
              <h3 className="text-[#1B3A6B] font-bold text-sm mb-1 leading-snug">
                {article.title}
              </h3>
              <p className="text-gray-500 text-xs mb-2 leading-relaxed line-clamp-2">{article.description}</p>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Calendar size={12} />
                <span>{article.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
