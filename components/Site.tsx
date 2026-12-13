"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { C, plan, type Lang, type L } from "../lib/content";
import Gallery from "./Gallery";

type Audience = "recruiter" | "client" | "friend";

export default function Site() {
  const [lang, setLang] = useState<Lang>("id");
  const [who, setWho] = useState<Audience>("recruiter");
  const [stage, setStage] = useState("hero");
  const [active, setActive] = useState(C.work[0].id);
  const previewRef = useRef<HTMLDivElement>(null);
  const [brief, setBrief] = useState(C.planner.presets[0].text.id);
  const [msg, setMsg] = useState("");
  const [route, setRoute] = useState<"wa" | "mail">("wa");
  const t = (x: L) => x[lang];

  useEffect(() => {
    // ?lang= link wins, then the visitor's earlier choice, then the browser language
    const q = new URLSearchParams(location.search).get("lang");
    const saved = localStorage.getItem("lang");
    const pick = q === "en" || q === "id" ? q : saved === "en" || saved === "id" ? saved : navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
    setLang(pick);
  }, []);
  // an untouched example brief follows the language switch
  useEffect(() => {
    setBrief((b) => C.planner.presets.find((p) => p.text.id === b || p.text.en === b)?.text[lang] ?? b);
  }, [lang]);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
    // drop ?lang= once read, so a later switch survives a reload
    const u = new URL(location.href);
    if (u.searchParams.has("lang")) { u.searchParams.delete("lang"); history.replaceState(null, "", u); }
  }, [lang]);

  // the fixed half follows whichever section is in the middle of the screen
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-stage]");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setStage(e.target.getAttribute("data-stage")!)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // entrances: each .rise fades up once when its section enters
  // position check, not IntersectionObserver: a fast jump past an element must still reveal it
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const limit = innerHeight * 0.92;
      document.querySelectorAll(".rise:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < limit) el.classList.add("in");
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [lang]);

  const project = C.work.find((p) => p.id === active)!;
  const result = useMemo(() => plan(brief, lang), [brief, lang]);
  const hero = C.hero.audiences[who];

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = msg.trim() || t(C.contact.fallback);
    const url = route === "wa"
      ? `https://wa.me/${C.contact.wa}?text=${encodeURIComponent(text)}`
      : `mailto:${C.contact.email}?subject=${encodeURIComponent(t(C.contact.subject))}&body=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  // [href, label, short label for the phone bar or null to hide it there]
  const navItems: [string, L, L | null][] = [
    ["#work", C.nav.work, C.nav.short.work], ["/websites", C.nav.offer, C.nav.short.offer], ["#side", C.nav.side, null],
    ["#cv", C.nav.cv, C.nav.short.cv], ["#contact", C.nav.contact, C.nav.short.contact],
  ];

  return (
    <>
      <a className="skip" href="#top">{lang === "id" ? "Langsung ke isi" : "Skip to content"}</a>
      <header className="bar">
        <nav aria-label={t(C.nav.label)}>
          {navItems.map(([href, label, short]) => (
            <a key={href} href={href} className={short ? undefined : "wide-only"}>
              <span className="long">{t(label)}</span>
              {short ? <span className="short" aria-hidden="true">{t(short)}</span> : null}
            </a>
          ))}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {(["id", "en"] as Lang[]).map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </header>

      <div className="split">
        <aside className="stage" aria-hidden="true">
          {C.stage.map((s, i) => (
            <figure key={s.id} className={stage === s.id || (i === 0 && !C.stage.some((x) => x.id === stage)) ? "on" : ""}>
              <img src={s.src} alt="" width={1200} height={1500} style={{ objectPosition: s.pos }} {...(i ? { loading: "lazy" as const } : {})} />
              <figcaption>{t(s.caption)}</figcaption>
            </figure>
          ))}
        </aside>

        <main className="column" id="top">
          {/* ---------- hero card ---------- */}
          <section className="card" data-stage="hero" aria-labelledby="name">
            <div className="card-body">
              <h1 id="name" className="display">Ahmad Thahir</h1>
              <p className="role">{t(C.hero.role)}</p>
              <p className="lead">{t(C.hero.lead)}</p>
              <p className="status">{t(C.hero.status)}</p>

              <div className="who">
                <p>{t(C.hero.ask)}</p>
                <div className="who-row" role="group" aria-label={t(C.hero.ask)}>
                  {(Object.keys(C.hero.audiences) as Audience[]).map((k) => (
                    <button key={k} className="chip" aria-pressed={who === k} onClick={() => setWho(k)}>
                      {t(C.hero.audiences[k].label)}
                    </button>
                  ))}
                </div>
                <div className="who-out" aria-live="polite">
                  <p>{t(hero.text)}</p>
                  <a className="btn" href={t(hero.href)} {...(hero.download ? { download: true } : {})}>{t(hero.action)} <span aria-hidden="true">→</span></a>
                </div>
              </div>

              <div className="links">
                {C.links.filter((l) => l.href && "hero" in l).map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- intro ---------- */}
          <section className="intro measure" data-stage="hero" aria-labelledby="about-h">
            <h2 id="about-h" className="sr-only">{t(C.nav.about)}</h2>
            {C.intro.map((p, i) => <p key={i} className="rise" style={{ ["--i" as string]: i }}>{t(p)}</p>)}
            <div className="facts">
              {C.facts.map((f, i) => (
                <div key={i} className="rise" style={{ ["--i" as string]: i }}><b>{f.n}</b><span>{t(f.label)}</span></div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* ---------- client work: breaks the split, full width ---------- */}
      <section className="work" id="work" aria-labelledby="work-h">
        <h2 id="work-h" className="display h2 rise">{t(C.nav.work)}</h2>
        <p className="sub rise">{t(C.workIntro)}</p>
        <div className="work-grid">
          <ul className="names">
            {C.work.map((p) => (
              <li key={p.id}>
                {p.img ? <img className="thumb" src={p.img} alt={t(p.alt)} loading="lazy" width={1280} height={800} /> : null}
                <button
                  aria-pressed={active === p.id}
                  onMouseEnter={() => setActive(p.id)}
                  onFocus={() => setActive(p.id)}
                  onClick={() => { setActive(p.id); setTimeout(() => previewRef.current?.querySelector<HTMLElement>(".detail a")?.focus(), 0); }}
                >
                  <span className="n">{p.name}</span>
                  <span className="k">{t(p.kind)} · {p.year}</span>
                </button>
                <details className="mob-detail">
                  <summary>
                    <span className="n">{p.name}</span>
                    <span className="k">{t(p.kind)} · {p.year}</span>
                    <span className="s">{t(p.title)}</span>
                  </summary>
                  <Detail p={p} t={t} more={C.labels.visit} />
                </details>
              </li>
            ))}
          </ul>
          <div className="preview" ref={previewRef}>
            <div className="frame">
              {C.work.map((p) =>
                p.img ? (
                  <img key={p.id} className={active === p.id ? "on" : ""} src={p.img} alt={t(p.alt)} loading="lazy" width={1280} height={800} />
                ) : (
                  <div key={p.id} className={`drawn${active === p.id ? " on" : ""}`}><b>{p.name}</b></div>
                )
              )}
            </div>
            <Detail p={project} t={t} more={C.labels.visit} />
          </div>
        </div>
      </section>

      {/* ---------- the live thing: brief in, plan out ---------- */}
      <section className="planner" aria-labelledby="plan-h1">
        <div className="in">
          <h2 id="plan-h1" className="display split-h">{t(C.planner.h1)}</h2>
          <label htmlFor="brief">{t(C.planner.label)}</label>
          <textarea id="brief" value={brief} onChange={(e) => setBrief(e.target.value)} spellCheck={false} />
          <div className="presets" role="group" aria-label={t(C.planner.presetsLabel)}>
            {C.planner.presets.map((p) => (
              <button key={p.id} onClick={() => setBrief(p.text[lang])}>{t(p.label)}</button>
            ))}
          </div>
        </div>
        <div className="out">
          <div className="plan" data-ui aria-live="polite">
            <h3>{result.title}</h3>
            <p className="tag">{result.tag}</p>
            <dl>
              {result.rows.map(([k, v]) => (
                <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="cta">
              <a className="btn alt" href={`https://wa.me/${C.contact.wa}?text=${encodeURIComponent(result.message)}`} target="_blank" rel="noopener noreferrer">
                {t(C.planner.send)}
              </a>
            </div>
          </div>
          <p className="display split-h" aria-hidden="true">{t(C.planner.h2)}</p>
        </div>
      </section>

      {/* ---------- gallery: a ring of floating cards ---------- */}
      <section className="ring-section" id="gallery" aria-labelledby="gallery-h">
        <h2 id="gallery-h" className="display h2 rise">{t(C.nav.gallery)}</h2>
        <p className="sub rise">{t(C.galleryIntro)}</p>
        <Gallery items={C.gallery} lang={lang} labels={C.galleryLabels} />
      </section>

      <div className="split">
        <aside className="stage" aria-hidden="true">
          {C.stage2.map((s, i) => (
            <figure key={s.id} className={stage === s.id || (i === 0 && !C.stage2.some((x) => x.id === stage)) ? "on" : ""}>
              <img src={s.src} alt="" width={1600} height={1600} loading="lazy" style={{ objectPosition: s.pos }} />
              <figcaption>{t(s.caption)}</figcaption>
            </figure>
          ))}
        </aside>
        <div className="column">
          {/* ---------- side projects ---------- */}
          <section className="side measure" id="side" aria-labelledby="side-h">
            <h2 id="side-h" className="display h2 rise">{t(C.nav.side)}</h2>
            <p className="sub rise">{t(C.sideIntro)}</p>
            {C.side.map((g) => (
              <div className="group" key={g.id} data-stage={g.stage}>
                <h3 className="rise">{t(g.title)}</h3>
                <ul className="items">
                  {g.items.map((it, i) => (
                    <li key={it.name} className="rise" style={{ ["--i" as string]: i }}>
                      <b>{it.name}</b>
                      <p>{t(it.desc)}</p>
                      {it.tech ? <span className="tech">{it.tech}</span> : null}
                      {it.link ? <a href={it.link} target="_blank" rel="noopener noreferrer">{t(C.labels.visit)}</a> : null}
                    </li>
                  ))}
                </ul>
                {g.shot ? (
                  <figure className="inline-shot rise">
                    <img src={g.shot.src} alt={t(g.shot.alt)} loading="lazy" width={1920} height={1080} />
                    <figcaption>{t(g.shot.alt)}</figcaption>
                  </figure>
                ) : null}
              </div>
            ))}
          </section>

          {/* ---------- letter ---------- */}
          <section className="letter measure" data-stage="letter" aria-labelledby="letter-h">
            <h2 id="letter-h" className="sr-only">{t(C.nav.about)}</h2>
            <img className="avatar rise" src="/img/portrait-sm.jpg" alt="Ahmad Thahir" width={56} height={56} loading="lazy" />
            <div style={{ marginTop: 28 }}>
              {C.letter.map((p, i) => <p key={i} className="rise" dangerouslySetInnerHTML={{ __html: t(p) }} />)}
            </div>
            <p className="sign rise">Ahmad Thahir<small>{t(C.hero.role)}</small></p>
          </section>
        </div>
      </div>

      {/* ---------- the CV as one printed sheet ---------- */}
      <section className="sheet-wrap" id="cv" aria-labelledby="cv-h">
        <div className="sheet">
          <h2 id="cv-h" className="display">{t(C.nav.cv)}</h2>
          <p className="note">{t(C.cv.note)}</p>
          {C.cv.groups.map((g) => (
            <section key={g.id} aria-label={t(g.title)}>
              <h3>{t(g.title)}</h3>
              {g.rows.map((r, i) => (
                <div className="row" key={i}>
                  <span className="t">{t(r.t)}</span>
                  <span className="y">{r.y}</span>
                  {r.d ? <span className="d">{t(r.d)}</span> : null}
                </div>
              ))}
            </section>
          ))}
          <div className="cv-actions">
            {C.cv.files.map((f) => (
              <a key={f.href} className="btn" href={f.href} download>{t(f.label)}</a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <div className="split">
        <aside className="stage" aria-hidden="true">
          <figure className="on">
            <img src="/img/desk.jpg" alt="" width={1200} height={1600} loading="lazy" style={{ objectPosition: "50% 30%" }} />
            <figcaption>{t(C.contact.caption)}</figcaption>
          </figure>
        </aside>
        <div className="column">
          <section className="contact" id="contact" aria-labelledby="contact-h">
            <h2 id="contact-h" className="display h2 rise">{t(C.nav.contact)}</h2>
            <p className="prompt rise"><span>{t(C.contact.p1)}</span>{t(C.contact.p2)}</p>
            <form className="field rise" onSubmit={send}>
              <label htmlFor="msg" className="sr-only">{t(C.contact.fieldLabel)}</label>
              <input id="msg" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t(C.contact.placeholder)} autoComplete="off" />
              <button type="submit" aria-label={t(C.contact.submit)}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h11M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
              </button>
            </form>
            <div className="route" role="group" aria-label={t(C.contact.routeLabel)}>
              <button className="chip" aria-pressed={route === "wa"} onClick={() => setRoute("wa")}>WhatsApp</button>
              <button className="chip" aria-pressed={route === "mail"} onClick={() => setRoute("mail")}>Email</button>
            </div>
            <p className="next">{t(route === "wa" ? C.contact.nextWa : C.contact.nextMail)}</p>
            <dl className="reach">
              <dt>Email</dt><dd><a href={`mailto:${C.contact.email}`}>{C.contact.email}</a></dd>
              <dt>WhatsApp</dt><dd><a href={`https://wa.me/${C.contact.wa}`} target="_blank" rel="noopener noreferrer">{C.contact.waShown}</a></dd>
              <dt>{t(C.labels.based)}</dt><dd>{t(C.contact.city)}</dd>
            </dl>
          </section>
        </div>
      </div>

      {/* ---------- footer ---------- */}
      <footer>
        <div className="foot">
          <div className="pic"><img src="/img/travel.jpg" alt={t(C.footer.alt)} loading="lazy" width={1600} height={1600} /></div>
          <div className="menu">
            <p className="display mark">Ahmad Thahir</p>
            <nav aria-label={t(C.nav.label)}>
              <a href="#top">{t(C.nav.top)}</a>
              {navItems.map(([href, label]) => <a key={href} href={href}>{t(label)}</a>)}
            </nav>
            <div className="blocks">
              <div>
                <b>{t(C.nav.contact)}</b>
                <a href={`mailto:${C.contact.email}`}>{C.contact.email}</a>
                <a href={`https://wa.me/${C.contact.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
              <div>
                <b>{t(C.labels.elsewhere)}</b>
                {C.links.filter((l) => l.href).map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ))}
              </div>
            </div>
            <p className="legal">© {new Date().getFullYear()} Ahmad Thahir · {t(C.footer.legal)}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

function Detail({ p, t, more }: { p: (typeof C.work)[number]; t: (x: L) => string; more: L }) {
  return (
    <div className="detail">
      <h3>{t(p.title)}</h3>
      <p>{t(p.desc)}</p>
      {p.points.length ? <ul>{p.points.map((x, i) => <li key={i}>{t(x)}</li>)}</ul> : null}
      <p className="meta">{p.stack}</p>
      {p.link ? <p><a href={p.link} target="_blank" rel="noopener noreferrer">{t(more)} →</a></p> : null}
    </div>
  );
}
