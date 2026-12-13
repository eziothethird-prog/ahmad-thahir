export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", gap: 24, padding: "48px 24px", textAlign: "left", maxWidth: 640, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(56px, 12vw, 120px)", lineHeight: 0.95, margin: 0 }}>Page not found</h1>
      <p style={{ fontSize: 18, margin: 0 }}>Halaman ini tidak ada. This page doesn&apos;t exist, or it moved.</p>
      <p style={{ fontSize: 18, margin: 0, display: "flex", gap: 24, flexWrap: "wrap" }}>
        <a href="/">Ahmad Thahir, portfolio</a>
        <a href="/websites">Websites for business</a>
      </p>
    </main>
  );
}
