"use client";

import { useEffect, useState } from "react";

const EMAIL = "thahir@ahmadthahir.com";
// Questions are what I need to build the free first look, so the first reply can be the preview, not more questions.
const SITE_BODY =
  "Hi Ahmad,\n\nBusiness name:\nWhat we do (trade or services):\nSuburbs we work in:\nPhone number customers call:\nCurrent website, Google listing or Facebook page (if any):\nWhat we want more of (calls, quote requests, bookings):\nPhotos of our work we can send (yes / no):\nWhen we'd like it live:\n\nThanks,\n";
const MAPS_BODY =
  "Hi Ahmad,\n\nBusiness name:\nLink to our Google listing (or 'not set up yet'):\nWhat we do (trade or services):\nSuburbs we work in:\nPlan we're interested in (Tidy, Active, Listing + Directories, not sure):\n\nThanks,\n";
const mail = (subject: string, body = SITE_BODY) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const QUOTE_MAIL = mail("Free first look at a website for my business");
const MAPS_MAIL = mail("Our Google listing", MAPS_BODY);

const DENTAL_DEMO = "https://marlow-street-dental-demo.vercel.app";
const TRADES_DEMO: string | null = "/demos/tuart-coast/";

const WORK = [
  { name: "AWM Tour", href: "https://awmtour.com", img: "/img/shots/awmtour.jpg", what: "Umrah travel agency. Packages, schedules and bookings to WhatsApp.", year: "2023–2026" },
  { name: "Natural Liveaboard", href: "https://naturalliveaboard.com", img: "/img/shots/liveaboard.jpg", what: "Boat trips in Komodo. Three languages, per-cabin prices, booking requests. Built with a fellow developer.", year: "2026" },
  { name: "Evely Bakery", href: null, img: "/img/evely.jpg", what: "Bakery with several outlets. Catalogue and pre-orders, all editable by the owner.", year: "2026" },
];

const NOTES = [
  { t: "Call and quote, one thumb away", d: "Your number and a quote button sit on the first screen and stay pinned to the bottom of the phone." },
  { t: "Licence and insurance up front", d: "Licence numbers, public liability and warranty shown before anyone scrolls, where customers look before they ring." },
  { t: "Your suburbs, by name", d: "The suburbs you actually work in, written out, so Google and customers know you cover them." },
];

const BUILDS = [
  { name: "Starter", price: "A$690", time: "7 days", items: ["One long page", "Call and quote buttons", "Enquiry form to your inbox", "Your Google reviews linked"] },
  { name: "Business", price: "A$1,490", time: "2–3 weeks", items: ["5–7 pages: services, areas, gallery", "Quote or booking form", "Local Google basics set up", "Two rounds of changes"] },
  { name: "Growth", price: "A$2,490", time: "3–4 weeks", items: ["Everything in Business", "Up to 5 suburb or service pages", "Online booking or a small catalogue", "Help writing the words"] },
];

const PLANS = [
  { name: "Care", price: "A$49", what: "Hosting, security updates, backups, and 30 minutes of small changes a month." },
  { name: "Care Plus", price: "A$129", what: "Care, plus 2 hours of changes, your Google Business Profile kept fresh, and a one-page report each month." },
  { name: "Local Growth", price: "A$299", what: "Care Plus, plus 2 new suburb or service pages a month, directory listings and review replies." },
];

// Google listing only, for businesses not buying a website. Source: jasa-web-au/PAKET-GBP.md
const MAPS = [
  { name: "Setup", price: "A$190", unit: " once", what: "Categories, services, service area, opening hours, description, your own photos, and the same name, address and phone on five big directories." },
  { name: "Tidy", price: "A$69", unit: " a month", what: "Two posts a month, every review answered, holiday hours kept up, and a one-page report." },
  { name: "Active", price: "A$119", unit: " a month", what: "A post every week, your job photos added, replies within two working days, a kit for asking every customer for a review, and a look at three nearby competitors." },
  { name: "Listing + Directories", price: "A$199", unit: " a month", what: "Active, plus matching listings on Yellow Pages, True Local, Hotfrog, Apple and Bing." },
];

const STEPS = [
  { verb: "Ask", img: "/img/shots/trades-phone.jpg", alt: "A demo trades website on a phone", text: "Email me your business name and suburbs. I reply in writing with a few questions. No sales call." },
  { verb: "See", img: "/img/shots/dental.jpg", alt: "First look at a demo dental practice home page", text: "Within 3 working days you see your home page, built with your own details. Free, no obligation." },
  { verb: "Build", img: "/img/desk.jpg", alt: "Ahmad at his desk in Makassar, building a website on two screens", text: "Like it? Pay a 50% deposit and I build the rest on a private preview link you can check any time." },
  { verb: "Launch", img: "/img/shots/liveaboard.jpg", alt: "naturalliveaboard.com, a site launched in 2026", text: "Pay the balance and it goes live on your domain, with your logins and a short walkthrough video." },
];

