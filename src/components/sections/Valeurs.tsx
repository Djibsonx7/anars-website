import { Users, BookOpen, Megaphone } from 'lucide-react'

const valeurs = [
  {
    icon: Users,
    title: 'Solidarité',
    text: "Une communauté unie pour s'entraider et partager des moments de convivialité.",
  },
  {
    icon: BookOpen,
    title: 'Mémoire & Patrimoine',
    text: "Préserver l'histoire de la SONATEL et le parcours exceptionnel de ses hommes et femmes.",
  },
  {
    icon: Megaphone,
    title: 'Engagement',
    text: 'Être une voix active auprès des institutions et de la société.',
  },
]

export default function Valeurs() {
  return (
    <section className="bg-[#F8FAFC] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1B3A6B] text-center mb-10">Nos valeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {valeurs.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-xl border border-gray-100 p-8 flex flex-col items-start shadow-sm relative overflow-hidden"
            >
              <div className="bg-blue-50 rounded-full p-3 mb-4">
                <v.icon size={28} className="text-[#2563EB]" />
              </div>
              <h3 className="text-[#1B3A6B] font-bold text-xl mb-3">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed flex-1">{v.text}</p>
              {/* Orange bar at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#F97316] rounded-b-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
