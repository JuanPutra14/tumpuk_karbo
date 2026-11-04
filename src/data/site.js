// ============================================================
//  SEMUA DATA STATIS WEBSITE — EDIT SESUKA ANDA DI FILE INI
// ============================================================

// --- Nomor WhatsApp (ganti di sini saja, format: 628xxxxxxxxxx) ---
export const WHATSAPP_NUMBER = "6285716152597";
export const WHATSAPP_MESSAGE = "Halo Tumpuk Karbo! Saya mau pesan sandwich.";

export const BRAND = {
  name: "Tumpuk Karbo",
  tagline: "Karbo Ditumpuk, Kenyang Dimaksimalkan.",
  subtagline:
    "Sandwich roti tawar kotak premium — beef juicy, telur gurih, saus pedas, ditumpuk rapat dalam satu genggaman.",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Product", href: "#product" },
  { label: "Team", href: "#team" },
  { label: "Organization", href: "#organization" },
  { label: "Contact", href: "#contact" },
];

// --- Bahan sandwich (urutan dari atas ke bawah, sesuai exploded view) ---
export const INGREDIENTS = [
  {
    id: "roti-atas",
    name: "Roti Tawar",
    desc: "Roti tawar premium yang lembut, dipanggang ringan hingga harum.",
    badge: "Fresh Daily",
  },
  {
    id: "mayones",
    name: "Mayones",
    desc: "Mayones creamy yang melapisi tiap lapis dengan rasa gurih lembut.",
    badge: "Creamy",
  },
  {
    id: "saus",
    name: "Saus Pedas",
    desc: "Saus pedas signature Tumpuk Karbo — pedas mantap, nagih.",
    badge: "Signature",
  },
  {
    id: "timun",
    name: "Timun",
    desc: "Irisan timun segar yang memberi sensasi renyah dan dingin.",
    badge: "Segar",
  },
  {
    id: "selada",
    name: "Selada",
    desc: "Selada hijau crisp pilihan, kaya tekstur di setiap gigitan.",
    badge: "Crisp",
  },
  {
    id: "telur",
    name: "Telur",
    desc: "Telur dadar gurih, protein pendamping yang bikin kenyang lebih lama.",
    badge: "Protein",
  },
  {
    id: "beef",
    name: "Beef",
    desc: "Beef slice juicy yang dipanggang hingga bumbu meresap sempurna.",
    badge: "Juicy",
  },
  {
    id: "roti-bawah",
    name: "Roti Tawar",
    desc: "Lapisan roti penutup — tumpukan rapat, tidak berantakan.",
    badge: "Rapat",
  },
];

// --- Statistik kecil di About ---
export const STATS = [
  { value: "8", label: "Lapis Tumpukan" },
  { value: "100%", label: "Bahan Segar" },
  { value: "1", label: "Genggaman Pas" },
];

// --- Produk showcase ---
// --- Produk showcase ---
export const PRODUCTS = [
  {
    id: "original",
    name: "Tumpuk Original",
    desc: "Sandwich dengan beef, telur, selada, timun, saus pedas, dan mayones.",
    price: "Rp 10.000",
    highlight: true,
  },
];

// --- Team ---
// Taruh foto anggota di: src/assets/team/  (nama file harus sama dgn 'photo')
// Contoh: photo: 'budiman.jpg'  ->  src/assets/team/budiman.jpg
export const TEAM = [
  {
    name: "Juan Putra Omartio",
    role: "Direktur / Owner",
    desc: "Bertanggung jawab atas keseluruhan kegiatan bisnis, mengoordinasikan setiap bagian, serta mengambil keputusan utama selama pelaksanaan Entrepreneur Fair.",
    photo: "juan.png",
  },
  {
    name: "Waskitho Bayu Murty",
    role: "Manager Produksi",
    desc: "Bertanggung jawab atas persiapan bahan baku, proses pembuatan sandwich, kualitas produk, jumlah produk yang tersedia, serta kebersihan area produksi.",
    photo: "hito.png",
  },
  {
    name: "Khayangan Putri Hastiyadi",
    role: "Manager Keuangan",
    desc: "Bertanggung jawab dalam mengatur modal dan anggaran belanja, mencatat pemasukan dan pengeluaran, serta menghitung keuntungan dari hasil penjualan.",
    photo: "khayangan.png",
  },
  {
    name: "Fatih Kanz Al-Fajri",
    role: "Manager Purchase",
    desc: " Bertanggung jawab dalam mengelola pembelian bahan baku, memastikan ketersediaan bahan baku, serta mengatur proses pembelian agar kebutuhan produksi Tumpuk Karbo terpenuhi dengan baik. ",
    photo: "fatih.png",
  },
  {
    name: "Wiki Bintang Samudra",
    role: "Manager Marketing",
    desc: "Bertanggung jawab dalam mempromosikan produk, mengelola media sosial, menyiapkan materi promosi seperti banner dan poster, serta menarik minat konsumen untuk membeli produk.",
    photo: "wiki.png",
  },
];

// --- Struktur Organisasi (nested, bisa diubah sesuka hati) ---
export const ORGANIZATION = {
  name: "Juan",
  title: "Direktur / Owner",

  children: [
    {
      name: "Waskitho",
      title: "Manager Produksi",
      children: [],
    },
    {
      name: "Khayangan",
      title: "Manager Keuangan",
      children: [],
    },
    {
      name: "Fatih",
      title: "Manager Purchase",
      children: [],
    },
    {
      name: "Wiki",
      title: "Manager Marketing",
      children: [],
    },
  ],
};

// --- Kontak ---
export const CONTACT = {
  address: "Jl. Kali Abang Tengah, Bekasi, Jawa Barat",
  email: "tumpukkarbo@gmail.com",
  instagram: "@tumpukkarbo",
};
