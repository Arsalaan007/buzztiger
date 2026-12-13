import Hero from "@/components/home/Hero";
import WorkScroller from "@/components/home/WorkScroller";
import Testimonials from "@/components/home/Testimonials";
import Marquee from "@/components/Marquee";
import Words from "@/components/Words";
import TLink from "@/components/TLink";
import { Arrow, Bolt, Glasses } from "@/components/Icons";
import { services, stats, work, imgs, img, press } from "@/lib/data";
import { asset, srcset } from "@/lib/asset";

const mosaicCols = [
  [img("foodhi", 1), img("fashion", 3), img("skincare", 3), img("jewellery", 1)],
  [img("snacks", 1), img("editorial", 1), img("food", 8), img("fashion", 6)],
  [img("skincare", 4), img("fashion", 9), img("foodhi", 2), img("snacks", 4)],
  [img("editorial", 3), img("jewellery", 2), img("fashion", 11), img("skincare", 6)],
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="orange band tilt">
        <Marquee speed={60}>
          {services.map((s) => (
            <span className="mq-item" key={s.slug}>{s.name}<Bolt /></span>
          ))}
        </Marquee>
      </div>

      <section className="light pad statement">
        <div className="wrap">
          <span className="tag" data-reveal>Who we are</span>
          <p className="d" data-words="#000" style={{ marginTop: 28 }}>
            <Words text="We build a permanently positive place for your brand in the minds of the audience. Consistent messaging, genuine storytelling and real engagement, so trust turns into loyalty." />
          </p>
          <div className="stats" data-reveal="stagger">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <b><span data-count={s.value}>{s.value}</span>{s.suffix && <em>{s.suffix}</em>}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 50 }} data-reveal>
            <TLink href="/about/" className="btn dark" data-magnetic>Know more about us <span className="dot"><Arrow /></span></TLink>
          </div>
        </div>
      </section>

      <section className="light pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="svc-head">
            <div>
              <span className="tag">What we do</span>
              <h2 className="d d-xl" data-split style={{ marginTop: 20 }}>Five ways<br />to roar.</h2>
            </div>
            <p className="lead" style={{ color: "var(--grey)" }} data-reveal>
              Right from building the brand to promoting its USP to setting up a platform, technically and in an entirely new market.
            </p>
          </div>
          <div className="stack" data-stack>
            {services.map((s, i) => (
              <article className="card" key={s.slug}>
                <div className="card-l">
                  <div>
                    <span className="num">{String(i + 1).padStart(2, "0")} / 05</span>
                    <h3 className="d" style={{ marginTop: 14 }}>{s.name}</h3>
                    <p style={{ marginTop: 18, fontSize: "1.1rem", maxWidth: "38ch", opacity: 0.85 }}>{s.lead}</p>
                  </div>
                  <div style={{ display: "grid", gap: 22 }}>
                    <ul>{s.items.slice(0, 6).map((it) => <li key={it.name}>{it.name}</li>)}</ul>
                    <TLink href={`/services/${s.slug}/`} className={`btn ${i === 2 ? "dark" : ""}`} style={{ width: "fit-content" }}>
                      Explore {s.name.toLowerCase()} <span className="dot"><Arrow /></span>
                    </TLink>
                  </div>
                </div>
                <div className="card-r card-r--photo"><img src={asset((s.card ?? s.hero).src)} srcSet={srcset((s.card ?? s.hero))} sizes="(max-width: 860px) 92vw, 45vw" alt={`${s.name} work by Buzz Tiger`} width={(s.card ?? s.hero).w} height={(s.card ?? s.hero).h} loading="lazy" /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WorkScroller items={work.filter((w) => w.cat !== "Web").slice(0, 10)} />

      <section className="pad" style={{ background: "var(--black)" }}>
        <div className="wrap">
          <div className="svc-head">
            <div>
              <span className="tag">Photography studio</span>
              <h2 className="d d-xl" data-split style={{ marginTop: 20 }}>We shoot<br />too.</h2>
            </div>
            <p className="lead muted" data-reveal>Food, fashion, jewellery, skincare and editorial. Styled, lit and shot in-house by our photography team.</p>
          </div>
          <div className="mosaic">
            {mosaicCols.map((col, c) => (
              <div className="col" key={c} data-parallax={c % 2 ? "-8" : "8"}>
                {[...col, ...col.slice(0, 2)].map((p, k) => (
                  <img key={k} src={asset(p.src)} srcSet={srcset(p)} sizes="(max-width: 760px) 46vw, 24vw" alt="" width={p.w} height={p.h} loading="lazy" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="white pad-s" style={{ overflow: "hidden" }}>
        <div className="wrap" style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "end", gap: 20, flexWrap: "wrap" }}>
          <h2 className="d d-l" data-split>Our esteemed<br />clients</h2>
          <p style={{ color: "var(--grey)", maxWidth: "36ch", margin: 0 }} data-reveal>Wellness, F&amp;B, fashion, art, NGO and lifestyle brands across India, Dubai, Australia and Canada.</p>
        </div>
        <div className="logos" style={{ display: "grid", gap: 14 }}>
          <Marquee speed={45}>
            {imgs("clients").slice(0, 8).map((l) => <span className="logo-tile" key={l.src}><img src={asset(l.src)} srcSet={srcset(l)} sizes="220px" alt="" loading="lazy" width={l.w} height={l.h} /></span>)}
          </Marquee>
          <Marquee speed={45} reverse>
            {imgs("clients").slice(8).map((l) => <span className="logo-tile" key={l.src}><img src={asset(l.src)} srcSet={srcset(l)} sizes="220px" alt="" loading="lazy" width={l.w} height={l.h} /></span>)}
          </Marquee>
        </div>
      </section>

      <section className="pad" id="reviews" style={{ background: "var(--black)" }}>
        <div className="wrap"><Testimonials /></div>
      </section>

      <section className="pad-s" style={{ background: "var(--coal)" }}>
        <div className="wrap">
          <div className="svc-head" style={{ marginBottom: 36 }}>
            <h2 className="d d-l" data-split>As featured in</h2>
            <TLink href="/about/" className="btn ghost">Our story <span className="dot"><Arrow /></span></TLink>
          </div>
          <div className="press" data-reveal="stagger">
            {press.map((p) => (
              <figure key={p.n}><img src={asset(p.i.src)} srcSet={srcset(p.i)} sizes="(max-width: 760px) 46vw, 24vw" alt={p.n} loading="lazy" width={p.i.w} height={p.i.h} /><figcaption>{p.n}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="orange pad cta">
        <Glasses className="cta-eyes" />
        <div className="wrap">
          <span className="tag" style={{ ["--x" as string]: 0 }}>Have a project?</span>
          <h2 className="d" data-split style={{ marginTop: 24 }}>Let&apos;s make<br />some noise.</h2>
          <div className="cta-row">
            <p className="lead" style={{ margin: 0 }}>Tell us about your brand and where you want it to go.</p>
            <TLink href="/contact/" className="btn dark" data-magnetic>Start a project <span className="dot"><Arrow /></span></TLink>
          </div>
        </div>
      </section>
    </>
  );
}
