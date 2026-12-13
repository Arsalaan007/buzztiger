"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, reduced } from "@/lib/gsap";

/** Infinite marquee that speeds up and flips direction with scroll velocity. */
export default function Marquee({ children, speed = 40, reverse = false, className = "" }: { children: ReactNode; speed?: number; reverse?: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const tracks = el.querySelectorAll<HTMLElement>(".mq-track");
    if (reduced()) return;
    const w = tracks[0].offsetWidth;
    const tween = gsap.fromTo(tracks, { x: reverse ? -w : 0 }, { x: reverse ? 0 : -w, duration: w / speed, ease: "none", repeat: -1 });
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = Math.min(5, Math.abs(self.getVelocity()) / 400);
        const d = self.direction;
        gsap.killTweensOf(tween);
        gsap.to(tween, { timeScale: d * (1 + v), duration: 0.2 });
        gsap.to(tween, { timeScale: d, duration: 1.2, delay: 0.25 });
      },
    });
    return () => { tween.kill(); st.kill(); };
  }, [speed, reverse]);
  return (
    <div className={`mq ${className}`} ref={root} aria-hidden="true">
      <div className="mq-track">{children}</div>
      <div className="mq-track">{children}</div>
    </div>
  );
}
