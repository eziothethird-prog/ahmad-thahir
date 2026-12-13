// Single source of truth for the site's words. Every text is { id, en }.
export type Lang = "id" | "en";
export type L = { id: string; en: string };
const l = (id: string, en: string): L => ({ id, en });

// WORK and SIDE are filled in projects.ts so this file stays readable.
import { WORK, SIDE } from "./projects";

export const C = {
  nav: {
    label: l("Navigasi utama", "Main navigation"),
    top: l("Kembali ke atas", "Back to top"),
    about: l("Tentang saya", "About me"),
    work: l("Proyek klien", "Client work"),
    side: l("Di luar jam kerja", "After hours"),
    cv: l("CV", "Résumé"),
    offer: l("Jasa website", "Websites for business"),
    short: { work: l("Proyek", "Work"), offer: l("Jasa web", "Websites"), cv: l("CV", "Résumé"), contact: l("Kontak", "Contact") },
    gallery: l("Di balik layar", "Behind the scenes"),
    contact: l("Hubungi saya", "Get in touch"),
  },
  labels: {
    visit: l("Lihat situsnya", "Visit the site"),
    based: l("Domisili", "Based in"),
    elsewhere: l("Di tempat lain", "Elsewhere"),
  },

  hero: {
    role: l("Web developer & IT support di Makassar", "Web developer & IT support in Makassar"),
    lead: l(
      "Saya membangun website yang dipakai bisnis sungguhan: travel umrah, kapal wisata Labuan Bajo, sistem sekolah, toko roti. Di sela itu, saya membuat game Roblox dan alat AI.",
      "I build websites that real businesses run on: umrah travel, Labuan Bajo boat trips, a school system, a bakery. In between, I make Roblox games and AI tools."
    ),
    status: l("Terbuka untuk kerja penuh waktu & proyek freelance", "Open to full-time roles & freelance projects"),
    ask: l("Kamu datang sebagai siapa?", "Who's visiting?"),
    audiences: {
      recruiter: {
        label: l("Recruiter", "Recruiter"),
        text: l(
          "S1 Teknik Komputer UNM (IPK 3.55), 3 tahun IT support, dan web production yang masih jalan sampai sekarang. CV lengkap bisa diunduh langsung.",
          "BEng in Computer Engineering (GPA 3.55), almost three years of IT support, and production websites that are still running. The full résumé is one click away."
        ),
        action: l("Unduh CV (PDF)", "Download résumé (PDF)"),
        href: l("/cv/Ahmad-Thahir-CV-Web-Developer-ID.pdf", "/cv/Ahmad-Thahir-CV-Web-Developer-EN.pdf"),
        download: true,
      },
      client: {
        label: l("Pemilik bisnis", "Business owner"),
        text: l(
          "Ceritakan bisnismu di bagian bawah, nanti muncul rencana website berdasarkan proyek yang sudah pernah saya kerjakan.",
          "Fixed-price websites for Australian trades and small businesses, built on Perth time. Packages and prices are on one page."
        ),
        action: l("Lihat proyek klien", "See website packages"),
        href: l("#work", "/websites"),
        download: false,
      },
      friend: {
        label: l("Sekadar mampir", "Just browsing"),
        text: l(
          "Ada tiga game Roblox, server Minecraft dan Project Zomboid, mod co-op Resident Evil, dan beberapa alat AI buatan sendiri.",
          "There are three Roblox games, Minecraft and Project Zomboid servers, a Resident Evil co-op mod, and a few home-made AI tools."
        ),
        action: l("Lihat proyek iseng", "See side projects"),
        href: l("#side", "#side"),
        download: false,
      },
    },
  },

  // links: leave href empty to hide a slot until the account exists
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmad-thahir/", hero: true },
    { label: "GitHub", href: "https://github.com/eziothethird-prog", hero: true },
    { label: "Instagram", href: "https://instagram.com/atstaaa/" },
    { label: "TikTok", href: "https://www.tiktok.com/@atstaaa" },
    { label: "frost.rip", href: "https://www.frost.rip/atsta/" },
    { label: "YouTube", href: "" }, // TODO: channel URL
    { label: "Roblox", href: "https://www.roblox.com/users/927017203/profile" },
    { label: "Steam", href: "" }, // TODO: profile URL
    { label: "Discord", href: "" }, // TODO: invite or profile URL
  ],

  intro: [
    l(
      "Saya Ahmad Thahir, lulusan Teknik Komputer Universitas Negeri Makassar. Pekerjaan saya ada di dua sisi: membangun website dari nol sampai online, dan menjaga komputer serta jaringan kantor tetap jalan.",
      "I'm Ahmad Thahir, a Computer Engineering graduate from Universitas Negeri Makassar. My work sits on two sides: building websites from scratch to launch, and keeping office computers and networks running."
    ),
    l(
      "Sejak Januari 2026 saya freelance sebagai web developer. Sebelumnya saya IT support di sebuah biro travel umrah di Makassar selama hampir tiga tahun, sambil membangun website resminya.",
      "Since January 2026 I've freelanced as a web developer. Before that I spent almost three years as IT support at an umrah travel agency in Makassar, while building its official website."
    ),
  ],
  facts: [
    { n: "3", label: l("situs klien live di production", "client sites live in production") },
    { n: "3", label: l("tahun IT support", "years of IT support") },
    { n: "421", label: l("tes otomatis di satu proyek klien", "automated tests on one client project") },
  ],

  workIntro: l(
    "Website dan sistem yang saya bangun untuk bisnis, sekolah, dan tugas akhir. Pilih nama untuk melihat detailnya.",
    "Websites and systems I built for businesses, a school, and theses. Pick a name to see the details."
  ),
  work: WORK,

  planner: {
    label: l("Ceritakan bisnismu dalam satu-dua kalimat", "Describe your business in a sentence or two"),
    presetsLabel: l("Contoh cerita", "Example briefs"),
    presets: [
      { id: "travel", label: l("Travel umrah", "Umrah travel"), text: l(
        "Saya punya travel umrah di Makassar, jamaah sering tanya jadwal dan harga lewat WA, admin kewalahan.",
        "I run an umrah travel agency in Makassar. Pilgrims keep asking about schedules and prices on WhatsApp and my admin can't keep up.") },
      { id: "kapal", label: l("Kapal wisata", "Boat trips"), text: l(
        "Kami sewa kapal phinisi di Labuan Bajo, tamu banyak dari luar negeri, butuh booking online.",
        "We charter phinisi boats in Labuan Bajo, many guests come from abroad and we need online booking.") },
      { id: "sekolah", label: l("Sekolah", "School"), text: l(
        "Sekolah kami mau mencatat absensi dan laporan siswa secara online, guru dan orang tua bisa login.",
        "Our school wants attendance and student reports online, with logins for teachers and parents.") },
      { id: "toko", label: l("Toko & F&B", "Shop & F&B"), text: l(
        "Toko roti saya punya beberapa outlet, mau katalog online dan pesanan masuk ke WhatsApp.",
        "My bakery has a few outlets; I want an online catalogue with orders sent to WhatsApp.") },
    ],
    h1: l("Dari chat", "From chat"),
    h2: l("ke rencana", "to plan"),
    send: l("Kirim rencana ini lewat WhatsApp", "Send this plan on WhatsApp"),
  },

  galleryIntro: l(
    "Foto dari meja kerja, perangkat yang saya rakit, wisuda, perjalanan, dan game yang saya buat. Seret kartunya untuk memutar.",
    "Photos from the desk, hardware I assembled, graduation, travel, and the games I made. Drag the cards to turn them."
  ),
  galleryLabels: {
    prev: l("Kartu sebelumnya", "Previous card"),
    next: l("Kartu berikutnya", "Next card"),
    pause: l("Jeda", "Pause"),
    play: l("Putar", "Play"),
    hint: l("Seret, pakai tombol panah, atau klik kartu untuk memutar.", "Drag, use the arrow keys, or click a card to turn the ring."),
    region: l("Galeri foto", "Photo gallery"),
  },
  gallery: [
    { src: "/img/gallery/wisuda.jpg", cap: l("Wisuda S1 Teknik Komputer, Universitas Negeri Makassar", "Graduation, BEng Computer Engineering, Universitas Negeri Makassar") },
    { src: "/img/gallery/rfid-box.jpg", cap: l("Kotak pembaca RFID untuk gerbang sekolah, hasil cetak 3D", "RFID gate reader box for a school, 3D printed") },
    { src: "/img/gallery/rfid-reader.jpg", cap: l("Modul RFID RC522 sebelum dipasang", "RC522 RFID module before assembly") },
    { src: "/img/gallery/esp32-casing.jpg", cap: l("ESP32 dan pembaca RFID di dalam casing", "ESP32 and RFID reader inside the case") },
    { src: "/img/gallery/esp32-oled.jpg", cap: l("Papan ESP32 dengan layar OLED", "ESP32 board with an OLED screen") },
    { src: "/img/gallery/desain-casing.jpg", cap: l("Desain casing di aplikasi slicer", "Case design in the slicer") },
    { src: "/img/gallery/printer-3d.jpg", cap: l("Casing keluar dari printer 3D", "Cases fresh off the 3D printer") },
    { src: "/img/gallery/casing.jpg", cap: l("Tiga versi casing gerbang", "Three versions of the gate case") },
    { src: "/img/gallery/ukur.jpg", cap: l("Mengukur posisi port USB-C", "Measuring the USB-C port position") },
    { src: "/img/gallery/pcb.jpg", cap: l("Membongkar papan sirkuit untuk dipelajari", "Taking a circuit board apart to learn from it") },
    { src: "/img/gallery/meja.jpg", cap: l("Meja kerja: kode di satu layar, hasilnya di layar lain", "The desk: code on one screen, the result on the other") },
    { src: "/img/gallery/arena.jpg", cap: l("Rune Blade Arena, game Roblox buatan saya", "Rune Blade Arena, my Roblox game") },
    { src: "/img/gallery/joget.jpg", cap: l("Pantai Joget Club di Roblox", "Pantai Joget Club on Roblox") },
    { src: "/img/gallery/jump.jpg", cap: l("+1 Jump Every Second di Roblox", "+1 Jump Every Second on Roblox") },
    { src: "/img/gallery/quba.jpg", cap: l("Masjid Quba, Madinah", "Quba Mosque, Madinah") },
    { src: "/img/gallery/uhud.jpg", cap: l("Jabal Uhud, Madinah", "Mount Uhud, Madinah") },
    { src: "/img/gallery/langit.jpg", cap: l("Istirahat sebentar di luar", "A short break outside") },
  ],

  sideIntro: l(
    "Yang saya kerjakan karena penasaran: game, server, mod, alat AI, dan video. Sebagian besar dipakai teman dan keluarga.",
    "What I build out of curiosity: games, servers, mods, AI tools and video. Most of it is used by friends and family."
  ),
  side: SIDE,

  letter: [
    l(
      "Saya belajar komputer sejak SMK Telkom Makassar, mulai dari kabel jaringan dan instalasi Windows. Di kuliah, skripsi saya adalah meteran air prabayar berbasis token dengan ESP32, dan sejak itu saya suka membuat hal yang benar-benar dipakai orang.",
      "I've been learning computers since vocational school at SMK Telkom Makassar, starting with network cables and Windows installs. My university thesis was a token-based prepaid water meter on an ESP32, and since then I've liked making things people actually use."
    ),
    l(
      "Pekerjaan pertama saya di lapangan bersama Telkom Akses, lalu menyunting berita di iNews TV, membuat konten TikTok, dan hampir tiga tahun menjadi IT support. Semua itu membuat saya terbiasa dengan tenggat, pengguna yang tidak sabar, dan masalah yang harus selesai hari itu juga.",
      "My first job was field work with Telkom Akses, then editing news at iNews TV, making TikTok content, and almost three years in IT support. All of that got me used to deadlines, impatient users, and problems that have to be fixed the same day."
    ),
    l(
      "Sekarang saya fokus membangun website untuk bisnis lokal. Saya memakai AI sebagai alat kerja, dan saya selalu <mark>terbuka soal itu kepada klien dan perusahaan</mark>. AI mempercepat pengerjaan, sedangkan rancangan, pengecekan, dan tanggung jawabnya tetap di tangan saya.",
      "These days I focus on building websites for local businesses. I use AI as a working tool and I'm always <mark>open about that with clients and employers</mark>. AI makes the work faster; the design, the checking and the responsibility stay with me."
    ),
    l(
      "Kalau kamu butuh developer yang juga paham sisi jaringan dan perangkat, atau sekadar ingin main game Roblox saya, silakan hubungi saya.",
      "If you need a developer who also understands networks and hardware, or you just want to play one of my Roblox games, get in touch."
    ),
  ],

  cv: {
    note: l("Ringkasan riwayat kerja. Versi lengkap ada di PDF.", "A summary. The full version is in the PDF."),
    groups: [
      { id: "exp", title: l("Pengalaman", "Experience"), rows: [
        { t: l("Web Developer (freelance)", "Web Developer (freelance)"), y: "2026 –", d: l("Website production untuk travel, kapal wisata, sekolah dan F&B, dari kebutuhan sampai deploy.", "Production websites for travel, boat charter, education and F&B, from requirements to deployment.") },
        { t: l("IT Support · PT. Al Ikhlas Wisata Mandiri", "IT Support · PT. Al Ikhlas Wisata Mandiri"), y: "2023 – 2025", d: l("Hardware, software dan jaringan kantor; membangun dan merawat awmtour.com.", "Office hardware, software and network; built and maintained awmtour.com.") },
        { t: l("Video Content Creator (magang) · Magau Kreatif Digital", "Video Content Creator (intern) · Magau Kreatif Digital"), y: "2024 – 2025", d: l("Riset tren, naskah dan video pendek TikTok.", "Trend research, scripts and short TikTok videos.") },
        { t: l("Video Editor · iNews TV Makassar", "Video Editor · iNews TV Makassar"), y: "2022 – 2023", d: l("Menyunting video berita dan naskah untuk siaran.", "Edited news video and scripts for broadcast.") },
        { t: l("Network Technician (magang) · Telkom Akses", "Network Technician (intern) · Telkom Akses"), y: "2018", d: l("Instalasi dan perawatan jaringan di lapangan.", "Field network installation and maintenance.") },
      ] },
      { id: "edu", title: l("Pendidikan", "Education"), rows: [
        { t: l("S1 Teknik Komputer · Universitas Negeri Makassar", "BEng Computer Engineering · Universitas Negeri Makassar"), y: "2020 – 2024", d: l("IPK 3.55 / 4.00. Skripsi: meteran air prabayar berbasis token dengan ESP32.", "GPA 3.55 / 4.00. Thesis: token-based prepaid water meter on ESP32.") },
        { t: l("SMK Teknik Komputer & Jaringan · SMK Telkom Makassar", "Vocational school, Computer & Network Engineering · SMK Telkom Makassar"), y: "2017 – 2020" },
      ] },
      { id: "cert", title: l("Sertifikasi", "Certifications"), rows: [
        { t: l("Networking Essentials · Cisco Networking Academy", "Networking Essentials · Cisco Networking Academy"), y: "2019" },
        { t: l("Uji Kompetensi TKJ · nilai 97, predikat Istimewa", "Computer & Network competency exam · score 97, Distinction"), y: "2020" },
        { t: l("TOEFL ITP · skor 483", "TOEFL ITP · score 483"), y: "2026" },
      ] },
      { id: "skills", title: l("Keahlian", "Skills"), rows: [
        { t: l("Frontend", "Frontend"), y: "React · Next.js · Vue · Tailwind" },
        { t: l("Backend", "Backend"), y: "Laravel · PHP · Node.js · Express" },
        { t: l("Database", "Database"), y: "MySQL · PostgreSQL · SQLite · Prisma" },
        { t: l("AI & alat", "AI & tools"), y: "Claude Code · Cursor · MCP · n8n · Git" },
        { t: l("IT & jaringan", "IT & network"), y: "Troubleshooting · Cisco · VPS · SSH" },
        { t: l("Media", "Media"), y: "DaVinci Resolve · Premiere · Blender" },
        { t: l("Bahasa", "Languages"), y: "Indonesia · English" },
      ] },
    ],
    files: [
      { label: l("CV Web Developer (EN)", "Résumé · Web Developer (EN)"), href: "/cv/Ahmad-Thahir-CV-Web-Developer-EN.pdf" },
      { label: l("CV Web Developer (ID)", "Résumé · Web Developer (ID)"), href: "/cv/Ahmad-Thahir-CV-Web-Developer-ID.pdf" },
      { label: l("CV IT Support (ID)", "Résumé · IT Support (ID)"), href: "/cv/Ahmad-Thahir-CV-IT-Support-ID.pdf" },
    ],
  },

  contact: {
    email: "hello@ahmadthahir.com",
    wa: "6285111230286",
    waShown: "+62 851-1123-0286",
    city: l("Makassar, Sulawesi Selatan", "Makassar, South Sulawesi, Indonesia"),
    p1: l("Ada proyek, lowongan, atau sekadar ingin menyapa?", "A project, a job opening, or just saying hello?"),
    p2: l("Tulis satu kalimat, saya balas.", "Write one line and I'll reply."),
    fieldLabel: l("Pesan untuk Ahmad", "Message to Ahmad"),
    placeholder: l("Halo Ahmad, saya ingin…", "Hi Ahmad, I'd like to…"),
    submit: l("Kirim pesan", "Send message"),
    routeLabel: l("Kirim lewat", "Send via"),
    nextWa: l("Pesanmu dibuka di WhatsApp, tinggal tekan kirim.", "Your message opens in WhatsApp, ready to send."),
    nextMail: l("Pesanmu dibuka di aplikasi email, tinggal tekan kirim.", "Your message opens in your email app, ready to send."),
    fallback: l("Halo Ahmad, saya melihat website-mu.", "Hi Ahmad, I saw your website."),
    subject: l("Halo dari ahmadthahir.com", "Hello from ahmadthahir.com"),
    caption: l("Di kantor AWM Tour", "At AWM Tour's office"),
  },

  footer: {
    alt: l("Ahmad Thahir berihram di Masjidil Haram", "Ahmad Thahir in ihram at Masjidil Haram"),
    legal: l("Dibangun dengan Next.js di Makassar.", "Built with Next.js in Makassar."),
  },

  stage: [
    { id: "hero", src: "/img/portrait.jpg", pos: "50% 30%", caption: l("Ahmad Thahir, Makassar", "Ahmad Thahir, Makassar") },
  ],
  stage2: [
    { id: "games", src: "/img/arena.jpg", pos: "50% 50%", caption: l("Rune Blade Arena, Roblox", "Rune Blade Arena, Roblox") },
    { id: "joget", src: "/img/joget.jpg", pos: "50% 50%", caption: l("Pantai Joget Club, Roblox", "Pantai Joget Club, Roblox") },
    { id: "ai", src: "/img/desk.jpg", pos: "50% 30%", caption: l("Kantor AWM Tour, Makassar", "At AWM Tour's office, Makassar") },
    { id: "letter", src: "/img/formal.jpg", pos: "50% 50%", caption: l("Ahmad Thahir", "Ahmad Thahir") },
  ],
};

