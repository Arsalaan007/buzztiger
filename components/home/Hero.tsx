"use client";
import { srcset } from "@/lib/asset";
import { useEffect, useRef } from "react";
import TLink from "../TLink";
import { Arrow, Glasses } from "../Icons";
import { gsap, reduced, asset } from "@/lib/gsap";

const heroImg = { src: "/img/hero/hero.webp", w: 1200, h: 1500 };

export default function Hero() {
  const reelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced()) return;
    const el = reelRef.current!;
    const intro = () => {
      gsap.from(el, { clipPath: "inset(100% 0 0 0 round 22px)", duration: 1.6, ease: "expo.inOut" });
      gsap.from(el.querySelector("img"), { scale: 1.2, duration: 2, ease: "expo.out" });
      gsap.from(".hero-foot > *", { y: 30, opacity: 0, stagger: 0.1, duration: 1.2, delay: 0.5, ease: "expo.out" });
      gsap.from(".hero-glasses", { scale: 0, rotate: -40, duration: 1.4, delay: 0.5, ease: "elastic.out(1, 0.5)" });
    };
    if (document.documentElement.classList.contains("loaded")) intro();
    else window.addEventListener("bt:loaded", intro, { once: true });
    const st = gsap.to(".hero-grid", { yPercent: -12, opacity: 0.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    return () => { st.scrollTrigger?.kill(); st.kill(); window.removeEventListener("bt:loaded", intro); };
  }, []);

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <h1 className="d" data-split="hero" style={{ ["--w" as string]: 112 }}>
            <span className="ln">Amplify</span>
            <span className="ln">the <span className="o">roar</span></span>
            <span className="ln">of your</span>
            <span className="ln">brand<Glasses className="hero-glasses" /></span>
          </h1>
          <div className="hero-side">
            <figure className="hero-reel hero-static" ref={reelRef}>
              <img src={asset(heroImg.src)} srcSet={srcset(heroImg)} sizes="(max-width: 900px) 92vw, 30vw" alt="Designer at work on a tablet" width={heroImg.w} height={heroImg.h} fetchPriority="high" />
            </figure>
          </div>
        </div>
        <div className="hero-foot">
          <p>We build a permanently positive place for your brand in the minds of its audience. Branding, marketing, technical solutions, consultancy and export trading, from Mumbai to the world.</p>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <TLink href="/work/" className="btn" data-magnetic>See the work <span className="dot"><Arrow /></span></TLink>
            <span className="scroll-cue"><i />Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
