/* ===== DATA PORTOFOLIO: edit konten di sini ===== */
const DATA = {
  work: [
    {
      tag: 'Magang', title: 'Sales Operation & Customer Care Intern', org: 'PT Telekomunikasi Indonesia Tbk (Telkom Regional II)',
      date: 'Jun 2026 – Agustus 2026', img: 'assets/foto-magang-telkom.jpg', label: 'Foto magang Telkom',
      imgs: ['assets/foto-magang-telkom.jpg', 'assets/placeholder-telkom-2.jpg', 'assets/placeholder-telkom-3.jpg', 'assets/placeholder-telkom-4.jpg', 'assets/placeholder-telkom-5.jpg'],
      short: 'Memproses 2.000+ dataset infrastruktur Priangan Timur.',
      details: ['Memproses dan memvalidasi 2.000+ dataset infrastruktur (koordinat, ODP, ketersediaan) lewat VPN Telkom dan Excel.', 'Mengembangkan Smart Monitoring Chatbot berbasis Python dengan logika decision tree.', 'Mempercepat respons operasional dan efisiensi sales lapangan.']
    },

    {
      tag: 'Magang', title: 'Data Statistics & Public Relations Unit (UDSK) Intern', org: 'Bank Indonesia, Tasikmalaya',
      date: 'Apr 2026 – Mei 2026', img: 'assets/foto-magang-bank-indonesia.jpg', label: 'Foto magang Bank Indonesia',
      imgs: ['assets/foto-magang-bank-indonesia.jpg', 'assets/placeholder-bank-indonesia-2.jpg', 'assets/placeholder-bank-indonesia-3.jpg', 'assets/placeholder-bank-indonesia-4.jpg', 'assets/placeholder-bank-indonesia-5.jpg'],
      short: 'Analisis sentimen dari 1.047 kalimat dalam 54 artikel media.',
      details: ['Menganalisis sentimen dari 1.047 kalimat dalam 54 artikel media dengan Python NLP.', 'Mengompilasi 25 indikator makroekonomi Priangan Timur (2010–2025).', 'Mengelola 15 bundel e-clipping harian untuk pemantauan berita ekonomi nasional.']
    },

    {
      tag: 'Part-time', title: 'Waiter & Cashier', org: 'Buruan Coffee & 48 Street Coffee',
      date: 'Apr 2024 – Agustus 2025', img: 'assets/foto-kerja-buruan-coffee.jpg', label: 'Foto kerja Buruan Coffee',
      imgs: ['assets/foto-kerja-buruan-coffee.jpg', 'assets/foto-kerja-buruan-coffee-2.jpg'],
      short: 'Melayani 50+ pelanggan per hari dengan saldo harian akurat 100%.',
      details: ['Menjaga akurasi rekonsiliasi saldo harian 100% sambil melayani 50+ pelanggan per hari.', 'Meningkatkan kecepatan layanan 15–20% melalui kepatuhan pada SOP.']
    }
  ],

  edu: [
    {
      tag: 'Universitas', title: 'Bachelor of Informatics (In Progres)', org: 'Universitas Siliwangi, Tasikmalaya', date: 'Agustus 2023 – Sekarang', img: 'assets/dari-pdf/hal-002-005.jpg', label: 'Foto kampus', small: true,
      short: 'Informatika | Web Development & UI/UX Design | Digital Innovation.',
      details: ['IPK 3.75/4.00.', 'Fokus pada pengembangan web, UI/UX, dan kecerdasan buatan.']
    },
    {
      tag: 'SMA', title: 'Jurusan IPA', org: 'SMAN 2 Tasikmalaya', date: 'Juli 2020 – Mei 2023', img: 'assets/dari-pdf/hal-002-004.jpg', label: 'Foto sekolah', small: true,
      short: 'Jurusan Matematika dan Ilmu Pengetahuan Alam.',
      details: ['Menyelesaikan pendidikan menengah atas di jurusan IPA.']
    }
  ],

  org: [
    {
      tag: 'BEM FT 2025-2026', title: 'Security & First Aid Coordinator (OMBUS FT)', org: 'Engineering Faculty Student Executive Board', date: '2025', img: 'assets/Security 1.jpeg', label: 'Foto kegiatan OMBUS FT',
      imgs: ['assets/Security 1.jpeg', 'assets/Security 2.jpeg'],
      short: 'Menjaga keselamatan 400+ mahasiswa baru.',
      details: ['Memimpin tim menjaga keselamatan 400+ mahasiswa baru.', 'Mengelola mitigasi risiko (K3) dan penanganan medis darurat awal.']
    },

    {
      tag: 'BEM FT 2025-2026', title: 'Project Lead "Uluran Tangan Teknik"', org: 'Engineering Outreach Program', date: '2025', img: 'assets/uluran-tangan-1.jpg', label: 'Foto Uluran Tangan Teknik',
      imgs: ['assets/uluran-tangan-1.jpg', 'assets/uluran-tangan-2.jpg', 'assets/uluran-tangan-3.jpg', 'assets/uluran-tangan-4.jpg', 'assets/uluran-tangan-5.jpg'],
      short: 'Penggalangan dana untuk 106 KK dan 500 anak panti.',
      details: ['Mengoordinasikan penggalangan dana dan distribusi bantuan untuk 106 KK terdampak longsor.', 'Menyalurkan bantuan untuk 500 anak panti asuhan.']
    },

    {
      tag: 'BEM FT 2025-2026', title: 'Logistics & Decoration Coordinator', org: 'Graduation Ceremony', date: '2025', img: 'assets/Logistik 1.jpeg', label: 'Foto wisuda',
      imgs: ['assets/Logistik 1.jpeg', 'assets/Logistik 2.jpeg'],
      short: 'Pengadaan perlengkapan untuk 100+ lulusan.',
      details: ['Mengelola pengadaan dan distribusi perlengkapan untuk 100+ lulusan dan tamu undangan.']
    },

    {
      tag: 'BEM FT 2025-2026', title: 'Mentor MABIM & Mentor LKM', org: 'Masa Bimbingan & Latihan Kepemimpinan Mahasiswa FT Unsil', date: '2025', img: 'assets/foto-mabim-1.jpg', label: 'Foto MABIM',
      imgs: ['assets/foto-mabim-1.jpg', 'assets/foto-mabim-2.jpg', 'assets/foto-mabim-3.jpg', 'assets/foto-mabim-4.jpg', 'assets/foto-mabim-5.jpg'],
      short: 'Membimbing 24 mahasiswa baru (kelompok 12).',
      details: ['Membimbing dan mengarahkan 24 mahasiswa baru dalam adaptasi lingkungan akademik dan nilai organisasi.', 'Memfasilitasi diskusi dan penyampaian materi pengembangan diri.', 'Menjadi fasilitator bagi 20 calon pengurus organisasi dalam kepemimpinan dan manajemen konflik.']
    },

    {
      tag: 'BEM FT · 2024', title: 'Staff Publikasi & Dokumentasi', org: 'Teknik Mengabdi (Eksekutif Muda BEM FT)', date: '2024', img: 'assets/Staf Publikasi dan Dokumentasi 1.jpeg', label: 'Foto dokumentasi',
      imgs: ['assets/Staf Publikasi dan Dokumentasi 1.jpeg', 'assets/Staff Publikasi dan Dokumentasi 2.jpeg', 'assets/Staf Publikasi dan Dokumentasi 3.jpeg'],
      short: 'Mengelola komunikasi visual dan dokumentasi kegiatan.',
      details: ['Mengelola strategi komunikasi visual dan publikasi kegiatan pengabdian masyarakat melalui kanal media internal.', 'Mendokumentasikan seluruh rangkaian kegiatan sebagai arsip digital dan bahan evaluasi program.']
    },

    {
      tag: 'Fun Gathering IF 23', title: 'Public Relations Coordinator', org: 'Himpunan Informatika', date: '2024', img: 'assets/Publick Relations 1.jpeg', label: 'Foto Fun Gathering IF 23',
      imgs: ['assets/Publick Relations 1.jpeg', 'assets/Publick Relations 2.jpeg'],
      short: 'Penghubung utama bagi 100 peserta.',
      details: ['Menjadi penghubung utama bagi 100 peserta dan pemangku kepentingan eksternal.', 'Mengelola 5+ kanal komunikasi digital.']
    }
  ],

  cert: [
    {
      tag: 'UI/UX', title: 'From Empathy to Execution: How UI/UX Designers Work in Real Projects', org: 'Penyelenggara: Celerates (PT Mitra Talenta Grup)', date: '19 Januari 2026', img: 'assets/Sertifikat 1.jpeg', label: 'Sertifikat 1',
      short: 'Peserta CAMP Future Ready Talks tentang alur kerja desainer UI/UX pada proyek nyata.',
      details: ['Sertifikat partisipasi CAMP Future Ready Talks bertajuk "From Empathy to Execution: How UI/UX Designers Work in Real Projects" (19 Januari 2026).'], link: '', linkLabel: 'Lihat Sertifikat'
    },
    {
      tag: 'Bootcamp', title: 'Pelatihan IT Bootcamp: Web Programming', org: 'Penyelenggara: Himpunan Mahasiswa Informatika FT Universitas Siliwangi', date: '13 Juni 2024', img: 'assets/Sertifikat 2.jpeg', label: 'Sertifikat 2',
      short: 'Lulusan kelas Web Programming pada Pelatihan IT Bootcamp.',
      details: ['Sertifikat kelulusan kelas Web Programming pada Pelatihan IT Bootcamp "Membangun Pondasi Pengetahuan dan Keterampilan untuk Peningkatan Keahlian dalam Bidang Teknologi Informasi".'], link: '', linkLabel: 'Lihat Sertifikat'
    },
    {
      tag: 'Seminar', title: 'Seminar Nasional ICONIC IT 2024', org: 'Penyelenggara: Himpunan Mahasiswa Informatika FT Universitas Siliwangi', date: '27 September 2024', img: 'assets/Sertifikat 3.jpeg', label: 'Sertifikat 3',
      short: 'Peserta Seminar Nasional strategi programmer di era kecerdasan buatan.',
      details: ['Peserta Seminar Nasional Innovative Competition and National Informatics Conference (ICONIC IT) 2024 bertema "Merancang Strategi Unggul Menghadapi Gelombang Transformasi Pekerjaan Programmer di Era Kecerdasan Buatan".'], link: '', linkLabel: 'Lihat Sertifikat'
    },
    {
      tag: 'Webinar', title: 'Webinar Artificial Intelligence Siliwangi IV', org: 'Penyelenggara: Fakultas Teknik & Himpunan Mahasiswa Informatika Universitas Siliwangi', date: '19 – 31 Agustus 2024', img: 'assets/Sertifikat 4.jpeg', label: 'Sertifikat 4',
      short: 'Peserta Webinar Artificial Intelligence Siliwangi IV (AIS IV).',
      details: ['Sertifikat peserta kegiatan Webinar Artificial Intelligence Siliwangi IV Fakultas Teknik Universitas Siliwangi (19–31 Agustus 2024).'], link: '', linkLabel: 'Lihat Sertifikat'
    },
    {
      tag: 'Pengabdian', title: 'Program Mahasiswa Berdampak: Pemberdayaan Masyarakat', org: 'Penyelenggara: BEM 2025 · Universitas Siliwangi & BIMA', date: 'Oktober 2025', img: 'assets/Sertifikat 5.jpeg', label: 'Sertifikat 5',
      short: 'Anggota Pelaksana implementasi teknologi aerasi cerdas berbasis IoT dan energi budidaya ikan.',
      details: ['Sertifikat Penghargaan sebagai Anggota Pelaksana dalam Program Mahasiswa Berdampak: Pemberdayaan Masyarakat oleh BEM 2025 "Implementasi Teknologi Aerasi Cerdas Berbasis IoT dan Energi Budidaya Ikan di Kelurahan Ancol II".'], link: '', linkLabel: 'Lihat Sertifikat'
    }
  ],

  proj: [
    {
      tag: 'Fullstack Web',
      title: 'BrewCore POS : Coffee Shop Cashier & Inventory System',
      org: 'Node.js · Express.js · Vanilla JS',
      date: '2026',
      img: 'assets/brewcore-1.jpg',
      label: 'Antarmuka BrewCore POS',
      imgs: ['assets/brewcore-1.jpg', 'assets/brewcore-2.jpg', 'assets/brewcore-3.jpg'],
      codeUrl: 'https://github.com/feizalmedina/brewcore-pos',
      short: 'Sistem kasir dan manajemen inventori kedai kopi dengan validasi stok atomik, catatan barista, dan ekspor laporan shift CSV.',
      details: [
        'Merancang antarmuka 3-panel operasional (Kasir, Daftar Menu & Inventori, dan Riwayat Transaksi) dengan kalkulasi otomatis diskon promo, PPN 10%, serta cetak ulang struk digital.',
        'Mengimplementasikan validasi stok atomik (all-or-nothing) pada REST API Express.js untuk mencegah inkonsistensi stok saat transaksi paralel.',
        'Menyertakan CRUD katalog menu penuh, rekap pendapatan shift Tunai vs QRIS, ekspor laporan .CSV, serta automated API integration testing menggunakan node:test.'
      ]
    },
    {
      tag: 'Python & Automation · Agu 2026', title: 'Smart Sales Monitoring System : Telegram Bot', org: 'PT Telekomunikasi Indonesia : Witel Priangan Timur', date: 'Agu 2026', img: 'assets/TelkomBot-1.jpg', label: 'Screenshot Telegram Bot Telkom',
      imgs: ['assets/TelkomBot-1.jpg', 'assets/TelkomBot-2.jpg'],
      short: 'Bot Telegram otomatis untuk monitoring sales & validasi 2.000 data sekolah/ODP se-Witel Priangan Timur.',
      details: [
        'Membangun sistem monitoring aktivitas sales dan kunjungan sekolah berbasis Python Telegram Bot yang dapat diakses oleh seluruh unit di wilayah Witel Priangan Timur.',
        'Mengintegrasikan pelacakan lokasi ODP berbasis radius, konfirmasi kunjungan sekolah, validasi 2.000 data sekolah/ODP, serta ekspor rekap otomatis ke Excel.'
      ]
    },
    {
      tag: 'Full-Stack · Des 2026', title: 'DompetHarian : Daily Expense Tracker', org: 'Full-Stack Developer', date: 'Des 2026', img: 'assets/DompetHarian-1.jpg', label: 'Screenshot DompetHarian',
      imgs: ['assets/DompetHarian-1.jpg', 'assets/DompetHarian-2.jpg'],
      short: 'Aplikasi keuangan multi-dompet dengan 12+ endpoint API & respons instan 0ms.',
      details: [
        'Membangun 12+ endpoint REST API dengan transaksi atomik (ACID) untuk akurasi saldo 100% di multi-dompet.',
        'Menerapkan dual-database (SQLite & PostgreSQL), enkripsi HMAC-SHA256, serta Optimistic UI dengan respons 0ms.'
      ], url: 'https://dompet-harian-lac.vercel.app/', urlLabel: 'Live DompetHarian', codeUrl: 'https://github.com/feizalmedina/dompet-harian'
    },
    {
      tag: 'Full-Stack · 2026', title: 'FleetFlow : Car Rental Management', org: 'Full-Stack Developer', date: '2026', img: 'assets/FleetFlow-1.jpg', label: 'Screenshot FleetFlow',
      imgs: ['assets/FleetFlow-1.jpg', 'assets/FleetFlow-2.jpg'],
      short: 'Sistem manajemen rental mobil dengan 4 modul utama & pelacakan armada real-time.',
      details: [
        'Mengembangkan 4 modul inti (armada, reservasi, pelanggan, dan laporan transaksi) dalam satu dashboard terpusat.',
        'Mengotomatiskan validasi jadwal sewa untuk mencegah bentrok unit dan mempercepat pencatatan transaksi.'
      ], url: 'https://fleet-rental-system-production.up.railway.app/', urlLabel: 'Live FleetFlow', codeUrl: 'https://github.com/feizalmedina/fleet-rental-system'
    },
    {
      tag: 'Full-Stack · 2026', title: 'TheBoysBarbershop : Booking & Service Web', org: 'Full-Stack Developer', date: '2026', img: 'assets/TheBoysBarbershop-1.jpg', label: 'Screenshot TheBoysBarbershop',
      imgs: ['assets/TheBoysBarbershop-1.jpg', 'assets/TheBoysBarbershop-2.jpg'],
      short: 'Platform reservasi barbershop responsif dengan katalog layanan & jadwal real-time.',
      details: [
        'Merancang alur booking online 3 langkah (pilih layanan, kapster, dan slot waktu) dengan tampilan responsif.',
        'Menyediakan manajemen antrean dan katalog gaya rambut untuk mengurangi waktu tunggu pelanggan di lokasi.'
      ], url: 'https://theboysbarbers-production.up.railway.app/', urlLabel: 'Live TheBoysBarbershop', codeUrl: 'https://github.com/feizalmedina/theboysbarbers'
    },
    {
      tag: 'Solo Project · Jan 2026', title: 'E-Commerce Platform', org: 'Solo Web Developer', date: 'Jan 2026', img: 'assets/Abon 32.jpg', label: 'Screenshot abon32official.com',
      short: 'Landing page komersial dengan skor aksesibilitas 90%+.',
      details: ['Mengelola siklus pengembangan produk secara mandiri, dari riset pengguna hingga deployment.', 'Optimasi 15+ aset foto ke WebP dan skor 90%+ di Google Lighthouse.'], url: 'https://abon32official.com/'
    },
    {
      tag: 'UI/UX · Apr 2024', title: 'Coffee Shop Mobile Application', org: 'UI/UX Designer', date: 'April 2024', img: 'assets/Coffes Mobile.jpeg', label: 'Screenshot desain Figma',
      short: '30+ layar di Figma, dari onboarding hingga checkout.',
      details: ['Mendesain 30+ layar di Figma, termasuk onboarding, pembayaran, dan profil pengguna.', 'Menyusun alur pengguna dari pemilihan menu hingga checkout.'], url: 'https://www.figma.com/design/sT72rZSLMTfjYo0qaAOBvx/Desain-Coffesho-Mobile?node-id=0-1&t=URM2rwR23vRH5u80-1', urlLabel: 'Figma Coffee Shop'
    },
    {
      tag: 'Tim · Mar 2025', title: '"Payung Geulis" E-Commerce', org: 'UI/UX Designer', date: 'Maret 2025', img: 'assets/Payung Geulis.jpeg', label: 'Screenshot prototipe',
      short: '20+ layar interaktif untuk platform e-commerce khusus.',
      details: ['Mengembangkan 20+ layar interaktif bersama tim.', 'Membuat prototipe high-fidelity untuk alur pembelian pengguna.'], url: 'https://www.figma.com/design/FUsMEbXmeyXOwvKmX86dC1/Payung-Geulis?node-id=0-1&t=ysJv75K78vtUluXk-1', urlLabel: 'Figma Payung Geulis'
    },
    {
      tag: 'Desain · 2024', title: 'Desain Poster Teknik Mengabdi', org: 'Eksekutif Muda BEM FT', date: '2024', img: 'assets/Desain Teknik Mengabdi.jpeg', label: 'Poster Teknik Mengabdi',
      short: 'Desain visual poster kegiatan pengabdian masyarakat.', details: ['Membuat desain visual poster kegiatan Teknik Mengabdi 2024.']
    }
  ]
};