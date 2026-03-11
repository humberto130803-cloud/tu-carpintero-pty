import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

export default function Reviews() {
  return (
    <section className="py-24 bg-[#1A1A2E]">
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
              Testimonios
            </span>
            <div className="h-px w-12 bg-[#E85D04]" />
          </div>
          <h2
            className="text-5xl md:text-6xl text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            LO QUE DICEN<br />
            <span className="text-[#E85D04]">NUESTROS CLIENTES</span>
          </h2>
        </motion.div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-[#16213E] rounded-2xl p-8 border border-white/5 hover:border-[#E85D04]/30 transition-all duration-300"
            >
              <FaQuoteLeft className="text-[#E85D04]/20 text-5xl mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <FaStar key={j} className="text-[#FFB703] text-sm" />
                ))}
              </div>

              <p className="text-white/75 text-base leading-relaxed mb-6">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E85D04] flex items-center justify-center text-white font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{review.name}</div>
                  <div className="text-white/40 text-xs">Cliente verificado</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-white/50 text-sm mb-4">¿Ya trabajaste con nosotros?</p>
          <a
            href="https://www.google.com/maps/place/Tu+Carpintero+PTY"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-[#FFB703] text-white/70 hover:text-[#FFB703] text-sm font-medium px-6 py-3 rounded-full transition-all duration-200"
          >
            Déjanos tu reseña en Google ⭐
          </a>
        </motion.div>
      </div>
    </section>
  )
}
