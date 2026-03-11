import { siteConfig } from '../siteConfig'
import { FaWhatsapp, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-[#0D0D1A] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span
                className="text-3xl tracking-widest text-[#E85D04]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                TU CARPINTERO{' '}
              </span>
              <span
                className="text-2xl tracking-widest text-[#FFB703]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                PTY
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Carpintería y ebanistería a medida en Panamá. Transformamos madera en espacios únicos para tu hogar y oficina.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-white text-sm uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Servicios
            </h4>
            <ul className="space-y-2 text-white/50 text-sm">
              {siteConfig.services.slice(0, 6).map((s, i) => (
                <li key={i}>
                  <a href="#servicios" className="hover:text-[#FFB703] transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white text-sm uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/50 text-sm">
                <FaMapMarkerAlt className="text-[#E85D04] mt-0.5 flex-shrink-0" />
                {siteConfig.address}
              </li>
              <li>
                <a
                  href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`}
                  className="flex items-center gap-3 text-white/50 hover:text-[#FFB703] text-sm transition-colors"
                >
                  <FaPhone className="text-[#386641] flex-shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/50 hover:text-[#25D366] text-sm transition-colors"
                >
                  <FaWhatsapp className="text-[#25D366] flex-shrink-0" />
                  WhatsApp: {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Tu Carpintero PTY. Todos los derechos reservados.
          </p>
          <p className="text-white/25 text-xs text-center sm:text-right">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E85D04]/60 hover:text-[#E85D04] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
