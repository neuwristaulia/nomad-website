import type { Service } from "@/types";

export const SITE_META = {
  title: "Nomad | Architecture & Interior Design Studio",
  description:
    "Nomad Studio adalah studio arsitektur dan interior premium yang menghadirkan ruang elegan dan fungsional untuk klien di seluruh Indonesia.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: Service[] = [
  {
    id: "architecture",
    title: "Desain Arsitektur",
    description:
      "Menciptakan desain bangunan yang berani, fungsional, dan harmonis dengan lingkungan sekitar.",
    icon: "architecture",
  },
  {
    id: "interior",
    title: "Desain Interior",
    description:
      "Transformasi interior dengan material premium, pencahayaan yang tepat, dan nuansa modern.",
    icon: "interior",
  },
  {
    id: "planning",
    title: "Perencanaan Tata Ruang",
    description:
      "Mengoptimalkan sirkulasi dan kegunaan ruang untuk menciptakan pengalaman yang elegan.",
    icon: "planning",
  },
  {
    id: "project",
    title: "Manajemen Proyek",
    description:
      "Pendampingan penuh dari konsep hingga penyelesaian untuk hasil yang presisi dan terukur.",
    icon: "project",
  },
];

export const PROJECTS = [
  {
    slug: "casa-house",
    title: "Casa House",
    subtitle: "Residensial Modern",
    category: "Residensial",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
    ],
    client: "Keluarga Hadi",
    location: "Jakarta Selatan",
    year: "2025",
    area: "420 m²",
    description:
      "Casa House adalah proyek hunian premium yang menggabungkan proporsi arsitektural bersih dengan kehangatan material alami.",
  },
  {
    slug: "cork-trees-house",
    title: "Cork Trees House",
    subtitle: "Hunian Kontemporer",
    category: "Residensial",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1600",
    gallery: [
      "https://images.unsplash.com/photo-1613490908592-54c7d0d04c4b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
    ],
    client: "Rumah Keluarga Santoso",
    location: "Bandung",
    year: "2024",
    area: "360 m²",
    description:
      "Cork Trees House menampilkan peleburan indoor-outdoor melalui struktur transparan dan material hangat.",
  },
  {
    slug: "salisbury-house",
    title: "Salisbury House",
    subtitle: "Ruang Komersial",
    category: "Komersial",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&q=80&w=1200",
    ],
    client: "Salisbury Studio",
    location: "Bali",
    year: "2023",
    area: "520 m²",
    description:
      "Salisbury House adalah ruang pertemuan bergaya boutique dengan komposisi kontras dan tekstur elegan.",
  },
];

export const PRICING_PACKAGES = [
  {
    title: "Desain Konseptual",
    value: "IDR 25.000.000",
    description:
      "Solusi awal untuk membentuk identitas ruang dan arah desain proyek Anda.",
    features: [
      "Konsultasi awal & analisis site",
      "Konsep desain arsitektur/interior",
      "Moodboard dan sketsa desain",
      "Visualisasi 3D dasar",
      "Revisi desain hingga 2 kali",
    ],
    popular: false,
  },
  {
    title: "Paket Komprehensif",
    value: "IDR 75.000.000",
    description:
      "Pendekatan lengkap mulai dari konsep hingga gambar kerja detail untuk realisasi proyek.",
    features: [
      "Semua layanan Paket Konseptual",
      "Pengembangan desain lanjutan",
      "Visualisasi 3D photorealistic",
      "Dokumen gambar kerja lengkap",
      "Rencana anggaran biaya (RAB)",
      "Revisi desain hingga 4 kali",
    ],
    popular: true,
  },
];

export const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    role: "CEO, Tech Inovasi",
    quote:
      "Nomad Studio mengubah ruang kami menjadi lingkungan kerja yang elegan dan produktif. Detail dan penyelesaian mereka luar biasa.",
  },
  {
    name: "Siti Rahmawati",
    role: "Pemilik Rumah, Casa House",
    quote:
      "Tim mereka menangkap visi kami dengan sempurna dan menghadirkan rumah yang terasa hangat sekaligus modern.",
  },
  {
    name: "Andi Wijaya",
    role: "Direktur, Retail Group",
    quote:
      "Desain flagship store kami mendapatkan pujian banyak pelanggan. Prosesnya profesional dan terstruktur.",
  },
];

export const CAREER_OPENINGS = [
  {
    title: "Arsitek Senior",
    type: "Full-time",
    description:
      "Bertanggung jawab untuk mengembangkan konsep desain, dokumentasi, dan koordinasi proyek klien premium.",
  },
  {
    title: "Arsitek Junior",
    type: "Full-time",
    description:
      "Mendukung tim desain dalam produksi presentasi, model, dan dokumen teknis.",
  },
  {
    title: "Desainer Interior",
    type: "Full-time",
    description:
      "Merancang interior yang memberikan keseimbangan antara estetika, kenyamanan, dan fungsi.",
  },
  {
    title: "Magang Desain",
    type: "Internship",
    description:
      "Kesempatan belajar dalam tim desain sambil terlibat dalam proyek arsitektur dan interior.",
  },
];

export const MISSION_VISION = [
  {
    title: "Misi",
    content:
      "Memberikan solusi desain yang elegan, personal, dan tahan lama melalui pendekatan kolaboratif.",
  },
  {
    title: "Visi",
    content:
      "Menjadi studio yang dikenal dengan desain arsitektur dan interior yang bermakna dan modern di Indonesia.",
  },
  {
    title: "Nilai Kami",
    content:
      "Integritas, inovasi, ketelitian, dan pengalaman pengguna menjadi dasar setiap keputusan kami.",
  },
];

export const STATS = [
  { value: "150+", label: "Proyek Selesai" },
  { value: "10+", label: "Tahun Pengalaman" },
  { value: "25+", label: "Klien Korporat" },
  { value: "98%", label: "Kepuasan Klien" },
];

export const CONTACT_INFO = {
  address:
    "Jl. Papa Biru, Kota Malang, Jawa Timur",
  email: "hello@nomadstudio.com",
  phone: "+62 811 2345 6789",
};

export const FAQ_ITEMS = [
  {
    question: "Berapa lama proses desain selesai?",
    answer:
      "Durasi bergantung pada skala proyek. Umumnya fase konseptual membutuhkan 3-4 minggu, sedangkan paket penuh dapat memakan 8-12 minggu.",
  },
  {
    question: "Apakah Nomad Studio menangani renovasi?",
    answer:
      "Ya. Kami menangani proyek renovasi dengan pendekatan yang menyeimbangkan struktur lama dan estetika modern.",
  },
  {
    question: "Apakah ada layanan konsultasi material?",
    answer:
      "Kami menyediakan rekomendasi material premium yang ramah lingkungan dan selaras dengan konsep desain.",
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Facebook", href: "#" },
];
