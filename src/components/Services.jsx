import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaCouch, FaDoorOpen, FaTable, FaWrench, FaTree, FaHome } from 'react-icons/fa'
import { MdKitchen } from 'react-icons/md'

const iconMap = {
  sofa: <FaCouch />,
  closet: <FaHome />,
  kitchen: <MdKitchen />,
  door: <FaDoorOpen />,
  desk: <FaHome />,
  floor: <FaTree />,
  table: <FaTable />,
  restore: <FaWrench />,
}

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#16213E] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#E85D04]/5 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#386641]/5 translate-x-1/2 translate-y-1/2" />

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
            <div className="h-px w-12 bg-[#E85D04]" />
            <span className="text-[#FFB703] text-sm font-semibold uppercase tracking-[0.3em]">
              Lo que hacemos
            </span>
            <div className="h-px w-12 bg-[#E85D04]" />
          </div>
          <h2
            className="text-5xl md:text-6xl text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            NUESTROS SERVICIOS
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Trabajamos en madera y melamine para crear piezas únicas que se adaptan perfectamente a tu espacio y presupuesto.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/60 to-transparent" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-[#E85D04] flex items-center justify-center text-white text-lg">
                    {iconMap[service.icon]}
                  </div>
                  <h3
                    className="text-lg text-white leading-tight"
                    style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
                  >
                    {service.title.toUpperCase()}
                  </h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-24 overflow-hidden">
                  {service.description}
                </p>
              </div>
              {/* Hover border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#E85D04]/50 transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#386641] hover:bg-[#4E9155] text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 shadow-lg hover:scale-105"
          >
            ¿Tienes un proyecto en mente? ¡Contáctanos!
          </a>
        </motion.div>
      </div>
    </section>
  )
}
