import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  Users,
  ChevronRight,
  Heart,
  Music,
  Megaphone,
  BookOpen,
  MapPin,
  Shield,
  Check,
  FileText,
  Mail,
  Star,
  UserCircle2,
  HandHeart,
  PenLine,
  Wallet,
  ClipboardList,
  CalendarDays,
  Crown,
} from 'lucide-react'

/* ─── DATA ─────────────────────────────────────────────────────────── */

const orgChart = [
  {
    role: 'Secrétaire Général',
    name: 'Ibrahima Fall',
    icon: PenLine,
  },
  {
    role: 'Trésorier Général',
    name: 'Abdoulaye Sow',
    icon: Wallet,
  },
  {
    role: "Secrétaire à l'Organisation",
    name: 'Awa Ndiaye',
    icon: ClipboardList,
  },
  {
    role: 'Secrétaire à la Communication',
    name: 'Cheikh Tidiane Diallo',
    icon: Megaphone,
  },
  {
    role: 'Secrétaire aux Activités',
    name: 'Fatoumata Ba',
    icon: CalendarDays,
  },
]

const membres = [
  {
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    nom: 'Mamadou Diop',
    poste: 'Président',
    icon: Crown,
    desc: "Coordonne les activités de l'ANARS et représente l'association auprès des institutions.",
  },
  {
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    nom: 'Ibrahima Fall',
    poste: 'Secrétaire Général',
    icon: PenLine,
    desc: "Assure la gestion administrative et le bon fonctionnement de l'association.",
  },
  {
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    nom: 'Abdoulaye Sow',
    poste: 'Trésorier Général',
    icon: Wallet,
    desc: 'Gère les finances et veille à la transparence dans la gestion des ressources.',
  },
  {
    photo: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=200',
    nom: 'Awa Ndiaye',
    poste: "Secrétaire à l'Organisation",
    icon: ClipboardList,
    desc: "Planifie et coordonne les événements et activités de l'association.",
  },
  {
    photo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=200',
    nom: 'Cheikh T. Diallo',
    poste: 'Secrétaire à la Communication',
    icon: Megaphone,
    desc: "Gère la communication interne et externe de l'ANARS.",
  },
  {
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    nom: 'Fatoumata Ba',
    poste: 'Secrétaire aux Activités',
    icon: CalendarDays,
    desc: 'Organise et anime les activités culturelles, sportives et sociales.',
  },
]

const commissions = [
  {
    icon: Heart,
    titre: 'Commission Solidarité & Entraide',
    desc: "Accompagne les membres en difficulté et organise des actions de soutien mutuel.",
  },
  {
    icon: Music,
    titre: 'Commission Activités Culturelles',
    desc: "Organise sorties culturelles, voyages et activités de loisirs pour les membres.",
  },
  {
    icon: Megaphone,
    titre: 'Commission Communication',
    desc: "Assure la diffusion des informations et la visibilité de l'association.",
  },
  {
    icon: CalendarDays,
    titre: 'Commission Événements',
    desc: "Planifie et organise les assemblées, cérémonies et événements officiels.",
  },
  {
    icon: HandHeart,
    titre: 'Commission Assistance Sociale',
    desc: "Intervient auprès des membres malades, en deuil ou dans le besoin.",
  },
  {
    icon: BookOpen,
    titre: 'Commission Mémoire & Archives',
    desc: "Préserve l'histoire de l'ANARS et le patrimoine des retraités de la SONATEL.",
  },
]

const regions = [
  'Dakar', 'Thiès', 'Saint-Louis', 'Diourbel',
  'Kaolack', 'Ziguinchor', 'Tambacounda', 'Kolda',
  'Fatick', 'Louga', 'Matam', 'Kaffrine',
]

const gouvernance = [
  "Assemblées Générales annuelles ouvertes à tous les membres",
  "Publication régulière des comptes et bilans financiers",
  "Élections démocratiques tous les 3 ans",
  "Commission de contrôle indépendante",
  "Statuts et règlement intérieur accessibles",
]

/* ─── PAGE ─────────────────────────────────────────────────────────── */

