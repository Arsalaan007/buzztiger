"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, reduced } from "@/lib/gsap";

/** One place that wires declarative scroll animations on every page:
 *  [data-split]          headline lines rise + widen (Archivo wdth axis) on enter
 *  [data-split="hero"]   same, played right after the preloader
 *  [data-reveal]         fade/rise on enter ([data-reveal="stagger"] staggers children)
 *  [data-words]          words fill grey → ink as you scroll (scrubbed)
 *  [data-parallax="n"]   moves n% while it crosses the screen
 *  [data-count]          counts up to its number
 *  [data-stack]          sticky cards scale/dim as the next one arrives
 *  [data-zoom]           image inside scales down from 1.25 while scrolling into view
 *  [data-footer-big]     footer wordmark letters rise */
export default function Animate() {
  const path = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    if (reduced()) {
      document.querySelectorAll<HTMLElement>("[data-split],[data-reveal]").forEach((e) => { e.style.visibility = "visible"; e.style.opacity = "1"; });
      document.querySelectorAll<HTMLElement>("[data-words] .w").forEach((e) => (e.style.color = "inherit"));
      return;
    }
    let ctx: gsap.Context | undefined;
    const splits: SplitText[] = [];

    const run = () => {
      ctx = gsap.context(() => {
        // headlines
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          const s = new SplitText(el, { type: "lines", mask: "lines", linesClass: "ln" });
          splits.push(s);
          el.classList.add("is-split");
          const target = parseFloat(getComputedStyle(el).getPropertyValue("--w")) || 112;
          const from = { yPercent: 105, "--lw": 62 };
          const to = { yPercent: 0, "--lw": target, duration: 1.4, stagger: 0.09, ease: "expo.out" };
          if (el.dataset.split === "hero") gsap.fromTo(s.lines, from, { ...to, delay: 0.1 });
          else gsap.fromTo(s.lines, from, { ...to, scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        // reveals
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          const kids = el.dataset.reveal === "stagger" ? Array.from(el.children) : [el];
          if (el.dataset.reveal === "stagger") gsap.set(el, { opacity: 1 });
          gsap.fromTo(kids, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
        });
        // scrubbed word fill
        document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
          const words = el.querySelectorAll(".w");
          gsap.to(words, { color: el.dataset.words || "#000", stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
        });
        // parallax
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const n = parseFloat(el.dataset.parallax || "10");
          gsap.fromTo(el, { yPercent: -n }, { yPercent: n, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        // zoom-in images
        document.querySelectorAll<HTMLElement>("[data-zoom]").forEach((el) => {
          gsap.fromTo(el, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "center center", scrub: true } });
          gsap.fromTo(el.parentElement, { clipPath: "inset(12% 8% 12% 8% round 26px)" }, { clipPath: "inset(0% 0% 0% 0% round 26px)", ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "center center", scrub: true } });
        });
        // counters
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const to = parseFloat(el.dataset.count || "0");
          const from = to > 1000 ? to - 40 : 0;
          const o = { v: from };
          gsap.to(o, { v: to, duration: 2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
        });
        // stacked sticky cards
        document.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
          const cards = Array.from(stack.children) as HTMLElement[];
          cards.forEach((c, i) => {
            const next = cards[i + 1];
            if (!next) return;
            gsap.to(c, { scale: 0.92, filter: "brightness(0.7)", ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true } });
          });
        });
        // footer wordmark
        document.querySelectorAll<HTMLElement>("[data-footer-big]").forEach((el) => {
          const s = new SplitText(el, { type: "chars" });
          splits.push(s);
          gsap.fromTo(s.chars, { yPercent: 100, "--w": 62 }, { yPercent: 0, "--w": 125, stagger: 0.04, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 95%" } });
        });
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    // reveal the page from under the transition panel
    const pt = document.querySelector<HTMLElement>(".pt");
    if (pt && pt.dataset.on === "1") {
      pt.dataset.on = "";
      gsap.to(pt, { yPercent: -100, duration: 0.6, ease: "expo.inOut", delay: 0.05, onComplete: () => { gsap.set(pt, { visibility: "hidden" }); } });
    }

    const start = () => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 500))]).then(run);
    if (html.classList.contains("loaded")) start();
    else window.addEventListener("bt:loaded", start, { once: true });

    return () => {
      window.removeEventListener("bt:loaded", start);
      ctx?.revert();
      splits.forEach((s) => s.revert());
    };
  }, [path]);

  return null;
}
