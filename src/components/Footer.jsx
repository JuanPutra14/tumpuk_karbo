import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { CONTACT, NAV_LINKS, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../data/site'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  return (
    <footer className="bg-pine text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col items-start gap-4">
          <BrandLogo className="h-12 w-12 rounded-xl bg-cream p-1.5" />
          <p className="text-sm leading-relaxed">
            Sandwich roti tawar kotak premium. Karbo ditumpuk, kenyang dimaksimalkan.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-cream">Navigasi</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-leaf-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-cream">Kontak</h4>
          <ul className="space-y-2 text-sm">
            <li>{CONTACT.address}</li>
            <li>{CONTACT.hours}</li>
            <li>{CONTACT.email}</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-cream">Ikuti Kami</h4>
          <div className="flex gap-3">
            <a
              href={`https://instagram.com/${CONTACT.instagram.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-cream/10 p-3 transition hover:bg-leaf"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-cream/10 p-3 transition hover:bg-leaf"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="rounded-full bg-cream/10 p-3 transition hover:bg-leaf"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Tumpuk Karbo. All rights reserved.
      </div>
    </footer>
  )
}
