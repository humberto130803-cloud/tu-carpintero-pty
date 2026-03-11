import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaWhatsapp, FaGift } from 'react-icons/fa'

export default function Promo() {
  return (
    <section className="py-16 bg-[#1A1A2E] relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Diagonal accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background: 'repeating-linear-gradient(-45deg, #E85D04, #E85D04 1px, transparent 1px, transparent 30px)',
        }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-gradient-to-r from-[#E85D04] to-[#FF7B2E] rounded-3xl p-8 md:p-12 text-center overflow-hidden shadow-2xl shadow-[#E85D04]/20"
        >
          {/* Background circles */}
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10" />
          <div className="absolute -left-8 -bottom-8 w-48 h-48 rounded-full bg-white/10" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaGift className="text-white/80 text-2xl" />
              <span className="text-white/90 text-sm font-semibold uppercase tracking-[0.3em]">
                Oferta Especial
              </span>
            </div>

            <h3
              className="text-4xl md:text-5xl text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              CONSULTA INICIAL<br />
              <span className="text-[#FFB703]">100% GRATIS</span>
            </h3>

            <p className="text-white/85 text-lg mb-8 max-w-lg mx-auto">
              Visita nuestro taller o comunícate por WhatsApp. Te damos una cotización sin costo ni compromiso. ¡Tu proyecto empieza con una conversación!
            </p>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#E85D04] font-bold px-10 py-4 rounded-full text-base transition-all duration-200 hover:bg-[#F5F0E8] shadow-xl hover:scale-105"
            >
              <FaWhatsapp className="text-xl text-[#25D366]" />
              Solicitar mi Consulta Gratis
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
