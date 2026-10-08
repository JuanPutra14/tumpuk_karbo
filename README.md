# Tumpuk Karbo — Company Profile

Frontend-only website branding & promosi sandwich **Tumpuk Karbo**.
React + Vite + Tailwind CSS + Framer Motion + React Icons. Tanpa backend.

## Menjalankan

```bash
npm install
npm run dev
```

## Cara Kustomisasi (semua di `src/data/site.js`)

- **Nomor WhatsApp** — ubah `WHATSAPP_NUMBER` (format `628xxxxxxxxxx`). Semua tombol
  "Pesan Sekarang" otomatis ikut berubah.
- **Team** — ubah array `TEAM` (nama, jabatan, deskripsi, nama file foto).
- **Bahan sandwich** — ubah array `INGREDIENTS` (urutan exploded view mengikuti array ini).
- **Struktur organisasi** — ubah object `ORGANIZATION` (bisa di-nest sesuka hati).
- **Produk & kontak** — ubah `PRODUCTS` dan `CONTACT`.

## Menaruh Logo & Foto

- Logo: simpan sebagai `src/assets/logo.png` (mendukung .svg/.jpg/.png, file apa pun
  bernama `logo.*`). Selama file belum ada, tampil logo teks "TK" sebagai fallback.
- Foto anggota: simpan di `src/assets/team/` dengan nama file yang sama dengan
  field `photo` di `src/data/site.js`. Selama foto belum ada, tampil avatar inisial.

## Struktur

```
src/
├── assets/
│   ├── logo.png          <- logo kamu
│   ├── sandwich/         (opsional, cadangan)
│   └── team/             <- foto anggota
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── BrandLogo.jsx
│   ├── SectionHeading.jsx
│   ├── SandwichLayer.jsx     <- visual tiap bahan (CSS murni)
│   ├── SandwichExploded.jsx  <- exploded view interaktif
│   └── OrgChart.jsx          <- struktur organisasi (HTML/CSS)
├── sections/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Product.jsx
│   ├── Team.jsx
│   ├── Organization.jsx
│   └── Contact.jsx
├── data/site.js          <- SEMUA data statis, edit di sini
├── utils/assets.js
├── App.jsx
├── main.jsx
└── index.css
```
