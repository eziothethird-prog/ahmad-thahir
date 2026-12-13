"use client";

import { useEffect, useRef, useState } from "react";
import type { L, Lang } from "../lib/content";

type Item = { src: string; cap: L };

// A ring of floating cards in 3D. Drag, arrow keys or the buttons turn it; it drifts on its own when idle.
export default function Gallery({ items, lang, labels }: {
  items: Item[]; lang: Lang; labels: { prev: L; next: L; hint: L; region: L; pause: L; play: L };
}) {
  const ringRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [run, setRun] = useState(true);
  const N = items.length;
  const step = 360 / N;
  const s = useRef({ angle: 0, vel: 0, target: null as number | null, drag: false, lastX: 0, hover: false, focus: false, run: true, seen: false, front: 0, last: 0 });

  useEffect(() => {
    const ring = ringRef.current!, stage = stageRef.current!;
    const cards = Array.from(ring.children) as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, radius = 0;

    const measure = () => {
      const w = cards[0].offsetWidth;
      radius = Math.round((w / 2) / Math.tan(Math.PI / N) * 1.12);
      cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; });
    };

    const paint = () => {
      const st = s.current;
      ring.style.transform = `translateZ(${-radius}px) rotateX(-9deg) rotateY(${st.angle}deg)`;
      cards.forEach((c, i) => {
        // cards turned away from the viewer fade back so the front reads first
        const cos = Math.cos(((i * step + st.angle) * Math.PI) / 180);
        c.style.opacity = String(0.25 + 0.75 * Math.max(0, cos));
      });
      const f = ((Math.round(-st.angle / step) % N) + N) % N;
      if (f !== st.front) { st.front = f; setFront(f); }
    };

    const tick = (now: number) => {
      const st = s.current;
      // time-based drift, so high-refresh screens do not spin faster
      const dt = st.last ? Math.min(now - st.last, 64) : 16; st.last = now;
      if (st.target !== null) {
        const d = st.target - st.angle;
        st.angle += d * 0.12;
        if (Math.abs(d) < 0.05) { st.angle = st.target; st.target = null; }
      } else if (!st.drag) {
        if (Math.abs(st.vel) > 0.02) { st.angle += st.vel; st.vel *= 0.94; }
        else if (st.vel !== 0) { st.vel = 0; st.target = Math.round(st.angle / step) * step; }
        else if (!still && st.run && !st.hover && !st.focus && st.seen) st.angle -= 0.003 * dt;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      const st = s.current; st.drag = true; st.target = null; st.vel = 0; st.lastX = e.clientX;
      stage.setPointerCapture(e.pointerId); stage.classList.add("grabbing");
    };
    const move = (e: PointerEvent) => {
      const st = s.current; if (!st.drag) return;
      const dx = e.clientX - st.lastX; st.lastX = e.clientX;
      st.angle += dx * 0.22; st.vel = dx * 0.22;
    };
    const up = () => { s.current.drag = false; stage.classList.remove("grabbing"); };
    const enter = () => { s.current.hover = true; };
    const fin = () => { s.current.focus = true; };
    const fout = () => { s.current.focus = false; };
    const box = stage.parentElement!;
    box.addEventListener("focusin", fin);
    box.addEventListener("focusout", fout);
    const leave = () => { s.current.hover = false; };

    const io = new IntersectionObserver(([e]) => { s.current.seen = e.isIntersecting; });
    io.observe(stage);
    measure(); paint();
    raf = requestAnimationFrame(tick);
    addEventListener("resize", measure);
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("pointerenter", enter);
    stage.addEventListener("pointerleave", leave);
    const vis = () => { if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(tick); };
    document.addEventListener("visibilitychange", vis);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", vis);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("pointerenter", enter);
      stage.removeEventListener("pointerleave", leave);
      box.removeEventListener("focusin", fin);
      box.removeEventListener("focusout", fout);
    };
  }, [N, step]);

  const go = (d: number) => {
    const st = s.current;
    const base = st.target ?? Math.round(st.angle / step) * step;
    st.vel = 0; st.target = base - d * step;
  };
  const show = (i: number) => {
    const st = s.current;
    // shortest turn that brings card i to the front
    const cur = Math.round(-st.angle / step);
    let diff = (i - (((cur % N) + N) % N));
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    st.vel = 0; st.target = -(cur + diff) * step;
  };

  return (
    <div className="gallery" role="region" aria-roledescription="carousel" aria-label={labels.region[lang]}>
      <div
        ref={stageRef}
        className="ring-stage"
        tabIndex={0}
        aria-describedby="ring-hint"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}
      >
        <div ref={ringRef} className="ring">
          {items.map((it, i) => (
            <figure key={it.src} className="fly" aria-hidden={i !== front} onClick={() => show(i)}>
              <div className="float" style={{ ["--d" as string]: `${(i % 5) * -1.3}s` }}>
                <img src={it.src} alt={it.cap[lang]} width={600} height={800} loading="lazy" draggable={false} />
              </div>
            </figure>
          ))}
        </div>
      </div>
      <div className="ring-bar">
        <button className="chip" onClick={() => go(-1)} aria-label={labels.prev[lang]}>←</button>
        <button className="chip" onClick={() => { const r = !run; s.current.run = r; setRun(r); }} aria-pressed={!run}>{run ? labels.pause[lang] : labels.play[lang]}</button>
        <p className="ring-cap" aria-live={run ? "off" : "polite"}>
          <b>{front + 1} / {N}</b> {items[front].cap[lang]}
        </p>
        <button className="chip" onClick={() => go(1)} aria-label={labels.next[lang]}>→</button>
      </div>
      <p id="ring-hint" className="ring-hint">{labels.hint[lang]}</p>
    </div>
  );
}
