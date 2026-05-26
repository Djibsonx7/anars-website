import { MapPin } from 'lucide-react'

const evenements = [
  {
    day: '25',
    month: 'MAI',
    year: '2024',
    title: 'Rencontre Régionale Thiès',
    description: 'Rencontre des membres de la région de Thiès pour bilan et perspectives.',
    city: 'Thiès',
  },
  {
    day: '15',
    month: 'JUIN',
    year: '2024',
    title: "Journée d'Excursion & Détente",
    description: 'Sortie récréative en bord de mer pour renforcer les liens entre membres.',
    city: 'Saly',
  },
  {
    day: '20',
    month: 'JUIL',
    year: '2024',
    title: 'Assemblée Générale Extraordinaire',
    description: "Session extraordinaire pour traiter des questions urgentes de l'association.",
    city: 'Dakar',
  },
]

export default function Evenements() {
  return (
    <div id="evenements">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1B3A6B]">Prochains événements</h2>
        <a href="#" className="text-[#F97316] text-sm font-semibold hover:underline">
          Voir le calendrier →
        </a>
      </div>
      <div className="flex flex-col gap-4">
        {evenements.map((ev) => (
          <div
            key={ev.title}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-4 items-start hover:shadow-md transition-shadow"
          >
            {/* Date block */}
            <div
              className="bg-[#1B3A6B] rounded-lg text-center flex-shrink-0 flex flex-col items-center justify-center"
              style={{ width: '60px', height: '70px' }}
            >
              <div className="text-white font-black text-2xl leading-none">{ev.day}</div>
              <div className="text-[#F97316] text-[11px] font-bold mt-0.5">{ev.month}</div>
              <div className="text-white text-[9px] opacity-70">{ev.year}</div>
            </div>
            {/* Info */}
            <div className="flex-1">
              <h3 className="text-[#1B3A6B] font-bold text-sm mb-1">{ev.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-2">{ev.description}</p>
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <MapPin size={12} />
                <span>{ev.city}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
