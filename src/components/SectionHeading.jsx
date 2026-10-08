import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, desc, align = 'center' }) {
  const alignClass = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignClass}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-leaf-soft px-4 py-1 text-xs font-bold uppercase tracking-widest text-pine-light">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-pine sm:text-4xl">{title}</h2>
      {desc && <p className="mt-4 leading-relaxed text-ink/60">{desc}</p>}
    </motion.div>
  )
}
