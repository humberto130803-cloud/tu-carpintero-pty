import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { HiArrowRight } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80')`,
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A2E]/95 via-[#1A1A2E]/80 to-[#1A1A2E]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-transparent to-transparent" />

      {/* Accent diagonal */}
      <div
        className="absolute right-0 top-0 h-full w-1/3 hidden lg:block"
        style={{
          background: 'linear-gradient(135deg, transparent 50%, rgba(232,93,4,0.12) 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-[#E85D04]" />
            <span className="text-[#FFB703] text-sm font-semibold uppercase tracking-[0.3em]">
              Tu Carpintero Panameño de Confianza
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="leading-none mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="block text-6xl sm:text-7xl lg:text-8xl text-white">
              MADERA QUE
            </span>
            <span className="block text-6xl sm:text-7xl lg:text-8xl text-[#E85D04]">
              TRANSFORMA
            </span>
            <span className="block text-6xl sm:text-7xl lg:text-8xl text-white">
              ESPACIOS
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-white/75 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg"
          >
            Fabricamos muebles, closets, cocinas y puertas a medida con acabados artesanales de primera calidad. Directo desde nuestro taller en Panamá.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#E85D04] hover:bg-[#FF7B2E] text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 shadow-lg shadow-[#E85D04]/30 hover:shadow-[#E85D04]/50 hover:scale-105"
            >
              <FaWhatsapp className="text-xl" />
              Solicita tu Presupuesto Gratis
            </a>
            <a
              href="#servicios"
              className="flex items-center justify-center gap-2 border-2 border-white/30 hover:border-[#FFB703] text-white hover:text-[#FFB703] font-semibold px-8 py-4 rounded-full text-base transition-all duration-200"
            >
              Ver Servicios
              <HiArrowRight />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
