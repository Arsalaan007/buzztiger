"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** After the page has loaded and gone idle, start the remaining lazy images a few at a time,
 *  so sections (carousels, marquees, galleries) are ready before the visitor scrolls to them. */
export default function ImageWarmup() {
  const path = usePathname();
  useEffect(() => {
    let cancelled = false;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || "")) return; // respect data saver / very slow links
    const idle = (cb: () => void) =>
      "requestIdleCallback" in window ? (window as Window & { requestIdleCallback: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback(cb, { timeout: 1200 }) : setTimeout(cb, 300);

    const run = () => {
      // order by distance from the current scroll position: nearest sections first
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"], .menu img[loading="lazy"]'))
        .filter((el) => !(el.closest(".menu-photo") && getComputedStyle(el.closest(".menu-photo")!).display === "none"))
        .map((el) => ({ el, d: Math.abs(el.getBoundingClientRect().top) }))
        .sort((a, b) => a.d - b.d)
        .map((x) => x.el);
      let i = 0;
      const batch = () => {
        if (cancelled || i >= imgs.length) return;
        imgs.slice(i, i + 6).forEach((el) => { el.loading = "eager"; });
        i += 6;
        setTimeout(() => idle(batch), 150);
      };
      idle(batch);
    };
    const start = () => setTimeout(run, 900);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { cancelled = true; window.removeEventListener("load", start); };
  }, [path]);
  return null;
}
