"use client";
import { srcset } from "@/lib/asset";
import { useEffect, useRef } from "react";
import TLink from "../TLink";
import { Arrow } from "../Icons";
import { gsap, ScrollTrigger, asset } from "@/lib/gsap";
import type { WorkItem } from "@/lib/data";
import WorkCarousel from "./WorkCarousel";

/** Pinned horizontal gallery: vertical scroll drives the track sideways. Falls back to swipe on small screens. */
export default function WorkScroller({ items }: { items: WorkItem[] }) {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", () => {
      const track = sec.current!.querySelector<HTMLElement>(".hz-track")!;
      const bar = sec.current!.querySelector(".hz-progress i");
      const dist = () => track.scrollWidth - innerWidth;
      const t = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: sec.current, pin: ".hz-pin", start: "top top", end: () => `+=${dist()}`, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) },
      });
      return () => t.kill();
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { mm.revert(); clearTimeout(id); };
  }, []);

  return (
    <section className="hz" ref={sec}>
      <div className="hz-pin">
        <div className="hz-intro hz-intro-m wrap">
              <div>
                <span className="tag">Selected work</span>
                <h2 className="d d-l" style={{ marginTop: 20 }}>Brands we made <span className="o">louder.</span></h2>
              </div>
              <div>
                <p className="muted" style={{ maxWidth: "36ch" }}>From building the brand to promoting its USP to opening a new market, here is a slice of what we have shipped.</p>
                <TLink href="/work/" className="btn ghost" style={{ marginTop: 10 }}>All projects <span className="dot"><Arrow /></span></TLink>
              </div>
            </div>
        <WorkCarousel items={items} />
        <div className="hz-scroll" style={{ overflowX: "auto", scrollbarWidth: "none" }}>
          <div className="hz-track">
            <div className="hz-intro">
              <div>
                <span className="tag">Selected work</span>
                <h2 className="d d-l" style={{ marginTop: 20 }}>Brands we made <span className="o">louder.</span></h2>
              </div>
              <div>
                <p className="muted" style={{ maxWidth: "36ch" }}>From building the brand to promoting its USP to opening a new market, here is a slice of what we have shipped.</p>
                <TLink href="/work/" className="btn ghost" style={{ marginTop: 10 }}>All projects <span className="dot"><Arrow /></span></TLink>
              </div>
            </div>
            {items.map((w) => (
              <figure className="hz-card" key={w.src} data-cursor="View">
                <TLink href="/work/" aria-label={w.t}>
                  <img src={asset(w.src)} srcSet={srcset(w)} sizes="(max-width: 860px) 80vw, 40vw" alt={w.t} width={w.w} height={w.h} loading="lazy" style={{ aspectRatio: `${w.w}/${w.h}` }} />
                </TLink>
                <figcaption><span>{w.t}</span><span>{w.cat}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="hz-progress"><i /></div>
      </div>
    </section>
  );
}
