"use client";
/* Mobile / tablet: auto-playing, draggable, centred carousel (framer-motion). */
import { animate, motion, useMotionValue, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset, srcset } from "@/lib/asset";
import type { WorkItem } from "@/lib/data";

const GAP = 14;
const DELAY = 3200;

export default function WorkCarousel({ items }: { items: WorkItem[] }) {
  const n = items.length;
  const wrap = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [w, setW] = useState({ vw: 360, card: 288 });
  const x = useMotionValue(0);
  const paused = useRef(false);

  const offset = useCallback((k: number) => -(k * (w.card + GAP)) + (w.vw - w.card) / 2, [w]);

  // measure
  useEffect(() => {
    const el = wrap.current!;
    const ro = new ResizeObserver(() => {
      const vw = el.clientWidth;
      setW({ vw, card: Math.min(Math.round(vw * 0.78), 460) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // glide to the active card
  useEffect(() => {
    const c = animate(x, offset(i), { type: "spring", stiffness: 140, damping: 24, mass: 0.9 });
    return () => c.stop();
  }, [i, offset, x]);

  // autoplay (pauses while dragging, when off-screen or when the tab is hidden)
  useEffect(() => {
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(wrap.current!);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setInterval(() => {
      if (!reduce && visible && !paused.current && !document.hidden) setI((v) => (v + 1) % n);
    }, DELAY);
    return () => { clearInterval(t); io.disconnect(); };
  }, [n]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const dir = info.offset.x < -50 || info.velocity.x < -400 ? 1 : info.offset.x > 50 || info.velocity.x > 400 ? -1 : 0;
    setI((v) => (v + dir + n) % n);
    if (dir === 0) animate(x, offset(i), { type: "spring", stiffness: 140, damping: 24 });
    setTimeout(() => (paused.current = false), 1200);
  };

  return (
    <div className="wc" ref={wrap} aria-roledescription="carousel" aria-label="Selected work">
      <motion.div
        className="wc-track"
        style={{ x, gap: GAP }}
        drag="x"
        dragElastic={0.18}
        dragMomentum={false}
        onDragStart={() => (paused.current = true)}
        onDragEnd={onDragEnd}
      >
        {items.map((it, k) => (
          <motion.figure
            key={it.src}
            className="wc-card"
            style={{ width: w.card }}
            animate={{ scale: k === i ? 1 : 0.9, opacity: k === i ? 1 : 0.5 }}
            transition={{ type: "spring", stiffness: 160, damping: 26 }}
            aria-hidden={k !== i}
          >
            <img className="bg" src={asset(it.src)} srcSet={srcset(it)} sizes="200px" alt="" loading="lazy" draggable={false} />
            <img className="fg" src={asset(it.src)} srcSet={srcset(it)} sizes="(max-width: 600px) 80vw, 460px" alt={it.t} width={it.w} height={it.h} loading="lazy" draggable={false} />
            <figcaption><span>{it.t}</span></figcaption>
          </motion.figure>
        ))}
      </motion.div>
      <div className="wc-dots" role="tablist">
        {items.map((it, k) => (
          <button key={it.src} role="tab" aria-selected={k === i} aria-label={`Show ${it.t}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />
        ))}
      </div>
    </div>
  );
}
