"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Orange dot + trailing ring. [data-cursor="hov"] grows it; [data-cursor="View"] shows a label.
 *  Also drives every [data-eyes] glasses glint and [data-magnetic] buttons. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    gsap.set([dot.current, ring.current], { opacity: 0 });

    const move = (e: PointerEvent) => {
      gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3, overwrite: "auto" });
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      // glasses glints look toward the cursor
      document.querySelectorAll<SVGSVGElement>("[data-eyes]").forEach((svg) => {
        const b = svg.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) return;
        const nx = (e.clientX - (b.left + b.width / 2)) / innerWidth;
        const ny = (e.clientY - (b.top + b.height / 2)) / innerHeight;
        const g = svg.querySelector(".glint");
        if (g) gsap.to(g, { x: nx * 18, y: ny * 14, duration: 0.6, ease: "power3", overwrite: "auto" });
      });
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      const r = ring.current!;
      r.classList.remove("big", "hov");
      if (!t) return;
      const c = t.dataset.cursor;
      if (c && c !== "hov") { r.classList.add("big"); label.current!.textContent = c; }
      else r.classList.add("hov");
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });

    // magnetic buttons
    const mags = new Map<HTMLElement, (e: PointerEvent) => void>();
    const bindMagnets = () => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        if (mags.has(el)) return;
        const fn = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - b.left - b.width / 2) * 0.3, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 0.6, ease: "power3" });
        };
        const out = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        el.addEventListener("pointermove", fn); el.addEventListener("pointerleave", out);
        mags.set(el, fn);
      });
    };
    bindMagnets();
    const mo = new MutationObserver(bindMagnets);
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cur-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
      <div className="cur-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
