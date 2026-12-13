import type { L } from "./content";
const l = (id: string, en: string): L => ({ id, en });

type Project = {
  id: string; name: string; kind: L; year: string; img?: string; alt: L;
  title: L; desc: L; points: L[]; stack: string; link?: string;
};
type SideItem = { name: string; desc: L; tech?: string; link?: string };
type SideGroup = { id: string; stage: string; title: L; items: SideItem[]; shot?: { src: string; alt: L } };

export const WORK: Project[] = [
  {
    id: "awm", name: "AWM Tour", year: "2023–2026", img: "/img/shots/awmtour.jpg",
    kind: l("Travel umrah", "Umrah travel"),
    alt: l("Beranda awmtour.com", "The awmtour.com home page"),
    title: l("Website, portal jamaah, dan sistem admin biro umrah", "Website, pilgrim portal and admin system for an umrah agency"),
    desc: l(
      "Platform lengkap untuk biro perjalanan umrah berizin di Makassar: situs publik dua bahasa, portal jamaah untuk booking dan pembayaran, serta panel admin yang kini mencakup akuntansi, gudang, SDM, CRM, dan portal agen.",
      "A full platform for a licensed umrah travel agency in Makassar: a bilingual public site, a pilgrim portal for booking and payment, and an admin panel that now covers accounting, warehouse, HR, CRM and an agent portal."
    ),
    points: [
      l("Booking banyak jamaah, unggah dokumen, cicilan bebas dengan bukti QRIS/transfer", "Multi-pilgrim booking, document upload, flexible instalments with QRIS/transfer proof"),
      l("Surat rekomendasi paspor dalam PDF dengan QR dan tautan verifikasi publik", "Passport recommendation letters as PDF with QR code and a public verification link"),
      l("421 tes otomatis, deploy lewat GitHub Actions", "421 automated tests, deployed through GitHub Actions"),
    ],
    stack: "Laravel 11 · Next.js · React · Tailwind · MySQL · Cloudflare R2",
    link: "https://awmtour.com",
  },
  {
    id: "nla", name: "Natural Liveaboard", year: "2026", img: "/img/shots/liveaboard.jpg",
    kind: l("Kapal wisata", "Boat charter"),
    alt: l("Beranda naturalliveaboard.com", "The naturalliveaboard.com home page"),
    title: l("Website sewa kapal phinisi di Labuan Bajo, tiga bahasa", "Phinisi charter website for Labuan Bajo, in three languages"),
    desc: l(
      "Company profile dan katalog trip untuk usaha liveaboard dengan dua kapal phinisi. Tamu bisa memilih open trip per kabin atau private charter, lalu memesan lewat WhatsApp. Dikerjakan berdua dengan rekan developer.",
      "Company profile and trip catalogue for a liveaboard business with two phinisi boats. Guests choose an open trip per cabin or a private charter, then book over WhatsApp. Built together with a fellow developer."
    ),
    points: [
      l("Bahasa Indonesia, Inggris, dan Mandarin", "Indonesian, English and Simplified Chinese"),
      l("Panel admin Filament untuk trip, kapal, dan galeri", "Filament admin for trips, boats and gallery"),
    ],
    stack: "Laravel 11 · Filament 3 · Tailwind · Alpine.js · MySQL",
    link: "https://naturalliveaboard.com",
  },
  {
    id: "sip", name: "SIPORENNU", year: "2026", img: "/img/shots/siporennu-rfid.jpg",
    kind: l("Sistem sekolah", "School system"),
    alt: l("Kotak pembaca RFID SIPORENNU di tangan", "The SIPORENNU RFID reader box in hand"),
    title: l("Sistem informasi sekolah dengan absensi RFID", "School information system with RFID attendance"),
    desc: l(
      "Sistem khusus untuk sebuah madrasah di Makassar. Siswa menempelkan kartu di gerbang, absensinya tercatat, dan orang tua langsung menerima notifikasi di HP. Masih dalam tahap pengembangan dan uji coba.",
      "A custom system for a school in Makassar. Students tap a card at the gate, attendance is recorded, and parents get a notification on their phone straight away. Still in development and trial."
    ),
    points: [
      l("Pembaca RFID ESP32 + OLED di empat titik gerbang", "ESP32 RFID readers with OLED at four gate points"),
      l("Login murid, guru, admin, kepala sekolah; poin kedisiplinan; laporan foto dengan PDF ber-QR", "Logins for students, teachers, admins and the principal; discipline points; photo reports with QR-signed PDFs"),
      l("Video pelatihan animasi dengan suara AI lokal", "Animated training videos with a local AI voice"),
    ],
    stack: "Laravel · Next.js · PostgreSQL · ESP32 · VPS",
  },
  {
    id: "evely", name: "Evely Bakery", year: "2026", img: "/img/evely.jpg",
    kind: l("F&B", "F&B"),
    alt: l("Beranda website Evely Cake & Bakery", "The Evely Cake & Bakery website home page"),
    title: l("Company profile dan katalog toko roti di Makassar", "Company profile and catalogue for a Makassar bakery"),
    desc: l(
      "Menggantikan katalog Instagram yang tidak aktif: katalog produk dengan varian, hampers, daftar outlet, dan formulir pre-order yang langsung masuk ke WhatsApp. Pemilik mengubah semua isi sendiri lewat panel admin.",
      "Replaced an inactive Instagram catalogue: a product catalogue with variants, hampers, outlet list and a pre-order form that goes straight to WhatsApp. The owner edits everything through an admin panel."
    ),
    points: [],
    stack: "Laravel 13 · Filament 4 · Tailwind 4 · MySQL",
  },
  {
    id: "sales", name: "Dashboard Sales", year: "2026", img: "/img/shots/sales.jpg",
    kind: l("Distributor", "Distributor"),
    alt: l("Tampilan dashboard sales", "The sales dashboard"),
    title: l("Laporan kinerja sales dari ekspor SAP", "Sales performance report from SAP exports"),
    desc: l(
      "Tim sales cukup mengunggah file ekspor SAP, lalu dashboard menampilkan KPI, tren harian, performa tiap salesman, dan grup produk. Semua diproses di browser, jadi data tidak keluar dari komputer pengguna.",
      "The sales team uploads an SAP export and the dashboard shows KPIs, daily trends, each salesperson's performance and product groups. Everything runs in the browser, so the data never leaves the user's computer."
    ),
    points: [l("Menemukan salah hitung 100× pada kuantitas di brief awal", "Caught a 100× quantity error in the original brief")],
    stack: "Next.js · TypeScript · Recharts · SheetJS",
    link: "https://dashboard-sales-swart.vercel.app/",
  },
  {
    id: "saham", name: "Dashboard Saham", year: "2026", img: "/img/shots/saham.jpg",
    kind: l("Penelitian skripsi", "Thesis research"),
    alt: l("Dashboard analisis saham", "The stock analysis dashboard"),
    title: l("Dashboard analisis saham sektor consumer goods", "Stock analysis dashboard for consumer-goods shares"),
    desc: l(
      "Dibangun untuk penelitian skripsi seorang mahasiswa: analisis teknikal (candlestick, MA, RSI, MACD), rasio fundamental 2022–2025, dan perbandingan lima emiten bursa Indonesia dalam skor 0–100.",
      "Built for a student's thesis research: technical analysis (candlestick, MA, RSI, MACD), fundamental ratios for 2022–2025, and a 0–100 comparison of five Indonesian listed companies."
    ),
    points: [],
    stack: "Next.js · FastAPI · pandas · yfinance · Recharts",
    link: "https://dashboard-saham-iu7x.vercel.app",
  },
  {
    id: "demos", name: "Demo bisnis lokal", year: "2026", img: "/img/shots/kos.jpg",
    kind: l("Demo untuk calon klien", "Prospect demos"),
    alt: l("Demo website kos-kosan", "The boarding-house website demo"),
    title: l("Contoh website untuk kos, rental mobil, dan klinik gigi", "Sample sites for a boarding house, a car rental and a dental clinic"),
    desc: l(
      "Demo dengan merek fiktif yang saya buat untuk calon klien, supaya mereka melihat hasil nyata sebelum memutuskan. Kos lengkap dengan panel pemilik (tagihan per kamar, pengingat WhatsApp), rental mobil dengan cek ketersediaan, dan klinik gigi untuk pasar Australia.",
      "Demos under fictional brands that I built for prospects, so they see something real before deciding. A boarding house with an owner panel (per-room billing, WhatsApp reminders), a car rental with availability checks, and a dental clinic for the Australian market."
    ),
    points: [],
    stack: "HTML · JavaScript · Vercel",
    link: "https://kos-melati-demo.vercel.app",
  },
  {
    id: "mua", name: "Marketplace MUA", year: "2026", img: "/img/shots/mua.png",
    kind: l("Demo produk", "Product demo"),
    alt: l("Halaman checkout demo marketplace make-up artist", "Checkout page of the make-up artist marketplace demo"),
    title: l("Marketplace jasa make-up artist dengan payment gateway", "Make-up artist marketplace with a payment gateway"),
    desc: l(
      "Prototipe yang bisa diklik untuk platform pemesanan MUA: cari berdasarkan acara dan kecamatan, profil dengan portofolio dan jadwal, chat, lalu checkout dengan QRIS, virtual account, atau e-wallet. Dana ditahan sampai acara selesai, lalu dibagi otomatis antara MUA dan platform.",
      "A clickable prototype of a make-up artist booking platform: search by event and district, profiles with portfolio and schedule, chat, then checkout with QRIS, virtual account or e-wallet. Payment is held until the event is done, then split between the artist and the platform."
    ),
    points: [],
    stack: "HTML · Alpine.js · Vercel",
    link: "https://flawless.ahmadthahir.com",
  },
  {
    id: "kapal", name: "Sisfo Kapal", year: "2026",
    kind: l("Tugas kuliah", "Course project"),
    alt: l("Sisfo Kapal", "Sisfo Kapal"),
    title: l("Sistem pemesanan tiket kapal dan paket wisata", "Ferry ticket and tour package booking system"),
    desc: l(
      "Tugas mata kuliah sistem informasi: peran admin dan pelanggan, delapan produk tiket dan paket wisata ke Komodo, Raja Ampat, dan Labuan Bajo, diskon, tiga metode pembayaran, cetak struk, dan laporan.",
      "An information-systems course project: admin and customer roles, eight ticket and tour products to Komodo, Raja Ampat and Labuan Bajo, discounts, three payment methods, printed receipts and reports."
    ),
    points: [],
    stack: "Next.js 16 · Prisma · NextAuth · Tailwind",
  },
  {
    id: "skripsi", name: "Meteran air ESP32", year: "2024",
    kind: l("Skripsi", "Thesis"),
    alt: l("Meteran air prabayar", "Prepaid water meter"),
    title: l("Meteran air prabayar berbasis token", "Token-based prepaid water meter"),
    desc: l(
      "Skripsi S1 saya: meteran air yang hanya mengalirkan air setelah token valid dimasukkan. Token dienkripsi dengan Caesar Cipher, dan alat menolak semua token yang salah atau dipakai ulang.",
      "My undergraduate thesis: a water meter that only lets water through after a valid token is entered. Tokens are encrypted with a Caesar cipher, and the device rejects every wrong or reused token."
    ),
    points: [l("100% token valid terverifikasi; dipublikasikan di repositori UNM", "100% of valid tokens verified; published in the UNM repository")],
    stack: "ESP32 · YF-S201 · Solenoid valve · C++",
  },
];

