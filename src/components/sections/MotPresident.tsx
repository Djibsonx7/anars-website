import Image from 'next/image'

export default function MotPresident() {
  return (
    <section className="bg-[#EEF2FF] py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1B3A6B] text-center mb-12">Le mot du Président</h2>
        <div className="relative bg-white rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start overflow-hidden">
          {/* Decorative guillemets — bottom right */}
          <div
            className="absolute bottom-0 right-4 font-serif leading-none select-none pointer-events-none"
            style={{ color: '#BFDBFE', fontSize: '120px', lineHeight: 1 }}
          >
            &rdquo;
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 flex flex-col items-center gap-3">
            <div
              className="relative rounded-full overflow-hidden border-4 border-[#1B3A6B]"
              style={{ width: '80px', height: '80px' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
                alt="Le Président"
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div className="text-center">
              <div className="text-[#1B3A6B] font-bold text-sm">Le Président</div>
              <div className="text-gray-400 text-xs">ANARS</div>
            </div>
          </div>

          {/* Quote */}
          <div className="flex-1 relative z-10">
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 italic">
              &ldquo;Chers collègues et amis retraités, c&apos;est avec une immense fierté que je
              vous adresse ce message au nom de l&apos;ANARS. Notre association est le fruit de
              décennies d&apos;engagement, de solidarité et de passion pour les
              télécommunications au Sénégal. Ensemble, nous avons bâti un réseau qui a
              transformé notre pays. Aujourd&apos;hui, unis dans la retraite, nous continuons à
              être des acteurs essentiels de notre société, portant fièrement notre héritage et
              notre expérience collective.&rdquo;
            </p>
            <p className="text-[#1B3A6B] font-semibold italic text-sm">— Le Président, ANARS</p>
          </div>
        </div>
      </div>
    </section>
  )
}