export default function BureauPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">

        {/* 1 ── HERO */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400')" }}
          />
          <div className="absolute inset-0 bg-[#1B3A6B] opacity-80" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
            {/* Text */}
            <div className="flex-1">
              <nav className="flex items-center gap-1.5 text-blue-200 text-sm mb-4">
                <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
                <ChevronRight size={14} className="opacity-60" />
                <span className="text-white font-medium">Bureau</span>
              </nav>
              <h1 className="text-white text-4xl md:text-5xl font-bold mb-3 leading-tight">
                Le Bureau de l&apos;ANARS
              </h1>
              <div className="w-16 h-1 bg-[#F97316] rounded mb-4" />
              <p className="text-blue-100 text-lg max-w-xl">
                Une équipe engagée au service de tous les retraités de la SONATEL.
              </p>
            </div>
            {/* Group photo */}
            <div className="flex-shrink-0 hidden md:block">
              <div className="relative w-72 h-52 rounded-2xl overflow-hidden shadow-xl border-4 border-white/20">
                <Image
                  src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=600"
                  alt="Bureau ANARS"
                  fill
                  className="object-cover"
                  sizes="288px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2 ── NOTRE RÔLE */}
        <section className="bg-white py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-8 flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-14 h-14 rounded-full bg-[#1B3A6B] flex items-center justify-center flex-shrink-0">
                <Users size={26} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1B3A6B] mb-3">Notre rôle</h2>
                <p className="text-gray-600 leading-relaxed mb-2">
                  Le Bureau de l&apos;ANARS est l&apos;organe exécutif élu par l&apos;Assemblée
                  Générale. Il est chargé de mettre en œuvre les décisions de l&apos;association,
                  de gérer les affaires courantes et de représenter l&apos;ANARS auprès des
                  partenaires et institutions.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Composé de membres élus pour un mandat de trois ans, il assure la défense
                  des intérêts des retraités, l&apos;organisation des activités sociales et culturelles,
                  et la bonne gouvernance de l&apos;association.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3 ── ORGANIGRAMME */}
        <section className="bg-[#F8FAFC] py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-1 h-8 bg-[#F97316] rounded-full flex-shrink-0" />
              <h2 className="text-3xl font-bold text-[#1B3A6B]">Notre organisation</h2>
            </div>

            {/* Président */}
            <div className="flex flex-col items-center">
              <div className="bg-[#1B3A6B] rounded-2xl px-10 py-5 flex flex-col items-center shadow-md w-56 text-center">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-2">
                  <UserCircle2 size={24} className="text-white" />
                </div>
                <div className="text-blue-200 text-xs font-semibold uppercase tracking-wide mb-1">Président</div>
                <div className="text-white font-bold text-base">Mamadou Diop</div>
              </div>

              {/* Vertical stem */}
              <div className="w-0.5 h-8 bg-[#1B3A6B]/30" />

              {/* Horizontal bar */}
              <div className="relative w-full flex justify-center">
                <div className="absolute top-0 left-[8%] right-[8%] h-0.5 bg-[#1B3A6B]/30" />
              </div>

              {/* 5 cards */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-0.5">
                {orgChart.map((item) => (
                  <div key={item.role} className="flex flex-col items-center">
                    {/* Vertical drop line */}
                    <div className="w-0.5 h-6 bg-[#1B3A6B]/30" />
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 w-full text-center hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center mx-auto mb-2">
                        <item.icon size={18} className="text-[#1B3A6B]" />
                      </div>
                      <div className="text-gray-500 text-[11px] leading-snug mb-1">{item.role}</div>
                      <div className="text-[#1B3A6B] font-bold text-xs">{item.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4 ── LE BUREAU – GRILLE MEMBRES */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#1B3A6B] mb-2">Le Bureau</h2>
              <div className="w-12 h-1 bg-[#F97316] rounded mx-auto" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {membres.map((m) => (
                <div
                  key={m.nom}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow"
                >
                  <div className="relative mb-4 flex-shrink-0">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-[#EEF2FF]">
                      <Image
                        src={m.photo}
                        alt={m.nom}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    {/* Icône poste en badge */}
                    <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#1B3A6B] border-2 border-white flex items-center justify-center">
                      <m.icon size={13} className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-[#1B3A6B] font-bold text-base mb-0.5">{m.nom}</h3>
                  <div className="text-[#F97316] text-xs font-semibold mb-3">{m.poste}</div>
                  <p className="text-gray-500 text-xs leading-relaxed flex-1 mb-4">{m.desc}</p>
                  <button className="flex items-center gap-1.5 text-[#2563EB] text-xs font-medium hover:text-[#1B3A6B] transition-colors">
                    <Mail size={13} />
                    Contacter
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 ── NOS COMMISSIONS */}
        <section className="bg-[#F8FAFC] py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#1B3A6B] mb-2">Nos commissions</h2>
              <div className="w-12 h-1 bg-[#F97316] rounded mx-auto" />
              <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">
                Des groupes de travail thématiques animés par des membres bénévoles engagés.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {commissions.map((c) => (
                <div
                  key={c.titre}
                  className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col relative overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-4 flex-shrink-0">
                    <c.icon size={20} className="text-[#1B3A6B]" />
                  </div>
                  <h4 className="text-[#1B3A6B] font-bold text-sm mb-2 leading-snug">{c.titre}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed flex-1">{c.desc}</p>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#F97316] rounded-b-xl" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6 ── RÉGIONS + GOUVERNANCE */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Gauche – Représentation régionale */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-7 bg-[#F97316] rounded-full flex-shrink-0" />
                <h2 className="text-2xl font-bold text-[#1B3A6B]">Notre représentation régionale</h2>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-5">
                {regions.map((r) => (
                  <div key={r} className="flex items-center gap-2 text-gray-600 text-sm py-1.5 border-b border-gray-100">
                    <MapPin size={13} className="text-[#F97316] flex-shrink-0" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#EEF2FF] border border-blue-100 rounded-xl px-5 py-4 flex items-start gap-3">
                <MapPin size={18} className="text-[#1B3A6B] flex-shrink-0 mt-0.5" />
                <p className="text-[#1B3A6B] text-sm leading-relaxed">
                  L&apos;ANARS est présente dans toutes les <strong>14 régions administratives</strong> du
                  Sénégal à travers ses délégués régionaux.
                </p>
              </div>
            </div>

            {/* Droite – Gouvernance & Transparence */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-7 bg-[#F97316] rounded-full flex-shrink-0" />
                <h2 className="text-2xl font-bold text-[#1B3A6B]">Gouvernance &amp; Transparence</h2>
              </div>
              <div className="flex items-start gap-3 bg-[#EEF2FF] rounded-xl p-4 mb-5">
                <Shield size={22} className="text-[#1B3A6B] flex-shrink-0 mt-0.5" />
                <p className="text-gray-600 text-sm leading-relaxed">
                  L&apos;ANARS s&apos;engage à respecter les principes de bonne gouvernance,
                  de transparence et de démocratie interne dans toutes ses activités.
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                {gouvernance.map((g, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                    <span className="w-5 h-5 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} className="text-white" />
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
              {/* Card statuts */}
              <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-4 hover:border-[#2563EB] hover:shadow-sm transition-all cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-[#1B3A6B]" />
                </div>
                <div className="flex-1">
                  <div className="text-[#1B3A6B] font-bold text-sm">Consultez nos statuts</div>
                  <div className="text-gray-400 text-xs">Statuts et règlement intérieur de l&apos;ANARS</div>
                </div>
                <ChevronRight size={16} className="text-gray-400 group-hover:text-[#2563EB] transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* 7 ── CTA BANNIÈRE */}
        <section className="bg-[#1B3A6B] py-16 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                <Users size={28} className="text-white" />
              </div>
            </div>
            <h2 className="text-white text-3xl font-bold mb-3">
              Ensemble, continuons à bâtir l&apos;avenir&nbsp;!
            </h2>
            <p className="text-blue-200 text-base mb-8 max-w-xl mx-auto">
              Rejoignez nos 850 membres actifs et participez à la vie d&apos;une association
              dynamique, solidaire et engagée pour les retraités de la SONATEL.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#F97316] text-white font-bold px-8 py-4 rounded-full hover:bg-orange-600 transition-colors text-base"
            >
              <Star size={18} />
              Devenir membre
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
