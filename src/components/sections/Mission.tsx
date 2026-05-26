import { Users } from 'lucide-react'

export default function Mission() {
  return (
    <section id="mission" className="bg-white py-20 px-4">
      <div
        className="mx-auto bg-[#F8FAFC] border border-gray-200 p-10 rounded-xl"
        style={{ maxWidth: '800px', borderRadius: '12px', padding: '40px' }}
      >
        {/* Icon + title row */}
        <div className="flex items-center gap-4 mb-5">
          <div className="bg-blue-50 rounded-full p-3 flex-shrink-0">
            <Users size={32} className="text-[#2563EB]" />
          </div>
          <h2 className="text-3xl font-bold text-[#1B3A6B]">Notre mission</h2>
        </div>
        <p className="text-gray-600 text-lg leading-relaxed">
          Fédérer les agents retraités de la SONATEL, défendre leurs intérêts, promouvoir la
          solidarité, maintenir les liens d&apos;amitié et de fraternité, et valoriser la riche
          contribution des anciens au développement des télécommunications au Sénégal.
        </p>
      </div>
    </section>
  )
}