/* ---------- the planner: keyword rules drawn from real projects ---------- */
// the brief is optional: an empty one leaves no dangling "My business:"
const aboutBiz = (brief: string, lang: Lang) =>
  brief.trim() ? (lang === "id" ? " Bisnis saya: " : " My business: ") + brief.trim() : "";

type Rule = { keys: string[]; title: L; ref: string; pages: L; features: L; stack: string; time: L };
const RULES: Rule[] = [
  { keys: ["plumb", "electric", "builder", "tradie", "trade", "roof", "carpent", "painter", "landscap", "tukang", "ledeng", "listrik", "bengkel"], ref: l("demo Tuart Coast (fiktif)", "Tuart Coast demo (fictional)").en,
    title: l("Website jasa tukang & servis", "Website for a trade or local service"),
    pages: l("Satu halaman panjang atau 5–7 halaman: layanan, area, hasil kerja, ulasan, kontak", "One long page or 5–7 pages: services, suburbs, recent jobs, reviews, contact"),
    features: l("Tombol telepon & minta penawaran di layar pertama, lisensi dan asuransi terlihat, formulir ke email", "Call and quote buttons on the first screen, licence and insurance shown, enquiry form to your inbox"),
    stack: "HTML · CSS · Hostinger", time: l("7 hari – 3 minggu", "7 days – 3 weeks") },
  { keys: ["umrah", "haji", "travel", "jamaah", "tour", "wisata religi"], ref: "AWM Tour",
    title: l("Website travel umrah + panel admin", "Umrah travel website + admin panel"),
    pages: l("Beranda, paket & jadwal, galeri, blog, FAQ, daftar online", "Home, packages & schedules, gallery, blog, FAQ, online sign-up"),
    features: l("Data jamaah & paspor, cicilan, tombol WhatsApp per paket, panel admin", "Pilgrim & passport records, instalments, WhatsApp button per package, admin panel"),
    stack: "Next.js · Laravel · MySQL", time: l("4–8 minggu", "4–8 weeks") },
  { keys: ["kapal", "phinisi", "pinisi", "boat", "liveaboard", "labuan", "bajo", "charter", "diving", "snorkel"], ref: "Natural Liveaboard",
    title: l("Website sewa kapal tiga bahasa", "Three-language boat charter site"),
    pages: l("Beranda, kapal & kabin, paket trip, galeri, FAQ, booking", "Home, boats & cabins, trip packages, gallery, FAQ, booking"),
    features: l("Bahasa Indonesia/Inggris/Mandarin, harga per kabin, booking ke WhatsApp/email", "Indonesian/English/Mandarin, per-cabin pricing, booking to WhatsApp/email"),
    stack: "Laravel · Filament · MySQL", time: l("3–6 minggu", "3–6 weeks") },
  { keys: ["sekolah", "school", "siswa", "murid", "guru", "absensi", "kelas", "student", "teacher", "attendance"], ref: "SIPORENNU",
    title: l("Sistem informasi sekolah", "School information system"),
    pages: l("Login per peran, dashboard guru, data siswa, laporan, pengumuman", "Role-based login, teacher dashboard, student records, reports, announcements"),
    features: l("Akun murid/guru/admin, catatan harian, unggah foto, video pelatihan", "Student/teacher/admin accounts, daily logs, photo upload, training videos"),
    stack: "Laravel · MySQL · VPS", time: l("6–10 minggu", "6–10 weeks") },
  { keys: ["roti", "bakery", "kue", "cake", "toko", "shop", "outlet", "makan", "restoran", "cafe", "kafe", "kuliner", "food", "katalog", "restaurant", "menu", "catering", "katering"], ref: "Evely Cake & Bakery",
    title: l("Company profile + katalog produk", "Company profile + product catalogue"),
    pages: l("Beranda, katalog, hampers, lokasi outlet, kontak", "Home, catalogue, hampers, outlet locations, contact"),
    features: l("Panel admin untuk produk & pesanan, pesan lewat WhatsApp", "Admin panel for products & orders, ordering via WhatsApp"),
    stack: "Laravel · Filament · MySQL", time: l("2–4 minggu", "2–4 weeks") },
  { keys: ["kos", "kost", "rental", "sewa", "mobil", "car", "rent", "klinik", "clinic", "dokter", "dental", "gigi", "dentist", "salon", "barber", "spa", "beauty", "booking"], ref: l("demo kos, rental & klinik", "rental & clinic demos").id,
    title: l("Website layanan lokal dengan booking", "Local service site with booking"),
    pages: l("Beranda, layanan & harga, galeri, lokasi, kontak", "Home, services & prices, gallery, location, contact"),
    features: l("Ketersediaan, formulir booking, tombol WhatsApp, Google Maps", "Availability, booking form, WhatsApp button, Google Maps"),
    stack: "Next.js · Tailwind", time: l("1–3 minggu", "1–3 weeks") },
  { keys: ["stok", "stock", "inventaris", "inventory", "gudang", "barang", "kasir", "penjualan", "sales", "laporan"], ref: "Inventaris & Dashboard Sales",
    title: l("Sistem stok & laporan penjualan", "Stock & sales reporting system"),
    pages: l("Dashboard, barang masuk/keluar, laporan harian, pengguna", "Dashboard, stock in/out, daily reports, users"),
    features: l("Laporan bisa dicetak, impor Excel, ringkasan ke WhatsApp", "Printable reports, Excel import, summaries to WhatsApp"),
    stack: "Next.js · PostgreSQL · Prisma", time: l("3–6 minggu", "3–6 weeks") },
];

