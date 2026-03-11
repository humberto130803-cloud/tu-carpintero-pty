import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#1A1A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#E85D04]" />
            <span className="text-[#FFB703] text-sm font-semibold uppercase tracking-[0.3em]">
              Encuéntranos
            </span>
            <div className="h-px w-12 bg-[#E85D04]" />
          </div>
          <h2
            className="text-5xl md:text-6xl text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            VISÍTANOS O<br />
            <span className="text-[#E85D04]">ESCRÍBENOS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Address */}
            <div className="flex items-start gap-4 bg-[#16213E] rounded-2xl p-6 border border-white/5">
              <div className="w-11 h-11 rounded-xl bg-[#E85D04] flex items-center justify-center text-white flex-shrink-0">
                <FaMapMarkerAlt className="text-lg" />
              </div>
              <div>
                <h4
                  className="text-white text-sm uppercase tracking-widest mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Dirección
                </h4>
                <p className="text-white/70 text-sm">{siteConfig.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 bg-[#16213E] rounded-2xl p-6 border border-white/5">
              <div className="w-11 h-11 rounded-xl bg-[#386641] flex items-center justify-center text-white flex-shrink-0">
                <FaPhone className="text-lg" />
              </div>
              <div>
                <h4
                  className="text-white text-sm uppercase tracking-widest mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Teléfono
                </h4>
                <a
                  href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`}
                  className="text-[#FFB703] font-semibold hover:text-[#E85D04] transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-4 bg-[#16213E] rounded-2xl p-6 border border-white/5">
              <div className="w-11 h-11 rounded-xl bg-[#25D366] flex items-center justify-center text-white flex-shrink-0">
                <FaWhatsapp className="text-xl" />
              </div>
              <div>
                <h4
                  className="text-white text-sm uppercase tracking-widest mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  WhatsApp
                </h4>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] font-semibold hover:underline"
                >
                  {siteConfig.phone}
                </a>
                <p className="text-white/40 text-xs mt-1">Escríbenos para un presupuesto gratis</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 bg-[#16213E] rounded-2xl p-6 border border-white/5">
              <div className="w-11 h-11 rounded-xl bg-[#FFB703] flex items-center justify-center text-[#1A1A2E] flex-shrink-0">
                <FaClock className="text-lg" />
              </div>
              <div className="w-full">
                <h4
                  className="text-white text-sm uppercase tracking-widest mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Horario
                </h4>
                <div className="space-y-1">
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-white/60">{h.day}</span>
                      <span className={h.time === 'Cerrado' ? 'text-red-400' : 'text-white/90'}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-white/30 text-xs mt-3">* Confirmar horario con el propietario</p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl overflow-hidden h-96 lg:h-full min-h-[400px] border border-white/10"
          >
            <iframe
              title="Ubicación Tu Carpintero PTY"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126107.79!2d-79.59!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8da2d7e5fa1%3A0x6bcce4ae6aae7de6!2sPanam%C3%A1!5e0!3m2!1ses!2spa!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
