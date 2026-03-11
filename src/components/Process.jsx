import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Process() {
  return (
    <section
      id="proceso"
      className="py-24 relative overflow-hidden isolate"
      style={{
        WebkitTransform: 'translateZ(0)',
        background: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80') center/cover no-repeat`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1A1A2E]/92" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#FFB703]" />
            <span className="text-[#FFB703] text-sm font-semibold uppercase tracking-[0.3em]">
              Cómo trabajamos
            </span>
            <div className="h-px w-12 bg-[#FFB703]" />
          </div>
          <h2
            className="text-5xl md:text-6xl text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            NUESTRO PROCESO
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[calc(12.5%)] right-[calc(12.5%)] h-px bg-gradient-to-r from-[#E85D04] via-[#FFB703] to-[#386641]" />

          {siteConfig.process.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col items-center text-center"
            >
              {/* Circle */}
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full border-2 border-[#E85D04] bg-[#1A1A2E] flex items-center justify-center shadow-xl shadow-[#E85D04]/20">
                  <span
                    className="text-4xl text-[#E85D04]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {step.step}
                  </span>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FFB703]" />
              </div>

              <h3
                className="text-2xl text-white mb-3"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
              >
                {step.title.toUpperCase()}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E85D04] hover:bg-[#FF7B2E] text-white font-semibold px-10 py-4 rounded-full text-base transition-all duration-200 shadow-xl shadow-[#E85D04]/30 hover:scale-105"
          >
            Empezar mi Proyecto
          </a>
        </motion.div>
      </div>
    </section>
  )
}