// Answers the doubts of buying from an overseas sole trader; every line matches the contract template
const SAFE = [
  { h: "You see it before you pay", p: "The home page preview is free. You pay the 50% deposit only if you like it, and the balance only before the site goes live." },
  { h: "A written agreement", p: "You contract with me, Ahmad Thahir, a sole trader. The agreement sets out what gets built, the dates and what you pay, and is governed by the law of your state." },
  { h: "If you change your mind", p: "Cancel any time by email. You pay for the work done up to that day, at least the deposit. Nothing more." },
  { h: "Your customers' details", p: "I keep your logins and enquiries confidential, use them only for your site, and delete them when the work ends. Ask for your own admin login and I never need yours." },
  { h: "When something breaks", p: "Email me and I reply within one working day, Perth time. Every monthly plan includes hosting, backups and security updates, so you are not on your own." },
  { h: "Why it costs less", p: "I work alone from Makassar, where running costs are lower, with the same tools and web standards agencies use. I use AI tools to work faster and say so; the decisions and the checking are mine." },
];

const FAQ = [
  { q: "Do we ever need a phone or video call?", a: "No. Everything happens by email or chat, in writing, so you always have a record of what was agreed. Reply in your own time, between jobs." },
  { q: "Who owns the website and the domain?", a: "You do. The domain is registered in your name, and the design and content are yours once the balance is paid. Leave whenever you like and you take the site with you." },
  { q: "How do I pay?", a: "Invoices are in Australian dollars. Pay by bank transfer to my AUD account (BSB and account number on the invoice) or by PayPal. No GST is added, because I am a non-resident supplier billing your business." },
  { q: "What if I stop the monthly plan?", a: "After the minimum term (3 months, or 6 for Local Growth), give 30 days' notice by email. I send you the site files and help move it to a new host; the first hour of that help is free." },
  { q: "Can't I just build it myself with an AI tool?", a: "You can, and for some businesses that is enough. Before you do, add up a year of it: the builder subscription, hosting and the domain. Then check three things: does it come up when people search your trade and suburb, is it linked to your Google listing, and does every quote request reach you the same day? If yours does all three, keep it. If not, that is what the packages above are for." },
  { q: "Can you guarantee I'll rank first on Google?", a: "No, and be careful of anyone who does. I commit in writing to what I control: what gets built, the dates, and the monthly work in your plan. Each monthly report shows what changed in calls, quote requests and Google views." },
];

function usePerthClock() {
  const [now, setNow] = useState<{ time: string; open: boolean; next: string } | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Perth", hour: "numeric", minute: "2-digit", hour12: true });
    const parts = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Perth", weekday: "short", hour: "numeric", hour12: false });
    const tick = () => {
      const d = new Date();
      const p = Object.fromEntries(parts.formatToParts(d).map((x) => [x.type, x.value]));
      const h = Number(p.hour) % 24;
      const open = p.weekday !== "Sun" && h >= 8 && h < 18;
      // when closed, say which morning the reply comes
      const next = p.weekday === "Sun" || (p.weekday === "Sat" && h >= 18) ? "8 am Monday" : h < 8 ? "8 am" : "8 am tomorrow";
      setNow({ time: fmt.format(d).replace(" ", " "), open, next });
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// mailto does nothing on phones with no mail app set up, so the address is always visible and copyable
function CopyEmail() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy"
      onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); })}
    >
      {done ? "Copied" : "Copy email"}
    </button>
  );
}

