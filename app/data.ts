// Seluruh isi situs ada di berkas ini. Sumber: CV, README, dan laporan proyek.
// Foto hero: taruh satu berkas bernama foto-fajri.jpg (atau .png/.webp) di
// folder public/. Selama belum ada, ilustrasi inisial yang tampil.

import type { ToolIcon } from "./tool-icons";

export type Link = { label: string; href: string };

export const profile = {
  name: "Muhammad Fajri Firdaus",
  firstName: "Muhammad",
  shortName: "Fajri Firdaus",
  status: "Mahasiswa semester 7 Teknik Informatika, Institut Teknologi Sumatera",
  focus:
    "Saya membangun backend, mengolah data, dan melatih model machine learning.",
  roles: [
    "pengembang backend",
    "pengolah data",
    "pelatih model machine learning",
    "asisten pengajar",
  ],
  email: "fajrifirdaus15@gmail.com",
  github: "https://github.com/fajrifirdaus",
  linkedin: "https://www.linkedin.com/in/fajri-firdaus",
  // Taruh PDF tanpa nomor telepon, alamat, dan NIM di public/, lalu isi
  // misalnya "/cv-muhammad-fajri-firdaus.pdf". Tombol CV muncul otomatis.
  cv: null as string | null,
};

// Lencana yang melayang di sekitar potret.
export const heroBadges = [
  { icon: "server", title: "Backend", note: "Kerja praktik di BRIN" },
  { icon: "chart", title: "Data", note: "Titik panas 2020–2025" },
  { icon: "network", title: "Machine Learning", note: "Macro-F1 0,978" },
] as const;

export type ProjectVisual =
  | "talentry"
  | "neurodeck"
  | "sampah"
  | "angklung"
  | "titik-panas"
  | "daun-tebu"
  | "calopath"
  | "portal"
  | "diamond";

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  links: Link[];
  visual?: ProjectVisual;
  /** Tautan ke bagian interaktif di halaman ini */
  demo?: Link;
};

