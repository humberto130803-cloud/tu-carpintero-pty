import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const galleryItems = [
  {
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80',
    label: 'Sala de estar',
    span: 'col-span-2 row-span-2',
  },
  {
    img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&q=80',
    label: 'Closet a medida',
    span: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
    label: 'Cocina moderna',
    span: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700&q=80',
    label: 'Dormitorio',
    span: 'col-span-2',
  },
  {
    img: 'https://images.unsplash.com/photo-1565538420870-da08ff96a207?w=500&q=80',
    label: 'Escritorio',
    span: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1550226891-ef816aed4a98?w=500&q=80',
    label: 'Piso de madera',
    span: '',
  },
]

export default function Gallery() {
  return (
    <section className="py-24 bg-[#16213E]">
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
              Galería
            </span>
            <div className="h-px w-12 bg-[#E85D04]" />
          </div>
          <h2
            className="text-5xl md:text-6xl text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            NUESTROS TRABAJOS
          </h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-xl ${item.span}`}
            >
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span
                  className="text-white text-lg"
                  style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}
                >
                  {item.label.toUpperCase()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
