// Captures the live project sites into public/img/shots. Run: node scripts/shots.cjs
const { chromium } = require(process.env.PW || "playwright");
const sites = {
  awmtour: "https://awmtour.com",
  liveaboard: "https://naturalliveaboard.com",
  siporennu: "https://siporennu.my.id",
  saham: "https://dashboard-saham-iu7x.vercel.app",
  sales: "https://dashboard-sales-swart.vercel.app",
  kos: "https://kos-melati-demo.vercel.app",
  rental: "https://kencana-rentcar-demo.vercel.app",
  dental: "https://marlow-street-dental-demo.vercel.app",
};
(async () => {
  const b = await chromium.launch(process.env.CH ? { channel: process.env.CH } : {});
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  for (const [k, u] of Object.entries(sites)) {
    try {
      await p.goto(u, { waitUntil: "networkidle", timeout: 45000 });
      await p.waitForTimeout(2500);
      await p.screenshot({ path: `public/img/shots/${k}.png` });
      console.log("ok", k);
    } catch (e) { console.log("fail", k, e.message.split("\n")[0]); }
  }
  await b.close();
})();