export const projects: Project[] = [
  // Hasil kerja praktik di BRIN: hanya halaman depan yang terbuka untuk umum.
  // Tanpa kode, tautan repo, atau halaman di balik login sampai ada izin.
  {
    id: "talentry",
    visual: "talentry",
    title: "Talentry",
    category: "Website rekomendasi karir",
    year: "2026",
    role: "REST API, integrasi sistem, dan pengujian di BRIN",
    description:
      "Website rekomendasi karir berbasis Outcome-Based Education yang mencocokkan capaian belajar mahasiswa dengan kebutuhan lowongan, hasil kerja tim tiga orang. Tampilannya dirancang rekan satu tim. Saya mengembangkan REST API untuk mahasiswa, perusahaan, kampus, dan admin, menghubungkannya dengan antarmuka dan layanan pencocokan, lalu menguji alur utamanya.",
    tech: ["Express 5", "TypeScript", "Prisma 6", "PostgreSQL", "Swagger"],
    links: [{ label: "Lihat situs", href: "https://talentryy.vercel.app" }],
    demo: { label: "Lihat di pengalaman", href: "#pengalaman" },
  },
  {
    id: "neurodeck",
    visual: "neurodeck",
    title: "NeuroDeck",
    category: "Aplikasi Android",
    year: "2026",
    role: "Lead developer, tim dua orang",
    description:
      "Materi kuliah yang ditempel menjadi 5–15 flashcard, lalu ulasannya dijadwalkan otomatis. Kartu tersimpan lokal dan bisa dipelajari tanpa internet.",
    tech: ["Kotlin Multiplatform", "Compose", "SQLDelight", "Ktor", "Gemini API"],
    links: [
      {
        label: "Kode",
        href: "https://github.com/fajrifirdaus/Proyek-Pengembangan-Aplikasi-Mobile",
      },
      { label: "Video demo", href: "https://youtu.be/nG4c4vRbHOY" },
    ],
    demo: { label: "Coba jadwalnya", href: "#neurodeck" },
  },
  {
    id: "sampah",
    visual: "sampah",
    title: "Klasifikasi Sampah",
    category: "Deep learning",
    year: "2026",
    role: "Model EVA-02 dan evaluasi, tim dua orang",
    description:
      "Mengenali lima jenis sampah dari foto untuk kompetisi kelas, dengan 2.753 gambar dan jumlah per kelas yang tidak seimbang.",
    tech: ["Python", "PyTorch", "timm", "Google Colab"],
    links: [
      {
        label: "Kode",
        href: "https://github.com/fajrifirdaus/DL-Studio-Proyek-2-Klasifikasi-Sampah",
      },
    ],
    demo: { label: "Lihat 413 fotonya", href: "#sampah" },
  },
  {
    id: "angklung",
    visual: "angklung",
    title: "AngklungGesture",
    category: "Web multimedia",
    year: "2026",
    role: "Pemrosesan gestur dan suara, tim tiga orang",
    description:
      "Memainkan angklung lewat kamera: jumlah jari memilih nada, goyangan tangan membunyikannya. Jeda deteksi menaikkan tampilan dari 21,1 ke 41,6 FPS di laptop uji.",
    tech: ["JavaScript", "MediaPipe", "Web Audio API", "Canvas"],
    links: [
      {
        label: "Coba langsung",
        href: "https://fajrifirdaus.github.io/2FP-Filter-STM/",
      },
      { label: "Kode", href: "https://github.com/fajrifirdaus/2FP-Filter-STM" },
      { label: "Video demo", href: "https://youtu.be/VY_ybrl9SfY" },
    ],
  },
  {
    id: "titik-panas",
    visual: "titik-panas",
    title: "Prediksi Titik Panas Kalimantan",
    category: "Machine learning",
    year: "2026",
    role: "Pemodelan XGBoost",
    description:
      "Prediksi jumlah titik panas harian di lima provinsi dari data satelit dan cuaca, dengan dasbor untuk melihat hasilnya.",
    tech: ["Python", "XGBoost", "Streamlit"],
    links: [
      {
        label: "Kode",
        href: "https://github.com/MarioSitepu/Kalimantan-HotSpots-Prediction",
      },
    ],
  },
  {
    id: "daun-tebu",
    visual: "daun-tebu",
    title: "Klasifikasi Penyakit Daun Tebu",
    category: "Deep learning",
    year: "2026",
    role: "Eksperimen augmentasi",
    description:
      "Implementasi ulang makalah MobileViT-v2 untuk 11 kelas. Gambar ini pratinjau augmentasi yang saya uji.",
    tech: ["PyTorch", "MobileViT-v2", "Google Colab"],
    links: [
      {
        label: "Kode",
        href: "https://github.com/SigitKurnia05/Tubes-Deep-Learning-",
      },
    ],
  },
  // Tugas besar Desain Interaksi. Yang ada hanya rancangan di Figma:
  // jangan tulis Lensa Kalori seolah-olah AI-nya sudah berjalan.
  {
    id: "calopath",
    visual: "calopath",
    title: "Calopath",
    category: "Desain aplikasi",
    year: "2025",
    role: "UI/UX designer",
    description:
      "Prototipe desain pelacak kalori Android, tim lima orang. Rancangannya menjawab tiga hambatan dari riset pengguna: pencatatan manual merepotkan, motivasi kurang, dan gizi sulit ditaksir. Lensa Kalori, pemindai makanannya, masih rancangan layar, bukan AI yang berjalan.",
    tech: ["Figma", "Google Form"],
    links: [
      {
        label: "Coba prototipe",
        href: "https://www.figma.com/proto/aiJ45JpLyTkt3jURsidkdC/Calopath?node-id=687-1793&t=7Ltp7DnBx956hmIx-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=552%3A1227&show-proto-sidebar=1",
      },
      {
        label: "Repo",
        href: "https://github.com/123140052-LouisHutabarat/Tugas-Besar-Desain-Interaksi-Kelompok-3",
      },
    ],
  },
  {
    id: "portal",
    visual: "portal",
    title: "Portal of Salvatior",
    category: "Game",
    year: "2025",
    role: "Desainer dan programmer game",
    description:
      "Petualangan top-down: astronot mencari tiga kristal untuk membuka portal keluar dari planet asing.",
    tech: ["Python", "Pygame"],
    links: [
      {
        label: "Kode",
        href: "https://github.com/fajrifirdaus/LAFASuhuy-PortalOfSalvatior",
      },
      { label: "Video demo", href: "https://youtu.be/uH6PpF52GZU" },
    ],
  },
  {
    id: "diamond",
    visual: "diamond",
    title: "Greedy Diamond Bot",
    category: "Algoritma",
    year: "2025",
    role: "Ketua strategi algoritma",
    description:
      "Bot yang memilih diamond terdekat dengan algoritma greedy dan pulang ke markas sebelum waktu habis.",
    tech: ["Python", "Algoritma greedy"],
    links: [
      {
        label: "Kode",
        href: "https://github.com/fajrifirdaus/Tubes1_BOTTOT",
      },
    ],
  },
  // Tanpa gambar dan tautan publik: tampil sebagai kartu ringkas.
  {
    id: "bandarejo",
    title: "Web Desa Bandarejo",
    category: "Web",
    year: "2025",
    role: "Backend developer",
    description:
      "Basis data portal desa: bantuan sosial, stunting, konten, dan masukan warga.",
    tech: [],
    links: [],
  },
  {
    id: "simurba",
    title: "SIMURBA, Kamura Bakery",
    category: "Sistem ERP",
    year: "2025",
    role: "System architect",
    description:
      "ERP Odoo untuk pengadaan, persediaan, produksi, dan kasir toko roti.",
    tech: ["Odoo"],
    links: [],
  },
  {
    id: "gowes",
    title: "Go-Wes ITERA",
    category: "Web",
    year: "2025",
    role: "Frontend developer",
    description:
      "Antarmuka layanan ITERA Gowes dengan alur pembayaran Midtrans.",
    tech: ["Midtrans"],
    links: [],
  },
  {
    id: "iris",
    title: "Klasifikasi Iris dengan ANN",
    category: "Machine learning",
    year: "2025",
    role: "Ketua proyek",
    description:
      "Merancang, melatih, dan mengevaluasi jaringan saraf tiruan bersama tim.",
    tech: [],
    links: [],
  },
];

