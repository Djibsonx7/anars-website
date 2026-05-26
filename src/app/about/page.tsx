import Image from 'next/image'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  Users,
  Users2,
  BookOpen,
  Megaphone,
  Heart,
  HandshakeIcon,
  Share2,
  Target,
  Eye,
  Star,
  ChevronRight,
  PhoneCall,
  Building2,
  Radio,
  Monitor,
  Globe,
  Clock,
  Calendar,
} from 'lucide-react'

/* ─── DATA ──────────────────────────────────────────────────────────── */

const valeurs = [
  {
    icon: Heart,
    title: 'Solidarité',
    text: "S'entraider et partager dans une communauté soudée.",
  },
  {
    icon: HandshakeIcon,
    title: 'Respect',
    text: "Honorer chaque parcours et chaque contribution à la SONATEL.",
  },
  {
    icon: Share2,
    title: 'Transmission',
    text: "Passer le flambeau aux générations futures de télécom.",
  },
  {
    icon: Megaphone,
    title: 'Engagement',
    text: "Être une voix active auprès des institutions et de la société.",
  },
  {
    icon: BookOpen,
    title: 'Mémoire',
    text: "Préserver l'histoire et le patrimoine des bâtisseurs.",
  },
  {
    icon: Users,
    title: 'Fraternité',
    text: "Maintenir des liens d'amitié forts entre tous les membres.",
  },
]

const timeline = [
  {
    year: '1960',
    label: 'Débuts',
    icon: PhoneCall,
    text: "Les premiers agents rejoignent la SONATEL et posent les fondations des télécommunications au Sénégal.",
  },
  {
    year: '1970',
    label: 'Structuration',
    icon: Building2,
    text: "Mise en place de structures internes et développement d'un esprit de corps entre les agents.",
  },
  {
    year: '1980',
    label: 'Expansion',
    icon: Radio,
    text: "Développement du réseau national. Les agents SONATEL couvrent tout le territoire sénégalais.",
  },
  {
    year: '1990',
    label: 'Modernisation',
    icon: Monitor,
    text: "Introduction des technologies numériques et préparation de la première génération de retraités.",
  },
  {
    year: '2000+',
    label: 'Innovation',
    icon: Globe,
    text: "Ère numérique et mobile. Les anciens accompagnent la transformation du secteur.",
  },
  {
    year: "Auj.",
    label: 'ANARS',
    icon: Users2,
    text: "Création officielle de l'ANARS pour fédérer, défendre et valoriser les retraités de la SONATEL.",
  },
]

const stats = [
  { value: '850+', label: 'Membres actifs', sub: 'à travers tout le Sénégal', icon: Users },
  { value: '30+', label: "Années d'expérience", sub: 'au service des retraités', icon: Clock },
  { value: '25+', label: 'Activités par an', sub: 'culturelles, sociales et sportives', icon: Calendar },
]

