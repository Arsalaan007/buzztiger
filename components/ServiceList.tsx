"use client";
import { useEffect, useRef } from "react";
import TLink from "./TLink";
import { Arrow } from "./Icons";
import { gsap, asset } from "@/lib/gsap";
import type { Service } from "@/lib/data";

/** Big service rows; an illustration card follows the cursor on hover. */
export default function ServiceList({ items }: { items: Service[] }) {
  const card = useRef<HTMLDivElement>(null);
  const imgEl = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const c = card.current!;
    const x = gsap.quickTo(c, "x", { duration: 0.6, ease: "power3" });
    const y = gsap.quickTo(c, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const show = (s: Service) => {
    imgEl.current!.src = asset(s.hero.src);
    gsap.to(card.current, { opacity: 1, scale: 1, rotate: gsap.utils.random(-6, 6), duration: 0.5, ease: "back.out(1.6)" });
  };
  const hide = () => gsap.to(card.current, { opacity: 0, scale: 0.6, duration: 0.35, ease: "power2.in" });
  return (
    <div className="svc-list" onPointerLeave={hide}>
      {items.map((s) => (
        <TLink key={s.slug} href={`/services/${s.slug}/`} onPointerEnter={() => show(s)} data-reveal>
          <div>
            <h2 className="d">{s.name}</h2>
            <p>{s.short}</p>
          </div>
          <span className="arrow"><Arrow /></span>
        </TLink>
      ))}
      <div className="hover-img" ref={card} aria-hidden="true" style={{ translate: "-50% -50%", transform: "none" }}><img ref={imgEl} alt="" /></div>
    </div>
  );
}
