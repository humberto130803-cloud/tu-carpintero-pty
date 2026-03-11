import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi'

const faqs = [
  {
    q: '¿Hacen trabajos a domicilio en toda la Ciudad de Panamá?',
    a: 'Sí, atendemos proyectos en toda la Ciudad de Panamá y área metropolitana. Coordinamos visita al sitio para tomar medidas y evaluar el trabajo sin costo adicional.',
  },
  {
    q: '¿Cuánto tiempo tarda la fabricación de un mueble a medida?',
    a: 'Depende del proyecto. Un closet estándar puede estar listo en 1-2 semanas. Una cocina completa puede tomar 3-4 semanas. Siempre te damos un tiempo estimado antes de iniciar.',
  },
  {
    q: '¿Trabajan con madera sólida y con melamine?',
    a: 'Trabajamos con ambos materiales según las preferencias del cliente y el presupuesto disponible. Asesoramos sobre cuál es la mejor opción para cada proyecto.',
  },
  {
    q: '¿Dan garantía en sus trabajos?',
    a: 'Sí, todos nuestros trabajos tienen garantía. Si algo no queda bien o hay un problema de calidad, lo resolvemos sin costo adicional.',
  },
  {
    q: '¿Cómo solicito un presupuesto?',
    a: 'La forma más rápida es escribirnos por WhatsApp. Puedes enviarnos fotos del espacio, medidas (si las tienes) e ideas de lo que buscas. La cotización es completamente gratis.',
  },
  {
    q: '¿Tienen taller físico donde puedo ver muestras?',
    a: 'Sí, estamos ubicados en C. 125 A Oeste, Panamá. Puedes visitarnos para ver muestras de materiales y trabajos realizados. Recomendamos llamar antes para coordinar la visita.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border-b border-white/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="text-white/90 font-medium text-base pr-4">{faq.q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 text-[#E85D04] text-xl"
        >
          <HiChevronDown />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/60 text-sm leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-[#16213E]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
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
              Preguntas frecuentes
            </span>
            <div className="h-px w-12 bg-[#E85D04]" />
          </div>
          <h2
            className="text-5xl md:text-6xl text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿TIENES DUDAS?
          </h2>
          <p className="text-white/50 mt-3">Aquí respondemos las preguntas más comunes.</p>
        </motion.div>

        {/* Accordion */}
        <div className="bg-[#1A1A2E] rounded-2xl px-6 md:px-10 border border-white/5">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
