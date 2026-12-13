"use client";
import { srcset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import TLink from "./TLink";
import { Arrow, floats } from "./Icons";
import { gsap, reduced, asset } from "@/lib/gsap";
import { nav, site, img } from "@/lib/data";

const menuPhotos = [
  img("people", 1), img("people", 3), img("brand", 5), img("illo", 1), img("foodhi", 1), img("people", 2),
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const path = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const floatTweens = useRef<gsap.core.Tween[]>([]);

  // build the open/close timeline once
  useEffect(() => {
    const m = menu.current!;
    const links = m.querySelectorAll(".menu-links .l");
    const t = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } });
    t.to(m.querySelector(".menu-bg"), { clipPath: "circle(150% at calc(100% - 70px) 38px)", duration: 1 })
      .fromTo(links, { yPercent: 110, "--w": 62 }, { yPercent: 0, "--w": 100, duration: 1, stagger: 0.06, ease: "expo.out" }, 0.35)
      .fromTo(m.querySelectorAll(".menu-links sup"), { opacity: 0 }, { opacity: 1, stagger: 0.06, duration: 0.6 }, 0.6)
      .fromTo(m.querySelector(".menu-photo"), { clipPath: "inset(100% 0 0 0 round 22px)" }, { clipPath: "inset(0% 0 0 0 round 22px)", duration: 1.1, ease: "expo.out" }, 0.45)
      .fromTo(m.querySelectorAll(".menu-foot > div"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.8, ease: "expo.out" }, 0.6)
      .to(m.querySelectorAll(".menu-floats svg"), { opacity: 1, duration: 0.8, stagger: 0.05, ease: "power1.out" }, 0.5);
    tl.current = t;
    return () => { t.kill(); };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("menu-open", open);
    const t = tl.current;
    if (!t) return;
    if (open) {
      window.__lenis?.stop();
      if (reduced()) t.progress(1); else t.timeScale(1).play();
      if (!reduced()) {
        floatTweens.current = Array.from(menu.current!.querySelectorAll<SVGElement>(".menu-floats svg")).map((s, i) =>
          gsap.to(s, { x: `+=${gsap.utils.random(-90, 90)}`, y: `+=${gsap.utils.random(-120, 60)}`, rotation: gsap.utils.random(-40, 40), duration: gsap.utils.random(6, 10), ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.1 }));
      }
    } else {
      window.__lenis?.start();
      t.timeScale(1.8).reverse();
      floatTweens.current.forEach((x) => x.kill());
    }
  }, [open]);

  // the TLink removes .menu-open on navigate; mirror it into state
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const obs = new MutationObserver(() => { if (!document.documentElement.classList.contains("menu-open")) setOpen(false); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); obs.disconnect(); };
  }, []);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <header className="hdr">
        <div className="wrap hdr-in">
          <TLink href="/" className="logo" aria-label="Buzz Tiger home">
            <img src={asset("/img/Logo-white.png")} alt="Buzz Tiger" width={524} height={108} />
          </TLink>
          <div className="hdr-r">
            <TLink href="/contact/" className="btn" data-cursor="hov">Let&apos;s talk <span className="dot"><Arrow /></span></TLink>
            <button className="burger" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)} data-cursor="hov">
              {open ? "Close" : "Menu"} <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="menu" id="site-menu" ref={menu} aria-hidden={!open}>
        <div className="menu-bg" />
        <div className="menu-floats" aria-hidden="true">
          {floats.map((f, i) => (
            <span key={i} style={{ position: "absolute", left: `${[8, 46, 82, 30, 64, 14, 88, 52][i]}%`, top: `${[16, 8, 22, 70, 58, 44, 74, 86][i]}%` }}>{f}</span>
          ))}
        </div>
        <div className="menu-in">
          <nav className="menu-links" aria-label="Main">
            {nav.map((n, i) => (
              <div className="mask" key={n.href}>
                <TLink href={n.href} className={active(n.href) ? "act" : ""} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={open ? 0 : -1}>
                  <span className="l">{n.label}</span>
                  <sup>0{i + 1}</sup>
                </TLink>
              </div>
            ))}
          </nav>
          <div className="menu-photo">
            {menuPhotos.map((p, i) => (
              <div key={p.src} className={`mp ${i === hover ? "on" : ""}`}>
                <img className="bg" src={asset(p.src)} srcSet={srcset(p)} sizes="200px" alt="" loading="lazy" />
                <img className="fg" src={asset(p.src)} srcSet={srcset(p)} sizes="(max-width: 860px) 10vw, 35vw" alt="" loading="lazy" />
              </div>
            ))}
            <img className="mark" src={asset("/img/cropped-Logo-white.png")} alt="" style={{ opacity: 1, transform: "none", position: "absolute", inset: "auto auto 18px 20px", width: 64, height: "auto" }} />
          </div>
          <div className="menu-foot">
            <div><b>Studio hours</b>{site.hours}</div>
            <div><b>Say hello</b><a className="link-u" href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a></div>
            <div><b>Call</b><a className="link-u" href={`tel:${site.phoneHref}`} tabIndex={open ? 0 : -1}>{site.phone}</a></div>
            <div><b>Follow</b><a className="link-u" href={site.instagram} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>Instagram</a></div>
          </div>
        </div>
      </div>
      <div className="pt" aria-hidden="true"><img src={asset("/img/cropped-Logo-dark.png")} alt="" /></div>
    </>
  );
}