export default function Websites() {
  const clock = usePerthClock();

  // entrances: headings and items rise once, step pictures settle; content is visible without JS
  useEffect(() => {
    let left = [...document.querySelectorAll<HTMLElement>(".ws .settle, .ws .ws-rise")];
    const check = () => {
      left = left.filter((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.9) { el.classList.add("shown"); return false; }
        return true;
      });
      if (!left.length) removeEventListener("scroll", check);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  return (
    <div className="ws" lang="en">
      {/* React 19 hoists this into <head>, so the font is not chained behind the CSS */}
      <link rel="preconnect" href="https://api.fontshare.com" />
      <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" precedence="default" />

      <header className="ws-bar">
        <a href="/" className="ws-mark">Ahmad Thahir</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#prices">Prices</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="ws-btn" href={QUOTE_MAIL}>Free first look</a>
      </header>

      <section className="hero" aria-labelledby="ws-title">
        <div className="hero-copy">
          <h1 id="ws-title" className="hero-h">
            <span className="ink-a">Websites on<br />Perth&nbsp;time</span>
            <span className="ink-b" aria-hidden="true">Websites on<br />Perth&nbsp;time</span>
          </h1>
        </div>
        <figure className="hero-phone">
          <img src="/img/shots/trades-phone.jpg" width={390} height={844} alt="A demo website for a Perth plumber, on a phone" />
        </figure>
        <div className="hero-foot">
          <p className="hero-lead">
            Websites for Australian trades and small businesses that turn Google searches into quote requests. Fixed prices from A$690, built in Makassar on the same clock as Perth.
          </p>
          <div className="hero-act">
            <a className="ws-btn ws-btn-big" href={QUOTE_MAIL}>Get a free first look</a>
            <p className="hero-status" aria-live="polite">
              {clock ? (
                <><strong>{clock.time} in Perth, same as my desk.</strong> {clock.open ? "I'm working now; email usually gets a reply within a few hours." : `I'm off now and reply from ${clock.next}.`}</>
              ) : "Same clock as Perth. Replies within one working day."}
            </p>
          </div>
        </div>
      </section>

      <div className="promise">
        <div><h2>See your home page in 3 working days.</h2><p>Free. You pay nothing until you like it.</p></div>
        <div><h2>Invoiced in Australian dollars.</h2><p>Paid to an AUD account, no GST added.</p></div>
        <div><h2>Your domain, your logins.</h2><p>Registered in your name. Leave any time with your site.</p></div>
      </div>

      <section className="show" aria-labelledby="show-h">
        <h2 id="show-h" className="sec-h ws-rise">What your site does on a customer&apos;s phone</h2>
        <div className="show-grid">
          <figure className="show-pics">
            <img className="show-desk" src="/img/shots/trades-desktop.jpg" width={1440} height={744} loading="lazy" alt="Demo website for a fictional Joondalup plumbing and gas business, on a laptop screen" />
            <img className="show-phone" src="/img/shots/trades-phone.jpg" width={390} height={844} loading="lazy" alt="The same demo website on a phone, with call and quote buttons pinned to the bottom" />
            <figcaption>Demo for a fictional Joondalup plumber{TRADES_DEMO ? <> · <a href={TRADES_DEMO} target="_blank" rel="noopener">open it</a></> : null}</figcaption>
          </figure>
          <ul className="notes">
            {NOTES.map((n) => (
              <li key={n.t} className="ws-rise"><h3>{n.t}</h3><p>{n.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="proof" aria-labelledby="work-h">
        <h2 id="work-h" className="sec-h ws-rise">Sites I&apos;ve built for real businesses</h2>
        <div className="proof-grid">
          {WORK.map((w) => (
            <article key={w.name} className="proof-card ws-rise">
              <img src={w.img} width={1280} height={800} loading="lazy" alt={`${w.name} website home page`} />
              <h3>{w.name} <span>{w.year}</span></h3>
              <p>{w.what}</p>
              {w.href ? <a href={w.href} target="_blank" rel="noopener">Visit the site</a> : <span className="proof-off">Live, address on request</span>}
            </article>
          ))}
        </div>
        <div className="demo-row">
          <a className="demo" href={DENTAL_DEMO} target="_blank" rel="noopener">
            <img src="/img/shots/dental.jpg" width={1280} height={800} loading="lazy" alt="Marlow Street Dental demo website" />
            <span><strong>Demo for an Australian dental practice.</strong> Fictional business, real build. Open it.</span>
          </a>
          <a className="demo" href="/demos/tuart-coast/" target="_blank" rel="noopener">
            <img src="/img/shots/trades-desktop.jpg" width={1440} height={744} loading="lazy" alt="Tuart Coast Plumbing and Gas demo website" />
            <span><strong>Demo for a Perth plumber.</strong> Fictional business, real build. Open it.</span>
          </a>
        </div>
      </section>

      <section id="prices" className="prices" aria-labelledby="prices-h">
        <h2 id="prices-h" className="prices-h">Websites from <span className="price-block">A$690</span></h2>
        <p className="prices-sub">One fixed price per package, in Australian dollars. Half to start, half before it goes live.</p>
        {/* real offer the owner honours; remove this line once three clients have signed */}
        <p className="first-offer ws-rise"><strong>My first three Australian clients get A$200 off a Business or Growth website.</strong> I&apos;m new to Australia and would rather earn your trust than charge full price. When three have signed, this line comes down.</p>
        <div className="builds">
          {/* Business leads; Starter and Growth sit beside it as the smaller and bigger option */}
          {[BUILDS[1], BUILDS[0], BUILDS[2]].map((b, n) => (
            <article key={b.name} className={`build ws-rise${n === 0 ? " build-lead" : ""}`}>
              <h3>{b.name}</h3>
              <p className="build-price">{b.price}</p>
              <p className="build-time">Ready in {b.time}.{n === 0 && " The one I recommend for most trades."}</p>
              <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="ws-btn" href={mail(`Quote for a ${b.name} website`)}>Quote for {b.name}</a>
            </article>
          ))}
        </div>
      </section>

      <section id="safe" className="safe" aria-labelledby="safe-h">
        <h2 id="safe-h" className="sec-h ws-rise">Buying from overseas, without the risk</h2>
        <ul className="safe-list">
          {SAFE.map((x) => (
            <li key={x.h} className="ws-rise">
              <h3>{x.h}</h3>
              <p>{x.p}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="care" className="care" aria-labelledby="care-h">
        <h2 id="care-h" className="sec-h ws-rise">Monthly care, so it keeps working</h2>
        <dl className="cplans">
          {PLANS.map((p) => (
            <div key={p.name} className="cplan">
              <dt>{p.name}</dt>
              <dd className="cplan-price">{p.price}<span> a month</span></dd>
              <dd className="cplan-what">{p.what}</dd>
            </div>
          ))}
        </dl>
        <p className="care-note">3 months minimum (Local Growth 6), then month to month with 30 days&apos; notice. Work outside a package is A$45 an hour, quoted before I start.</p>

        <h3 id="maps" className="maps-h ws-rise">No website yet? Just your Google listing</h3>
        <p className="maps-sub">Most trade work starts on Google Maps. You stay the owner of your Business Profile and add me as a manager, so I never need your Google password. I can&apos;t promise a ranking. I promise a complete profile, regular posts, every review answered and a report each month.</p>
        <dl className="cplans">
          {MAPS.map((p) => (
            <div key={p.name} className="cplan">
              <dt>{p.name}</dt>
              <dd className="cplan-price">{p.price}<span>{p.unit}</span></dd>
              <dd className="cplan-what">{p.what}</dd>
            </div>
          ))}
        </dl>
        <p className="care-note">Monthly plans: 3 months minimum, then month to month with 30 days&apos; notice. On Care Plus already? Your Google listing is included.</p>
        <a className="ws-btn maps-btn" href={MAPS_MAIL}>Ask about your Google listing</a>
      </section>

      <section id="how" className="how" aria-labelledby="how-h">
        <h2 id="how-h" className="sr-only">How it works</h2>
        {STEPS.map((s, i) => (
          <div key={s.verb} className={`panel panel-${i % 2 ? "light" : "dark"}`}>
            <div className="panel-copy">
              <h3 className="panel-verb">{s.verb}</h3>
              <p className="panel-text">{s.text}</p>
            </div>
            <div className="panel-pic settle"><img src={s.img} alt={s.alt} width={900} height={1100} loading="lazy" /></div>
          </div>
        ))}
      </section>

      <section id="faq" className="faq" aria-labelledby="faq-h">
        <h2 id="faq-h" className="sec-h ws-rise">Fair questions</h2>
        <div className="faq-list">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ws-reach" aria-labelledby="contact-h">
        <div className="reach-s">
          <h2 id="contact-h">Tell me your trade and suburbs.</h2>
          <p>I reply within one working day. Within 3 working days you see your home page, built with your own details. Free, and you pay nothing until you like it.</p>
        </div>
        <img className="reach-pic" src="/img/portrait-sm.jpg" alt="Ahmad Thahir" width={170} height={170} loading="lazy" />
        <div className="reach-links">
          <a className="ws-btn ws-btn-big" href={QUOTE_MAIL}>Get a free first look</a>
          <p className="reach-meta">Opens an email with eight short questions. Answer what you can. No sales call.</p>
          <p className="reach-mail"><a href={QUOTE_MAIL}>{EMAIL}</a> <CopyEmail /></p>
          <p className="reach-meta">Makassar, Indonesia. Same time as Perth, 2–3 hours behind Sydney. Replies within one working day.</p>
        </div>
      </section>

      <footer className="ws-foot">
        <div className="foot-name" aria-hidden="true">Thahir</div>
        <p className="foot-small">© 2026 Ahmad Thahir · Independent developer, Makassar, Indonesia · Demos show fictional businesses · Demo photos are stock, credited on each demo. <a href="/">Full portfolio and CV</a></p>
      </footer>
    </div>
  );
}
