import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
  FaEnvelope,
  FaInstagram,
} from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { CONTACT, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "../data/site";

const INFO = [
  {
    icon: FaMapMarkerAlt,
    label: "Alamat",
    value: CONTACT.address,
    href: CONTACT.mapsUrl,
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: CONTACT.instagram,
    href: `https://instagram.com/${CONTACT.instagram.replace("@", "")}`,
  },
];

export default function Contact() {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Kontak"
          title="Lapar? Langsung Saja Hubungi Kami"
          desc="Pesan untuk acara kantor, study club, atau sekadar laper biasa — kami siap menumpuk untukmu."
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
          {INFO.map((item, i) => {
            const content = (
              <>
                <div className="rounded-2xl bg-leaf-soft p-3.5 text-pine">
                  <item.icon className="text-xl" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink/40">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-semibold text-pine">{item.value}</p>
                </div>
              </>
            );
            const cls =
              "flex items-center gap-4 rounded-2xl border border-leaf/15 bg-cream p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft";
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={cls}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={cls}>{content}</div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Big WA CTA */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] bg-pine p-10 text-center text-cream shadow-soft sm:p-14"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-leaf/30 blur-3xl" />
          <h3 className="text-2xl font-extrabold sm:text-3xl">
            Pesan Sekarang, Langsung Dibuatkan
          </h3>
          <p className="mx-auto mt-3 max-w-md text-cream/70">
            Klik tombol di bawah, pesanmu langsung terkirim ke WhatsApp kami.
            Tanpa aplikasi tambahan.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-leaf px-9 py-4 text-lg font-extrabold text-pine transition hover:-translate-y-1 hover:bg-leaf-light"
          >
            <FaWhatsapp className="text-2xl" />
            Pesan Sekarang
          </a>
        </motion.div>
      </div>
    </section>
  );
}
