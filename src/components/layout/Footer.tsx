import { MapPin, Phone, Mail, MessageCircle, Share2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1B3A6B] text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 – Logo & slogan */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 flex-shrink-0" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="white" stroke="white" strokeWidth="2"/>
              <circle cx="24" cy="24" r="13" stroke="#1B3A6B" strokeWidth="1.5"/>
              <line x1="11" y1="24" x2="37" y2="24" stroke="#1B3A6B" strokeWidth="1.5"/>
              <ellipse cx="24" cy="24" rx="7" ry="13" stroke="#1B3A6B" strokeWidth="1.5"/>
              <path d="M13.5 18.5 Q24 15.5 34.5 18.5" stroke="#1B3A6B" strokeWidth="1" strokeLinecap="round"/>
              <path d="M13.5 29.5 Q24 32.5 34.5 29.5" stroke="#1B3A6B" strokeWidth="1" strokeLinecap="round"/>
              <circle cx="24" cy="11" r="2.5" fill="#F97316"/>
            </svg>
            <div>
              <div className="font-bold text-lg">ANARS</div>
              <div className="text-blue-200 text-[10px] leading-tight">
                Association Nationale des Agents Retraités de la SONATEL
              </div>
            </div>
          </div>
          <p className="text-blue-200 text-sm leading-relaxed">
            Fédérer, défendre et valoriser les agents retraités de la SONATEL depuis des
            décennies.
          </p>
          {/* Socials */}
          <div className="flex gap-3 mt-5">
            <a
              href="#"
              className="bg-white/10 hover:bg-[#F97316] rounded-full p-2 transition-colors"
              aria-label="Facebook"
            >
              <Share2 size={18} />
            </a>
            <a
              href="#"
              className="bg-white/10 hover:bg-[#F97316] rounded-full p-2 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="mailto:contact@anars.sn"
              className="bg-white/10 hover:bg-[#F97316] rounded-full p-2 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Column 2 – Liens utiles */}
        <div>
          <h4 className="font-bold text-base mb-4 border-b border-white/20 pb-2">Liens utiles</h4>
          <ul className="space-y-2 text-sm text-blue-200">
            {['Accueil', 'À propos', 'Bureau', 'Actualités', 'Événements', 'Galerie'].map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-[#F97316] transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 – Nos services */}
        <div>
          <h4 className="font-bold text-base mb-4 border-b border-white/20 pb-2">Nos services</h4>
          <ul className="space-y-2 text-sm text-blue-200">
            {[
              'Espace membres',
              'Aide sociale',
              'Activités culturelles',
              'Formation & ateliers',
              'Excursions & voyages',
            ].map((s) => (
              <li key={s}>
                <a href="#" className="hover:text-[#F97316] transition-colors">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 – Contact */}
        <div>
          <h4 className="font-bold text-base mb-4 border-b border-white/20 pb-2">
            Contactez-nous
          </h4>
          <ul className="space-y-3 text-sm text-blue-200">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-[#F97316] flex-shrink-0 mt-0.5" />
              <span>Siège — Dakar, Sénégal</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#F97316] flex-shrink-0" />
              <a href="tel:+221338256464" className="hover:text-[#F97316] transition-colors">
                +221 33 825 64 64
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#F97316] flex-shrink-0" />
              <a
                href="mailto:contact@anars.sn"
                className="hover:text-[#F97316] transition-colors"
              >
                contact@anars.sn
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-[#F97316] flex-shrink-0" />
              <a href="https://wa.me/221771234567" className="hover:text-[#F97316] transition-colors">
                +221 77 123 45 67
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-300">
          <span>© 2024 ANARS – Tous droits réservés.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#F97316] transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-[#F97316] transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
