"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, reduced } from "@/lib/gsap";

declare global {
  interface Window { __lenis?: Lenis }
}

export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    if (reduced()) { document.documentElement.classList.add("reduced"); return; }
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.4 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // header: solid after hero, hide on scroll down, show on scroll up
    const hdr = document.querySelector<HTMLElement>(".hdr");
    let last = 0;
    lenis.on("scroll", ({ scroll }: { scroll: number }) => {
      if (!hdr) return;
      hdr.classList.toggle("solid", scroll > 40);
      const open = document.documentElement.classList.contains("menu-open");
      hdr.classList.toggle("hide", !open && scroll > last && scroll > 300);
      last = scroll;
    });
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = undefined; };
  }, []);

  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    document.querySelector(".hdr")?.classList.remove("hide", "solid");
    const id = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(id);
  }, [path]);

  return null;
}
