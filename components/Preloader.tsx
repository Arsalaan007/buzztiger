"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, reduced, asset } from "@/lib/gsap";

/** 0→100 count; tiger mark fills bottom→top, wordmark writes left→right, progress line grows.
 *  At 100 the line turns tiger orange and an orange curtain lifts. Plays once per visit. */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("bt-pre") === "1"; } catch {}
    const el = root.current;
    const finish = () => {
      try { sessionStorage.setItem("bt-pre", "1"); } catch {}
      document.documentElement.classList.add("loaded");
      window.dispatchEvent(new Event("bt:loaded"));
      setDone(true);
    };
    if (!el || seen || reduced()) { finish(); return; }

    window.__lenis?.stop();
    const count = el.querySelector(".pre-count")!;
    const o = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.to(o, { v: 100, duration: 2.4, ease: "power3.inOut", onUpdate: () => { count.textContent = String(Math.round(o.v)).padStart(3, "0"); } }, 0)
      .to(el.querySelector(".pre-mark .fill"), { clipPath: "inset(0% 0 0 0)", duration: 2.4, ease: "power3.inOut" }, 0)
      .to(el.querySelector(".pre-word img"), { clipPath: "inset(0 0% 0 0)", duration: 2.0, ease: "power3.inOut" }, 0.3)
      .to(el.querySelector(".pre-bar i"), { scaleX: 1, duration: 2.4, ease: "power3.inOut" }, 0)
      .to(el.querySelector(".pre-bar i"), { backgroundColor: "#FF723B", duration: 0.5 }, 2.0)
      .to(count, { "--pw": 125, duration: 0.6, ease: "expo.out" }, 2.3)
      .to(el.querySelector(".pre-in"), { scale: 0.92, opacity: 0, duration: 0.6, ease: "power3.in" }, 2.7)
      .to(el.querySelector(".pre-curtain"), { y: "0%", duration: 0.7, ease: "expo.inOut" }, 2.75)
      .set(el.querySelector(".pre-bg"), { opacity: 0 })
      .set(el.querySelector(".pre-in"), { display: "none" })
      .set(count, { display: "none" })
      .add(() => { window.__lenis?.start(); finish(); })
      .to(el.querySelector(".pre-curtain"), { y: "-100%", duration: 0.9, ease: "expo.inOut" })
      .set(el, { display: "none" });
    return () => { tl.kill(); };
  }, []);

  return (
    <div ref={root} className="pre-root" aria-hidden={done} style={done ? { display: "none" } : undefined}>
      <div className="pre pre-bg">
        <div className="pre-in">
          <div className="pre-mark">
            <img className="ghost" src={asset("/img/cropped-Logo-white.png")} alt="" />
            <img className="fill" src={asset("/img/cropped-Logo-white.png")} alt="" />
          </div>
          <div className="pre-word"><img src={asset("/img/Wordmark-white.png")} alt="Buzz Tiger" /></div>
          <div className="pre-bar"><i /></div>
        </div>
        <div className="pre-count">000</div>
      </div>
      <div className="pre-curtain" />
    </div>
  );
}
