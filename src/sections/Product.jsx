import { motion } from "framer-motion";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import SandwichExploded from "../components/SandwichExploded";
import { PRODUCTS, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "../data/site";

export default function Product() {
  const waLink = (product) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo Tumpuk Karbo! Saya mau pesan ${product}.`)}`;

  return (
    <section id="product" className="overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Produk Kami"
          title="Satu Sandwich, Delapan Lapis"
          desc="Ini bagian favorit kami. Klik isi-nya lalu klik bahannya dan lihat apa saja yang kami tumpuk di dalamnya — lapis per lapis."
        />

        {/* Sandwich interactive showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex justify-center"
        >
          <SandwichExploded width={300} />
        </motion.div>

        {/* Kartu produk */}
        <div className="mt-24 flex justify-center">
          {PRODUCTS.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="relative flex w-full max-w-md flex-col rounded-3xl bg-pine p-8 text-cream shadow-soft"
            >
              <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-amber px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                <FaStar />
                Best Seller
              </span>

              {/* mini stack icon */}
              <div className="mb-5 flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="h-2 w-8 rounded-full bg-leaf-light"
                    style={{ opacity: 1 - d * 0.3 }}
                  />
                ))}
              </div>

              <h3 className="text-xl font-extrabold text-cream">{p.name}</h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/75">
                {p.desc}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-extrabold text-leaf-light">
                  {p.price}
                </span>

                <a
                  href={waLink(p.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-2.5 text-sm font-bold text-pine transition hover:bg-leaf-light"
                >
                  <FaWhatsapp />
                  Pesan
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