export function plan(brief: string, lang: Lang) {
  const s = brief.toLowerCase();
  const scored = RULES.map((r) => ({ r, n: r.keys.filter((k) => s.includes(k)).length })).sort((a, b) => b.n - a.n);
  const hit = scored[0].n > 0 ? scored[0].r : null;
  const L = (x: L) => x[lang];
  if (!hit) {
    return {
      title: lang === "id" ? "Website company profile" : "Company profile website",
      tag: lang === "id" ? "Belum ada kata kunci yang cocok. Ini titik awal yang umum." : "No matching keywords yet. This is a common starting point.",
      rows: [
        [lang === "id" ? "Halaman" : "Pages", lang === "id" ? "Beranda, layanan, tentang, galeri, kontak" : "Home, services, about, gallery, contact"],
        [lang === "id" ? "Fitur" : "Features", lang === "id" ? "Tombol WhatsApp, Google Maps, SEO dasar" : "WhatsApp button, Google Maps, basic SEO"],
        ["Stack", "Next.js · Tailwind"],
        [lang === "id" ? "Perkiraan waktu" : "Rough timeline", lang === "id" ? "1–3 minggu" : "1–3 weeks"],
      ] as [string, string][],
      message: (lang === "id" ? "Halo Ahmad, saya mau tanya soal website." : "Hi Ahmad, I'd like to ask about a website.") + aboutBiz(brief, lang),
    };
  }
  return {
    title: L(hit.title),
    tag: (lang === "id" ? "Berdasarkan proyek yang sudah jalan: " : "Based on a shipped project: ") + hit.ref,
    rows: [
      [lang === "id" ? "Halaman" : "Pages", L(hit.pages)],
      [lang === "id" ? "Fitur" : "Features", L(hit.features)],
      ["Stack", hit.stack],
      [lang === "id" ? "Perkiraan waktu" : "Rough timeline", L(hit.time)],
    ] as [string, string][],
    message:
      (lang === "id" ? `Halo Ahmad, saya tertarik dengan "${L(hit.title)}".` : `Hi Ahmad, I'm interested in "${L(hit.title)}".`) + aboutBiz(brief, lang),
  };
}


