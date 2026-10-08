import { motion } from 'framer-motion'
import { FaLayerGroup, FaFire, FaHeart } from 'react-icons/fa'
import SectionHeading from '../components/SectionHeading'
import { STATS } from '../data/site'

const VALUES = [
  {
    icon: FaLayerGroup,
    title: 'Tumpukan Rapi',
    desc: 'Setiap lapis disusun presisi — roti, saus, isian — semua rapat dalam satu kotak.',
  },
  {
    icon: FaFire,
    title: 'Saus Pedas Signature',
    desc: 'Racikan saus pedas khas yang nggak bisa kamu temui di tempat lain.',
  },
  {
    icon: FaHeart,
    title: 'Dibuat Fresh',
    desc: 'Bahan segar setiap hari, dibuat setelah kamu pesan. Bukan stok lama.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Tentang Kami"
          title="Cerita di Balik Setiap Tumpukan"
          desc="Tumpuk Karbo lahir dari kecintaan pada roti tawar dan kepercayaan sederhana: makanan yang enak nggak harus ribet. Kami menumpuk karbo, protein, dan sayur segar dalam satu sandwich kotak yang praktis dibawa ke mana saja."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-leaf/15 bg-cream p-8 shadow-card transition"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-leaf-soft p-4 text-pine">
                <v.icon className="text-2xl" />
              </div>
              <h3 className="text-lg font-extrabold text-pine">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid grid-cols-3 gap-4 rounded-3xl bg-pine py-10 text-center text-cream"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-extrabold text-leaf-light sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cream/70 sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