export const SIDE: SideGroup[] = [
  {
    id: "games", stage: "games",
    title: l("Game Roblox", "Roblox games"),
    items: [
      { name: "+1 Jump Every Second",
        desc: l("Simulator lompat: tinggi lompatan bertambah tiap detik, tiga dunia, telur dan pet, rebirth, leaderboard, event Halloween.",
                "A jump simulator: jump height grows every second, three worlds, eggs and pets, rebirths, leaderboards, a Halloween event."),
        tech: "Luau · DataStore · Game Pass", link: "https://www.roblox.com/games/96434064303855" },
      { name: "Pantai Joget Club",
        desc: l("Tempat nongkrong pantai bareng kakak: panggung di atas laut, 23 gaya joget yang bisa sinkron, antrean request lagu, dan papan donasi.",
                "A beach hangout run with my sibling: an over-water stage, 23 dances that can sync, a song-request queue and a donation board."),
        tech: "Luau · Roblox Studio", link: "https://www.roblox.com/games/95578322798594" },
      { name: "Rune Blade Arena",
        desc: l("Prototipe arena malam: gelombang monster, bos tiap gelombang kelima, delapan senjata dengan elemen dan tingkat kelangkaan.",
                "A night-arena prototype: waves of monsters, a boss every fifth wave, eight weapons with elements and rarities."),
        tech: "Luau · Blender · VFX" },
    ],
    shot: { src: "/img/jump.jpg", alt: l("Thumbnail game +1 Jump Every Second", "Thumbnail for +1 Jump Every Second") },
  },
  {
    id: "servers", stage: "ai",
    title: l("Server & mod game", "Game servers & mods"),
    items: [
      { name: "Minecraft Bedrock",
        desc: l("Konverter schematic Java ke perintah Bedrock, dipakai membangun rumah dan kastil besar di server teman tanpa cheat.",
                "A converter from Java schematics to Bedrock commands, used to build a house and a large castle on a friend's server without cheats."),
        tech: "Node.js · minecraft-data" },
      { name: "Project Zomboid",
        desc: l("Server dedicated Build 42 di VPS Ubuntu untuk main bareng teman, dengan service otomatis update dan preset sandbox sendiri.",
                "A Build 42 dedicated server on an Ubuntu VPS for playing with friends, with an auto-updating service and a custom sandbox preset."),
        tech: "Linux · systemd · SteamCMD" },
      { name: "Resident Evil co-op",
        desc: l("Memindahkan mod co-op lokal dari RE2 ke Resident Evil terbaru, untuk dimainkan sendiri. Kontroler pemain kedua sudah terbaca terpisah.",
                "Porting a local co-op mod from RE2 to the newest Resident Evil, for personal play. The second player's controller is already read separately."),
        tech: "Lua · REFramework" },
    ],
  },
  {
    id: "ai", stage: "ai",
    title: l("AI & otomasi", "AI & automation"),
    items: [
      { name: "Auto Clipper",
        desc: l("Mengubah video panjang menjadi 3–10 klip vertikal dengan caption per kata dan judul, semuanya di komputer sendiri tanpa biaya.",
                "Turns a long video into 3–10 vertical clips with word-by-word captions and titles, all on my own computer at no cost."),
        tech: "Python · faster-whisper · Ollama · ffmpeg" },
      { name: "CS AI WhatsApp",
        desc: l("Bot layanan pelanggan untuk travel fiktif: menjawab harga dan FAQ, mencatat booking ke Google Sheets, dan menyerahkan ke admin saat pelanggan kesal.",
                "A customer-service bot for a fictional travel agency: answers prices and FAQs, logs bookings to Google Sheets, and hands over to a human when a customer is upset."),
        tech: "Node.js · WhatsApp Cloud API · Apps Script" },
      { name: "Memori sesi + knowledge graph",
        desc: l("Semua percakapan kerja saya dengan Claude diarsipkan, disensor, dan dipetakan menjadi graph sekitar 2.300 node, supaya sesi baru tahu apa yang sudah dikerjakan.",
                "Every working conversation I have with Claude is archived, redacted and mapped into a graph of about 2,300 nodes, so a new session knows what was already done."),
        tech: "Python · Graphify · Claude Code" },
      { name: "AI lokal",
        desc: l("Server MCP kecil agar Claude bisa membagi pekerjaan teks ke model lokal Gemma dan Qwen di GPU sendiri.",
                "A small MCP server so Claude can hand text jobs to local Gemma and Qwen models on my own GPU."),
        tech: "MCP · Ollama" },
      { name: "Trading research",
        desc: l("Menguji strategi forex, kripto, dan arbitrase dengan data nyata dan biaya nyata. Hasilnya: tidak ada yang untung setelah biaya, jadi modal tidak dipakai trading.",
                "Tested forex, crypto and arbitrage strategies on real data with real fees. The result: none was profitable after costs, so no capital went into trading."),
        tech: "Python · backtest · paper trading" },
      { name: "Admin Pintar AI",
        desc: l("Akun konten faceless tentang AI untuk UMKM, dengan posting terjadwal setiap pukul 19.00.",
                "A faceless content brand about AI for small businesses, with scheduled posts every day at 19:00."),
        link: "https://youtube.com/@AdminPintarAI" },
    ],
  },
  {
    id: "creative", stage: "joget",
    title: l("Video & kreatif", "Video & creative"),
    items: [
      { name: "Video promosi GUTF 2026",
        desc: l("Video booth sebuah biro umrah untuk Garuda Indonesia Umrah Travel Fair di Makassar, disunting di DaVinci Resolve dengan motion graphics.",
                "A booth video for an umrah agency at the Garuda Indonesia Umrah Travel Fair in Makassar, edited in DaVinci Resolve with motion graphics."),
        tech: "DaVinci Resolve · HyperFrames · ffmpeg" },
      { name: "Model 3D untuk game",
        desc: l("Alur dari gambar referensi ke model Blender lalu langsung ke Roblox Studio: ramuan, pet, pohon, dan musuh arena.",
                "A pipeline from a reference picture to a Blender model and straight into Roblox Studio: potions, pets, trees and arena enemies."),
        tech: "Blender · Roblox Open Cloud" },
      { name: "VTuber",
        desc: l("Rancangan karakter VTuber dan pengaturan voice changer real-time, masih tahap eksplorasi.",
                "A VTuber character design and real-time voice-changer setup, still exploratory."),
        tech: "VRoid · Blender · VCClient" },
    ],
    shot: { src: "/img/beachclub.jpg", alt: l("Pantai Joget Club di Roblox", "Pantai Joget Club in Roblox") },
  },
];
