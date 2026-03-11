import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaWhatsapp } from 'react-icons/fa'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#1A1A2E]/85" />
      {/* Diagonal stripe accent */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'repeating-linear-gradient(-55deg, #E85D04, #E85D04 2px, transparent 2px, transparent 40px)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#FFB703]" />
            <span className="text-[#FFB703] text-sm font-semibold uppercase tracking-[0.3em]">
              ¿Listo para empezar?
            </span>
            <div className="h-px w-12 bg-[#FFB703]" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl text-white mb-6 leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿TIENES UN PROYECTO<br />
            <span className="text-[#E85D04]">EN MENTE?</span>
          </h2>

          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            ¡Escríbenos hoy! Sin importar el tamaño del trabajo, estamos listos para ayudarte a crear el espacio que siempre soñaste.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#E85D04] text-white font-bold px-10 py-5 rounded-full text-lg shadow-2xl shadow-[#E85D04]/40"
            >
              <FaWhatsapp className="text-2xl" />
              Solicita tu Presupuesto Gratis
            </motion.a>
            <a
              href={`tel:+507${siteConfig.phone.replace(/-/g, '')}`}
              className="inline-flex items-center justify-center gap-3 border-2 border-white/30 hover:border-white text-white font-semibold px-10 py-5 rounded-full text-lg transition-all duration-200 hover:bg-white/5"
            >
              Llamar ahora: {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