// Dua proyek yang punya bagian interaktif sendiri.
export const spotlight = {
  neurodeck: {
    title: "NeuroDeck: kapan sebuah kartu muncul lagi?",
    text: "Membuat flashcard dari materi kuliah memakan waktu, sehingga banyak mahasiswa berhenti sebelum sempat belajar dengan pengulangan berjarak.",
    role: "Saya menulis algoritma penjadwalan SM‑2, integrasi Gemini API, skema basis data lokal, dan lapisan data reaktif.",
    stat: { value: "171", label: "unit test di repo proyek" },
  },
  sampah: {
    title: "Klasifikasi Sampah: 413 foto, satu titik per foto",
    role: "Saya menyiapkan model EVA-02 Small untuk pengumpulan, menguji kontrak evaluasinya, dan memeriksa kebocoran data pada pembagian validasi.",
    stat: {
      value: "0,978",
      label: "macro-F1 EVA-02 Small pada 413 gambar validasi lokal",
    },
    result:
      "EVA-02 Small unggul dari tujuh model lain yang kami uji. Pada data uji tersembunyi, model putaran pertama (EfficientNet V2‑S) mendapat 0,936.",
  },
};

export const experience: {
  role: string;
  place: string;
  period: string;
  detail?: string;
  tags?: string[];
  link?: Link & { about: string };
}[] = [
  {
    role: "Pengembang backend dan basis data",
    place: "Badan Riset dan Inovasi Nasional (BRIN), kerja praktik",
    period: "Juni–Agustus 2026",
    detail:
      "Mengerjakan Talentry, website rekomendasi karir berbasis Outcome-Based Education, dalam tim tiga orang. Saya menangani pengembangan REST API, integrasi sistem, dan pengujian fungsional.",
    tags: ["Express 5", "TypeScript", "Prisma 6", "PostgreSQL", "Swagger"],
    link: {
      label: "Lihat situs",
      href: "https://talentryy.vercel.app",
      about: "Talentry",
    },
  },
  {
    role: "Kepala Divisi Akademik dan Beasiswa",
    place: "Himpunan Mahasiswa Informatika ITERA",
    period: "2026",
    detail:
      "Memimpin divisi yang mengelola informasi beasiswa dan lomba, arsip materi kuliah, dan program tutorial.",
  },
  {
    role: "Staf Divisi Akademik dan Beasiswa",
    place: "Himpunan Mahasiswa Informatika ITERA",
    period: "2025",
    detail: "Penanggung jawab agenda belajar dan tutor empat mata kuliah.",
    tags: [
      "Algoritma Pemrograman II",
      "Probabilitas dan Statistika",
      "Sistem Operasi",
      "Strategi Algoritma",
    ],
  },
  {
    role: "Asisten pengajar",
    place: "Institut Teknologi Sumatera",
    period: "2024–2025",
    detail: "Mendampingi enam mata kuliah.",
    tags: [
      "Algoritma dan Struktur Data",
      "Matematika Diskrit",
      "Praktikum Pemrograman",
      "Dasar Teknologi Digital",
      "Pengantar Komputer dan Software",
      "Algoritma Pemrograman I",
    ],
  },
];

