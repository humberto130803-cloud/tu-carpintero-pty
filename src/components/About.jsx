import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaCheckCircle } from 'react-icons/fa'

const values = [
  'Calidad artesanal en cada pieza',
  'Atención personalizada al cliente',
  'Cumplimiento de tiempos acordados',
  'Precios justos y transparentes',
  'Materiales de primera calidad',
  'Garantía en todos nuestros trabajos',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#1A1A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80"
                alt="Carpintero trabajando"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/60 to-transparent" />
            </div>

            {/* Accent image */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-xl overflow-hidden border-4 border-[#1A1A2E] shadow-2xl hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=300&q=80"
                alt="Trabajo terminado"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Orange accent block */}
            <div
              className="absolute -top-6 -left-6 w-32 h-32 rounded-2xl bg-[#E85D04] opacity-20 hidden md:block"
            />

            {/* PTY badge */}
            <div className="absolute top-6 left-6 bg-[#E85D04] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              🇵🇦 Hecho en Panamá
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#E85D04]" />
              <span className="text-[#FFB703] text-sm font-semibold uppercase tracking-[0.3em]">
                Quiénes somos
              </span>
            </div>

            <h2
              className="text-5xl md:text-6xl text-white mb-6 leading-none"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              TU CARPINTERO<br />
              <span className="text-[#E85D04]">DE CONFIANZA</span>
            </h2>

            <p className="text-white/70 text-base leading-relaxed mb-4">
              Somos un taller de carpintería y ebanistería ubicado en Panamá, especializado en la fabricación de muebles y trabajos en madera a medida. Trabajamos directamente con cada cliente para entender sus necesidades y crear piezas únicas que transformen sus espacios.
            </p>
            <p className="text-white/70 text-base leading-relaxed mb-8">
              El nombre <strong className="text-white">"Tu Carpintero PTY"</strong> no es casualidad — somos <em>tu</em> carpintero: cercano, accesible, y comprometido con cada proyecto como si fuera el nuestro.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {values.map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-2 text-white/80 text-sm"
                >
                  <FaCheckCircle className="text-[#386641] text-base flex-shrink-0" />
                  {val}
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E85D04] hover:bg-[#FF7B2E] text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:scale-105"
            >
              Habla con Nosotros
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
