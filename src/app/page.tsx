import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Mission from '@/components/sections/Mission'
import Valeurs from '@/components/sections/Valeurs'
import Actualites from '@/components/sections/Actualites'
import Evenements from '@/components/sections/Evenements'
import Galerie from '@/components/sections/Galerie'
import MotPresident from '@/components/sections/MotPresident'

export default function Home() {
  return (
    <>
      <Header />

      {/* Offset for fixed header */}
      <main className="pt-[72px]">
        <Hero />
        <Mission />
        <Valeurs />

        {/* 2-column section: Actualités + Événements */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Actualites />
            <Evenements />
          </div>
        </section>

        <Galerie />
        <MotPresident />
      </main>

      <Footer />
    </>
  )
}
