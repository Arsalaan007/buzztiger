"use client";
import { srcset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { Arrow, ArrowL } from "./Icons";
import { gsap, Flip, asset } from "@/lib/gsap";
import type { WorkItem } from "@/lib/data";

const cats = ["All", "Branding", "Social", "Photography", "Web"] as const;

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const shown = cat === "All" ? items : items.filter((w) => w.cat === cat);

  const pick = (c: (typeof cats)[number]) => {
    const state = Flip.getState(grid.current!.querySelectorAll("figure"));
    setCat(c);
    requestAnimationFrame(() => {
      Flip.from(state, { duration: 0.8, ease: "expo.inOut", absolute: false, nested: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }) });
      gsap.delayedCall(0.9, () => import("@/lib/gsap").then(({ ScrollTrigger }) => ScrollTrigger.refresh()));
    });
  };

  useEffect(() => {
    if (open === null) { window.__lenis?.start(); return; }
    window.__lenis?.stop();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % shown.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + shown.length) % shown.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, shown.length]);

  const cur = open !== null ? shown[open] : null;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter work" style={{ marginBottom: 34 }}>
        {cats.map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => pick(c)}>
            {c}<sup>{c === "All" ? items.length : items.filter((w) => w.cat === c).length}</sup>
          </button>
        ))}
      </div>
      <div className="wgrid" ref={grid}>
        {shown.map((w, i) => (
          <figure key={w.src} data-flip-id={w.src} data-cursor="View" tabIndex={0} role="button" aria-label={`Open ${w.t}`}
            onClick={() => setOpen(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(i))}>
            <img src={asset(w.src)} srcSet={srcset(w)} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 31vw" alt={w.t} width={w.w} height={w.h} loading={i < 6 ? "eager" : "lazy"} />
            <figcaption><span>{w.t}</span><span>{w.cat}</span></figcaption>
          </figure>
        ))}
      </div>
      {cur && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={cur.t} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button className="round lb-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>✕</button>
          <img src={asset(cur.src)} srcSet={srcset(cur)} sizes="100vw" alt={cur.t} />
          <div className="lb-bar">
            <span><b>{cur.t}</b> <span className="muted">· {cur.cat}</span></span>
            <span style={{ display: "flex", gap: 10 }}>
              <button className="round" aria-label="Previous" onClick={() => setOpen((open! - 1 + shown.length) % shown.length)}><ArrowL /></button>
              <button className="round" aria-label="Next" onClick={() => setOpen((open! + 1) % shown.length)}><Arrow /></button>
            </span>
          </div>
        </div>
      )}
    </>
  );
}
