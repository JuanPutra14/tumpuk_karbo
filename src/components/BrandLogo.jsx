import { getLogoSrc } from "../utils/assets";

// Menampilkan src/assets/logo.png.
// Kalau file belum ada, otomatis tampil fallback teks.
export default function BrandLogo({ className = "h-10 w-10" }) {
  const src = getLogoSrc();
  if (!src) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-xl bg-pine text-cream font-extrabold text-lg`}
      >
        TK
      </div>
    );
  }
  return (
    <img
      src={src}
      alt="Tumpuk Karbo"
      className={`${className} object-contain`}
    />
  );
}
