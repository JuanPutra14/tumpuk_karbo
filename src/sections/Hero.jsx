import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowDown } from 'react-icons/fa'
import { BRAND, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../data/site'
import SandwichLayer from '../components/SandwichLayer'
import BrandLogo from '../components/BrandLogo'

const EASE = [0.22, 1, 0.36, 1]
const LAYERS = ['roti-atas', 'mayo', 'saus', 'timun', 'selada', 'telur', 'beef', 'roti-bawah']

export default function Hero() {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-32 lg:min-h-screen lg:pt-36"
    >
      {/* dekorasi background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-leaf-soft blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-amber/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-8 lg:px-8">
        {/* Kiri: copywriting */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-pine-light shadow-card"
          >
            <BrandLogo className="h-5 w-5" />
            Sandwich Roti Tawar Kotak
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="text-5xl font-extrabold leading-[1.05] tracking-tight text-pine sm:text-6xl lg:text-7xl"
          >
            Tumpuk
            <span className="relative mx-2 inline-block text-leaf">
              Karbo
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 9C50 3 150 3 198 9"
                  stroke="#F4A259"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink/60"
          >
            {BRAND.subtagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 font-bold text-cream shadow-soft transition hover:-translate-y-0.5 hover:bg-pine-light"
            >
              <FaWhatsapp className="text-xl" />
              Pesan Sekarang
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-full border-2 border-pine/20 bg-white px-7 py-3.5 font-bold text-pine transition hover:border-pine"
            >
              Lihat Produk
              <FaArrowDown />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-sm font-semibold italic text-ink/40"
          >
            “{BRAND.tagline}”
          </motion.p>
        </div>

        {/* Kanan: sandwich animasi melayang */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="relative mx-auto w-fit"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative cursor-pointer"
            onClick={() => document.querySelector('#product')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {LAYERS.map((id, i) => (
              <motion.div
                key={id + i}
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.09, duration: 0.5, ease: EASE }}
                style={{ marginTop: i === 0 ? 0 : -12, zIndex: i }}
                className="relative"
              >
                <SandwichLayer id={id} width={330} compact />
              </motion.div>
            ))}
            <div className="mx-auto mt-4 h-5 w-[105%] rounded-[50%] bg-pine/15 blur-[8px]" />
          </motion.div>

          <motion.div
            animate={{ rotate: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-6 -top-8 rounded-2xl bg-amber px-4 py-2 text-sm font-extrabold text-white shadow-soft"
          >
            8 Lapis!
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
