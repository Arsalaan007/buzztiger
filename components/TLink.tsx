"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { gsap, reduced } from "@/lib/gsap";
import { pageUrl } from "@/lib/asset";

const PREVIEW = !!process.env.NEXT_PUBLIC_PREVIEW;

/** Link that plays the orange page-transition wipe before navigating. */
export default function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const path = usePathname();
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) return;
    e.preventDefault();
    const close = () => document.documentElement.classList.remove("menu-open");
    if (href === path) { close(); window.__lenis?.scrollTo(0); return; }
    const pt = document.querySelector<HTMLElement>(".pt");
    const nav = () => (PREVIEW ? window.location.assign(pageUrl(href)) : router.push(href));
    if (!pt || reduced()) { close(); nav(); return; }
    gsap.timeline()
      .set(pt, { yPercent: 100, visibility: "visible" })
      .to(pt, { yPercent: 0, duration: 0.45, ease: "expo.inOut" })
      .add(() => { pt.dataset.on = "1"; })
      .add(() => { close(); nav(); });
  };
  return <Link href={href} onClick={go} prefetch={PREVIEW ? false : undefined} {...rest} />;
}