export const about = [
  "Saya tertarik pada cara data diolah menjadi keputusan yang bisa dipakai.",
  "Karena itu proyek saya banyak bergerak di antara basis data, layanan backend, dan model machine learning. Di kampus, saya mengajar pemrograman dan struktur data sebagai asisten, serta memimpin divisi akademik di himpunan.",
];

export const numbers = [
  { value: String(projects.length), label: "proyek di halaman ini" },
  { value: "6", label: "mata kuliah saya dampingi" },
  { value: "3,70", label: "IPK dari 4,00" },
];

export const facts = [
  { icon: "school", label: "Kampus", value: "Institut Teknologi Sumatera" },
  { icon: "book", label: "Studi", value: "Teknik Informatika, semester 7" },
  { icon: "mail", label: "Email", value: profile.email },
  { icon: "spark", label: "Terbuka untuk", value: "Kerja, magang, kolaborasi" },
] as const;

export const focusAreas = [
  {
    icon: "server",
    title: "Backend dan basis data",
    text: "REST API Talentry di BRIN, basis data portal Desa Bandarejo, dan ERP Odoo untuk toko roti.",
  },
  {
    icon: "chart",
    title: "Pengolahan data",
    text: "Data satelit dan cuaca untuk memprediksi titik panas di lima provinsi Kalimantan.",
  },
  {
    icon: "network",
    title: "Machine learning",
    text: "Klasifikasi foto sampah dan daun tebu, dengan evaluasi yang bisa dicek di repo.",
  },
  {
    icon: "teach",
    title: "Mengajar",
    text: "Asisten pengajar enam mata kuliah dan kepala divisi akademik di himpunan.",
  },
] as const;

export const skills: {
  group: string;
  items: { name: string; icon?: ToolIcon }[];
}[] = [
  {
    group: "Bahasa",
    items: [
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cplusplus" },
      { name: "Kotlin", icon: "kotlin" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    group: "Data dan machine learning",
    items: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "timm" },
      { name: "XGBoost" },
      { name: "MediaPipe", icon: "mediapipe" },
      { name: "Google Colab", icon: "googlecolab" },
    ],
  },
  {
    group: "Backend dan basis data",
    items: [
      { name: "Express", icon: "express" },
      { name: "Prisma", icon: "prisma" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Swagger", icon: "swagger" },
      { name: "SQLDelight" },
      { name: "Odoo", icon: "odoo" },
    ],
  },
  {
    group: "Aplikasi, desain, kolaborasi",
    items: [
      { name: "Kotlin Multiplatform", icon: "kotlin" },
      { name: "Compose", icon: "jetpackcompose" },
      { name: "Ktor", icon: "ktor" },
      { name: "Gemini API", icon: "googlegemini" },
      { name: "Figma", icon: "figma" },
      { name: "Canva", icon: "canva" },
      { name: "GitHub", icon: "github" },
    ],
  },
];

// Urutan logo di orbit: lingkar luar, lalu lingkar dalam.
export const orbit: { outer: ToolIcon[]; inner: ToolIcon[] } = {
  outer: [
    "python",
    "figma",
    "postgresql",
    "ktor",
    "javascript",
    "swagger",
    "odoo",
    "mediapipe",
    "cplusplus",
    "prisma",
    "googlecolab",
    "canva",
  ],
  inner: [
    "typescript",
    "pytorch",
    "kotlin",
    "express",
    "googlegemini",
    "jetpackcompose",
    "github",
  ],
};

export const education = [
  {
    school: "Institut Teknologi Sumatera",
    program: "S1 Teknik Informatika, IPK 3,70 dari 4,00",
    period: "2023–sekarang",
  },
  {
    school: "SMA Negeri 13 Palembang",
    program: "Jurusan IPA",
    period: "2020–2023",
  },
];
