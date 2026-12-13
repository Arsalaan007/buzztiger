"use client";
import { srcset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import TLink from "../TLink";
import { Arrow, Glasses } from "../Icons";
import { gsap, reduced, asset } from "@/lib/gsap";
import { img } from "@/lib/data";

const reel = [
  { i: img("people", 1), t: "Team Buzz Tiger" },
  { i: img("brand", 5), t: "Educate Girls, campaign" },
  { i: img("foodhi", 1), t: "Food photography" },
  { i: img("fashion", 2), t: "Fashion lookbook" },
  { i: img("skincare", 4), t: "Skin oil, product shoot" },
  { i: img("social", 5), t: "Social, The Stitch Shop" },
];

export default function Hero() {
  const reelRef = useRef<HTMLDivElement>(null);
  const [cap, setCap] = useState(reel[0].t);

  useEffect(() => {
    const el = reelRef.current!;
    const pics = Array.from(el.querySelectorAll<HTMLElement>(".slide"));
    gsap.set(pics[0], { clipPath: "inset(0% 0 0 0)" });
    if (reduced()) return;
    let i = 0;
    let timer: ReturnType<typeof setInterval>;
    const intro = () => {
      gsap.from(el, { clipPath: "inset(100% 0 0 0 round 22px)", duration: 1.6, ease: "expo.inOut" });
      gsap.from(pics[0].querySelector(".fg"), { scale: 1.15, duration: 2, ease: "expo.out" });
      gsap.from(".hero-foot > *", { y: 30, opacity: 0, stagger: 0.1, duration: 1.2, delay: 0.5, ease: "expo.out" });
      gsap.from(".hero-glasses", { scale: 0, rotate: -40, duration: 1.4, delay: 0.5, ease: "elastic.out(1, 0.5)" });
      timer = setInterval(() => {
        const prev = pics[i];
        i = (i + 1) % pics.length;
        const next = pics[i];
        gsap.set(pics, { zIndex: 0 });
        gsap.set(prev, { zIndex: 1 });
        gsap.fromTo(next, { zIndex: 2, clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "expo.inOut" });
        const k = i;
        gsap.delayedCall(0.65, () => setCap(reel[k].t));
      }, 2600);
    };
    if (document.documentElement.classList.contains("loaded")) intro();
    else window.addEventListener("bt:loaded", intro, { once: true });
    // hero scroll-out
    const st = gsap.to(".hero-grid", { yPercent: -12, opacity: 0.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    return () => { clearInterval(timer); st.scrollTrigger?.kill(); st.kill(); window.removeEventListener("bt:loaded", intro); };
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
            <figure className="hero-reel" ref={reelRef} data-cursor="Roar">
              {reel.map((r, k) => (
                <div className="slide" key={r.i.src}>
                  <img className="bg" src={asset(r.i.src)} srcSet={srcset(r.i)} sizes="200px" alt="" aria-hidden="true" loading={k < 2 ? "eager" : "lazy"} />
                  <img className="fg" src={asset(r.i.src)} srcSet={srcset(r.i)} sizes="(max-width: 900px) 92vw, 30vw" alt={r.t} width={r.i.w} height={r.i.h} loading={k < 2 ? "eager" : "lazy"} fetchPriority={k === 0 ? "high" : "auto"} />
                </div>
              ))}
              <figcaption aria-live="polite">{cap}</figcaption>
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
