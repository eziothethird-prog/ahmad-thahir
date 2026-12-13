import type { Metadata } from "next";
import { Imbue, Albert_Sans } from "next/font/google";
import "./globals.css";

const display = Imbue({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const text = Albert_Sans({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmadthahir.com"),
  title: "Ahmad Thahir | Web Developer & IT Support, Makassar",
  description:
    "Ahmad Thahir, web developer & IT support di Makassar. Membangun website untuk travel umrah, kapal wisata, sekolah, dan F&B, plus game Roblox dan alat AI. Terbuka untuk kerja & proyek freelance.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Ahmad Thahir | Web Developer & IT Support",
    description: "Production websites, IT support, Roblox games and AI tools. Makassar, Indonesia.",
    url: "https://ahmadthahir.com",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

const PERSON = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ahmadthahir.com/#person",
      name: "Ahmad Thahir",
      url: "https://ahmadthahir.com",
      image: "https://ahmadthahir.com/img/portrait.jpg",
      email: "mailto:hello@ahmadthahir.com",
      jobTitle: "Web Developer & IT Support",
      address: { "@type": "PostalAddress", addressLocality: "Makassar", addressRegion: "Sulawesi Selatan", addressCountry: "ID" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Universitas Negeri Makassar" },
        { "@type": "HighSchool", name: "SMK Telkom Makassar" },
      ],
      knowsAbout: ["Web development", "Next.js", "React", "Laravel", "IT support", "Computer networking", "Roblox game development", "ESP32"],
      knowsLanguage: ["id", "en"],
      sameAs: [
        "https://www.linkedin.com/in/ahmad-thahir/",
        "https://github.com/eziothethird-prog",
        "https://instagram.com/atstaaa/",
        "https://www.tiktok.com/@atstaaa",
        "https://www.roblox.com/users/927017203/profile",
      ],
    },
    { "@type": "WebSite", "@id": "https://ahmadthahir.com/#site", url: "https://ahmadthahir.com", name: "Ahmad Thahir", inLanguage: ["id", "en"], author: { "@id": "https://ahmadthahir.com/#person" } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${text.variable}`}>
      <head>
        {/* restores the saved language before paint and enables entrance motion only when JS runs */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem('lang');if(l==='en'||location.pathname.indexOf('/websites')===0||location.pathname.indexOf('/demos')===0)document.documentElement.lang='en'}catch(e){}document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body>
        {/* structured data so search engines can show who this is */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
        {children}
      </body>
    </html>
  );
}