const galeriePhotos = [
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400', alt: 'Réunion ANARS' },
  { src: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400', alt: 'Conférence' },
  { src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', alt: 'Assemblée' },
  { src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400', alt: 'Événement' },
  { src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400', alt: 'Visite', overlay: true },
]

/* ─── PAGE ──────────────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">

        {/* 1 ── HERO BANNER */}
        <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=1400')" }}
          />
          <div className="absolute inset-0 bg-[#1B3A6B] opacity-75" />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-blue-200 text-sm mb-3">
              <a href="/" className="hover:text-white transition-colors">Accueil</a>
              <ChevronRight size={14} className="opacity-60" />
              <span className="text-white font-medium">À propos</span>
            </nav>
            <h1 className="text-white text-3xl md:text-4xl font-bold mb-2">
              À propos de l&apos;ANARS
            </h1>
            {/* Orange underline */}
            <div className="w-16 h-1 bg-[#F97316] rounded mb-3" />
            <p className="text-blue-100 text-base max-w-xl">
              Préserver les liens, valoriser l&apos;expérience et transmettre l&apos;héritage
              des bâtisseurs des télécommunications au Sénégal.
            </p>
          </div>
        </section>

        {/* 2 ── NOTRE HISTOIRE */}
        <section className="bg-white py-20 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden h-80 shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600"
                alt="Histoire ANARS"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Caption tag */}
              <div className="absolute bottom-4 left-4 bg-[#1B3A6B] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                Depuis plus de 30 ans
              </div>
            </div>
            {/* Text */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-8 bg-[#F97316] rounded-full" />
                <h2 className="text-3xl font-bold text-[#1B3A6B]">Notre histoire</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                L&apos;Association Nationale des Agents Retraités de la SONATEL (ANARS) est née de la
                volonté commune des anciens de la SONATEL de maintenir les liens tissés pendant leurs
                années de service au développement des télécommunications sénégalaises.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Depuis sa création, l&apos;ANARS s&apos;est imposée comme le porte-parole des retraités
                de la SONATEL, défendant leurs droits, organisant des activités sociales et culturelles,
                et préservant la mémoire collective de ceux qui ont bâti le réseau national.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Aujourd&apos;hui, avec plus de 850 membres actifs à travers le Sénégal, l&apos;ANARS
                continue de faire vivre l&apos;esprit de solidarité et de fraternité qui a toujours
                caractérisé la grande famille SONATEL.
              </p>
            </div>
          </div>
        </section>

        {/* 3 ── MISSION + VISION */}
        <section className="bg-[#EEF2FF] py-16 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-50">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#1B3A6B] flex items-center justify-center flex-shrink-0">
                  <Target size={22} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1B3A6B]">Notre Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Fédérer les agents retraités de la SONATEL, défendre leurs intérêts moraux et
                matériels, promouvoir la solidarité entre membres, maintenir les liens d&apos;amitié
                et de fraternité, et valoriser la riche contribution des anciens au développement
                des télécommunications au Sénégal.
              </p>
              <div className="mt-5 h-1 w-12 bg-[#F97316] rounded" />
            </div>
            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-50">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
                  <Eye size={22} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1B3A6B]">Notre Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Être l&apos;association de référence des retraités du secteur des
                télécommunications en Afrique de l&apos;Ouest, reconnue pour son dynamisme, sa
                solidarité exemplaire et son rôle actif dans la préservation et la transmission
                du patrimoine technologique et humain de la SONATEL.
              </p>
              <div className="mt-5 h-1 w-12 bg-[#F97316] rounded" />
            </div>
          </div>
        </section>

        {/* 4 ── NOS VALEURS */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#1B3A6B] mb-2">Nos valeurs</h2>
              <div className="w-12 h-1 bg-[#F97316] rounded mx-auto" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {valeurs.map((v) => (
                <div
                  key={v.title}
                  className="bg-[#F8FAFC] rounded-xl border border-gray-100 p-6 flex flex-col relative overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-4 flex-shrink-0">
                    <v.icon size={20} className="text-[#1B3A6B]" />
                  </div>
                  <h4 className="text-[#1B3A6B] font-bold text-base mb-2">{v.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{v.text}</p>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#F97316] rounded-b-xl" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 ── TIMELINE */}
        <section className="bg-[#F8FAFC] py-16 px-4 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#1B3A6B] mb-2">Notre héritage</h2>
              <div className="w-12 h-1 bg-[#F97316] rounded mx-auto" />
            </div>
            {/* Desktop timeline */}
            <div className="hidden md:block relative">
              {/* Horizontal line — centred on 64px circles (top-8 = 32px) */}
              <div className="absolute top-8 left-[8.33%] right-[8.33%] h-0.5 bg-[#1B3A6B]" />
              <div className="grid grid-cols-6 gap-2">
                {timeline.map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    {/* 64×64 blue circle */}
                    <div
                      className="relative z-10 rounded-full bg-[#1B3A6B] border-4 border-white shadow-md flex items-center justify-center mb-4 flex-shrink-0"
                      style={{ width: 64, height: 64 }}
                    >
                      <item.icon size={28} className="text-white" />
                    </div>
                    <div className="text-[#F97316] font-black text-sm mb-0.5 text-center">{item.year}</div>
                    <div className="text-[#1B3A6B] font-bold text-xs mb-2 text-center">{item.label}</div>
                    <p className="text-gray-500 text-[11px] leading-relaxed text-center">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Mobile timeline (vertical) */}
            <div className="md:hidden flex flex-col gap-0">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#1B3A6B] border-4 border-white shadow flex items-center justify-center flex-shrink-0">
                      <item.icon size={17} className="text-white" />
                    </div>
                    {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-[#1B3A6B]/20 my-1" />}
                  </div>
                  <div className="pb-6">
                    <div className="text-[#F97316] font-black text-sm">{item.year} — {item.label}</div>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6 ── CHIFFRES CLÉS */}
        <section className="bg-[#1B3A6B] py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">L&apos;ANARS en chiffres</h2>
              <div className="w-12 h-1 bg-[#F97316] rounded mx-auto" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-4">
                    <s.icon size={26} className="text-[#F97316]" />
                  </div>
                  <div className="text-[#F97316] font-bold mb-2" style={{ fontSize: '48px', lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div className="text-white font-bold text-lg mb-1">{s.label}</div>
                  <div className="text-blue-300 text-sm">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7 ── MOT DU PRÉSIDENT */}
        <section className="bg-[#EEF2FF] py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#1B3A6B] mb-2">Le mot du Président</h2>
              <div className="w-12 h-1 bg-[#F97316] rounded mx-auto" />
            </div>
            <div className="relative bg-white rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start overflow-hidden">
              {/* Guillemets décoratifs */}
              <div
                className="absolute bottom-0 right-6 font-serif leading-none select-none pointer-events-none"
                style={{ color: '#BFDBFE', fontSize: '120px', lineHeight: 1 }}
              >
                &rdquo;
              </div>
              {/* Photo */}
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-[#1B3A6B]">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
                    alt="Mamadou Diop"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="text-center">
                  <div className="text-[#1B3A6B] font-bold text-sm">Mamadou Diop</div>
                  <div className="text-[#F97316] text-xs font-medium">Président de l&apos;ANARS</div>
                </div>
              </div>
              {/* Citation */}
              <div className="flex-1 relative z-10">
                <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 italic">
                  &ldquo;Chers collègues et amis retraités, l&apos;ANARS est notre maison commune.
                  Nous sommes les gardiens d&apos;une histoire exceptionnelle — celle des bâtisseurs
                  des télécommunications sénégalaises. Restez engagés, participez activement à notre
                  vie associative, et contribuez à faire de l&apos;ANARS une référence nationale de
                  solidarité et de transmission. Le meilleur de notre association se construit
                  ensemble, chaque jour.&rdquo;
                </p>
                <p className="text-[#1B3A6B] font-semibold italic text-sm">
                  — Mamadou Diop, Président de l&apos;ANARS
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8 ── GALERIE SOUVENIRS */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-[#1B3A6B]">Souvenirs en images</h2>
                <div className="w-10 h-1 bg-[#F97316] rounded mt-1" />
              </div>
              <a href="#" className="text-[#F97316] text-sm font-semibold hover:underline">
                Voir toute la galerie →
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {galeriePhotos.map((photo, i) => (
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
                      <span className="text-white text-lg font-bold">+25 photos</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9 ── CTA BANNIÈRE */}
        <section className="bg-[#1B3A6B] py-16 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                <Users size={28} className="text-white" />
              </div>
            </div>
            <h2 className="text-white text-3xl font-bold mb-3">
              Rejoignez la grande famille ANARS
            </h2>
            <p className="text-blue-200 text-base mb-8 max-w-xl mx-auto">
              Vous êtes un ancien de la SONATEL ? Rejoignez nos 850 membres et participez
              à la vie d&apos;une association dynamique, solidaire et engagée.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#F97316] text-white font-bold px-8 py-4 rounded-full hover:bg-orange-600 transition-colors text-base"
            >
              <Star size={18} />
              Devenir membre
            </a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
