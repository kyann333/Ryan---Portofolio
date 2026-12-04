import type { Project } from '@/types/portfolio'

export const projects: Project[] = [
  {
    id: 'lokalrata',
    title: 'LokalRata',
    subtitle: {
      en: 'A marketplace for local farmers and small businesses',
      id: 'Marketplace yang menghubungkan petani lokal dan UMKM dengan pembeli',
    },
    description: {
      en: 'A Laravel marketplace that brings local farmers and small businesses closer to buyers. Price comparisons, stock records, and checkout sit in one place.',
      id: 'Marketplace berbasis Laravel yang mempertemukan petani dan UMKM lokal dengan pembeli. Pengguna dapat membandingkan harga, memantau stok, dan menyelesaikan pesanan dalam satu alur.',
    },
    status: 'completed',
    techStack: ['Laravel', 'PHP 8.1+', 'MySQL', 'Blade', 'JavaScript', 'CSS3'],
    features: [
      {
        en: 'Instant Role Switcher — seamlessly switch between Buyer Mode and Farmer/SME Mode',
        id: 'Instant Role Switcher — beralih mulus antara Mode Pembeli dan Mode Petani/UMKM',
      },
      {
        en: 'Transparent Marketplace — farmer price vs. market price comparison with savings percentage',
        id: 'Marketplace Transparan — perbandingan harga petani vs. harga pasar + persentase penghematan',
      },
      {
        en: 'SME Dashboard — add harvest results & manage product stock',
        id: 'Dashboard UMKM — form tambah hasil panen & manajemen stok produk',
      },
      {
        en: 'Auto Inventory Log — sales history and restock events recorded automatically',
        id: 'Log Inventaris Otomatis — riwayat penjualan & restock tercatat otomatis',
      },
      {
        en: 'Financing Eligibility Score — 0–100% indicator based on log history, transactions, and revenue',
        id: 'Skor Kelayakan Pembiayaan — indikator 0–100% berbasis riwayat log, transaksi, dan omzet',
      },
      {
        en: 'Logistics Calculator — shipping cost & duration estimate per provincial zone',
        id: 'Kalkulator Logistik — estimasi ongkir & durasi per zona provinsi',
      },
      {
        en: 'Cart & Checkout with real-time stock validation',
        id: 'Keranjang & Checkout dengan validasi stok real-time',
      },
    ],
    architectureNote: {
      en: 'Laravel MVC keeps the product, inventory, and order flows organized. Foreign-key relationships connect records across the marketplace.',
      id: 'Struktur MVC Laravel mengatur alur produk, inventaris, dan pesanan. Relasi foreign key menghubungkan data di marketplace.',
    },
    databaseTables: [
      {
        name: 'users',
        description: {
          en: 'Stores buyer and farmer/SME accounts with role field',
          id: 'Menyimpan akun pembeli dan petani/UMKM dengan field peran',
        },
      },
      {
        name: 'products',
        description: {
          en: 'Product listings owned by farmers/SMEs with price and stock',
          id: 'Daftar produk milik petani/UMKM dengan harga dan stok',
        },
      },
      {
        name: 'inventory_logs',
        description: {
          en: 'Automated event log for restock and sales actions',
          id: 'Log event otomatis untuk aksi restock dan penjualan',
        },
      },
      {
        name: 'carts',
        description: {
          en: 'Session-bound cart items with real-time stock checks',
          id: 'Item keranjang terikat sesi dengan pengecekan stok real-time',
        },
      },
      {
        name: 'orders',
        description: {
          en: 'Order header: buyer, total, status, and shipping zone reference',
          id: 'Header pesanan: pembeli, total, status, dan referensi zona pengiriman',
        },
      },
      {
        name: 'order_items',
        description: {
          en: 'Line items per order with quantity and unit price snapshot',
          id: 'Item per pesanan dengan kuantitas dan snapshot harga satuan',
        },
      },
      {
        name: 'shipping_zones',
        description: {
          en: 'Provincial shipping zones with rate and estimated delivery days',
          id: 'Zona pengiriman provinsi dengan tarif dan estimasi hari pengiriman',
        },
      },
    ],
    githubUrl: 'https://github.com/kyann333',
    order: 1,
  },

  {
    id: 'event-management',
    title: 'Web Event Management System',
    subtitle: {
      en: 'Registration and operations for event teams',
      id: 'Satu sistem untuk pendaftaran peserta dan operasional panitia',
    },
    description: {
      en: 'A Laravel app for participant registration, committee schedules, ticket checks, and attendance records, backed by MySQL.',
      id: 'Aplikasi Laravel dan MySQL untuk mengelola pendaftaran peserta, jadwal panitia, pemeriksaan tiket, serta kehadiran acara.',
    },
    status: 'completed',
    techStack: ['Laravel', 'MySQL', 'PHP', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      {
        en: 'Participant registration management with category-based ticketing',
        id: 'Manajemen registrasi peserta dengan tiket berbasis kategori',
      },
      {
        en: 'Committee schedule & division management with role-based access',
        id: 'Manajemen jadwal & divisi panitia dengan akses berbasis peran',
      },
      {
        en: 'Centralized ticket & attendance verification system',
        id: 'Sistem verifikasi tiket & kehadiran terpusat',
      },
      {
        en: 'Event data recap dashboard with participant summary',
        id: 'Dashboard rekap data acara dengan ringkasan peserta',
      },
    ],
    architectureNote: {
      en: 'A relational MySQL schema links registrations to ticket categories and committee roles. Laravel authentication middleware protects the app routes.',
      id: 'Skema MySQL relasional menghubungkan registrasi dengan kategori tiket dan peran panitia. Middleware autentikasi Laravel melindungi rute aplikasi.',
    },
    databaseTables: [
      {
        name: 'users',
        description: {
          en: 'Admin and committee accounts with role-based permissions',
          id: 'Akun admin dan panitia dengan izin berbasis peran',
        },
      },
      {
        name: 'events',
        description: {
          en: 'Event header: name, date, venue, and capacity',
          id: 'Header acara: nama, tanggal, lokasi, dan kapasitas',
        },
      },
      {
        name: 'ticket_categories',
        description: {
          en: 'Ticket types with quota and pricing per event',
          id: 'Jenis tiket dengan kuota dan harga per acara',
        },
      },
      {
        name: 'registrations',
        description: {
          en: 'Participant registration records linked to ticket categories',
          id: 'Rekaman registrasi peserta terhubung ke kategori tiket',
        },
      },
      {
        name: 'committee_divisions',
        description: {
          en: 'Committee structure: divisions, roles, and schedules',
          id: 'Struktur panitia: divisi, peran, dan jadwal',
        },
      },
    ],
    githubUrl: 'https://github.com/kyann333',
    order: 2,
  },

  {
    id: 'private-note-ai',
    title: 'Private Note with AI Integration',
    subtitle: {
      en: 'A private note app with AI features in development',
      id: 'Aplikasi catatan pribadi dengan fitur AI yang masih dikembangkan',
    },
    description: {
      en: 'A Flutter note app with local storage. AI summaries, topic grouping, and contextual search are still in development.',
      id: 'Aplikasi catatan Flutter dengan penyimpanan lokal. Fitur ringkasan AI, pengelompokan topik, dan pencarian kontekstual sedang dalam pengembangan.',
    },
    status: 'in-progress',
    techStack: ['Flutter', 'Dart', 'AI API Integration (LLM)', 'Local Storage', 'Cloud Storage'],
    features: [
      {
        en: 'Cross-platform UI — consistent experience on Android, iOS, and Web',
        id: 'UI lintas platform — pengalaman konsisten di Android, iOS, dan Web',
      },
      {
        en: 'Local note storage, with encryption support planned',
        id: 'Penyimpanan catatan lokal; dukungan enkripsi masih direncanakan',
      },
      {
        en: 'AI Summarization (In Progress) — automatic note condensation using LLM API',
        id: 'Ringkasan AI (Dalam Pengembangan) — merangkum catatan secara otomatis dengan API LLM',
      },
      {
        en: 'Smart Topic Grouping (In Progress) — AI-driven semantic note clustering',
        id: 'Pengelompokan Topik Otomatis (Dalam Pengembangan) — mengelompokkan catatan berdasarkan makna dengan AI',
      },
      {
        en: 'Context-Aware Search (Planned) — natural language search across notes',
        id: 'Pencarian Berbasis Konteks (Direncanakan) — pencarian bahasa alami di seluruh catatan',
      },
    ],
    architectureNote: {
      en: 'The app separates local note storage from AI services, so those parts can evolve independently as development continues.',
      id: 'Penyimpanan catatan lokal dipisahkan dari layanan AI, agar keduanya dapat dikembangkan secara terpisah.',
    },
    databaseTables: [
      {
        name: 'notes (Local)',
        description: {
          en: 'Note records: title, body, tags, timestamps, and AI summary cache',
          id: 'Rekaman catatan: judul, isi, tag, timestamp, dan cache ringkasan AI',
        },
      },
      {
        name: 'categories (Local)',
        description: {
          en: 'User-defined and AI-suggested topic categories',
          id: 'Kategori topik yang didefinisikan pengguna dan disarankan AI',
        },
      },
      {
        name: 'ai_jobs (Queue)',
        description: {
          en: 'Async queue for pending AI summarization and classification tasks',
          id: 'Antrian async untuk tugas ringkasan dan klasifikasi AI yang tertunda',
        },
      },
    ],
    githubUrl: 'https://github.com/kyann333/privatenote_rmf_pab1_project',
    order: 3,
  },
]
