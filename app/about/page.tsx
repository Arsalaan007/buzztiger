import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TLink from "@/components/TLink";
import Marquee from "@/components/Marquee";
import Words from "@/components/Words";
import { Arrow, Bolt, principleIcons } from "@/components/Icons";
import { principles, stats, img, press, services } from "@/lib/data";
import { asset, srcset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "About",
  description: "Buzz Tiger has been amplifying brands since 2018: 50+ brands across wellness, F&B, fashion, art, NGO and lifestyle.",
};

const story = [
  {
    t: "Creation, innovation and acceleration have no boundaries.",
    d: "Every brand has an identity, but what makes it unique is adding life to that identity. Our branding and creative team gives your brand a story that carries a significant message, equipped with the right stationery and accessories.",
    i: img("illo", 6),
  },
  {
    t: "Your brand has a voice. We don't just market it, we amplify its roar.",
    d: "We bring together the strategy the moment needs, followed by a monthly, quarterly and annual plan built to reach your audience and leave a permanently positive impact on new customers.",
    i: img("illo", 7),
  },
  {
    t: "Talking about brand experiences, let's get technical.",
    d: "We build interfaces focusing on looks and style, from customised multi-location franchise websites to sites for small businesses, plus mobile apps, with a track record for service we are proud of.",
    i: img("illo", 8),
  },
];

export default function About() {
  const p = img("people", 3);
  return (
    <>
      <PageHero crumb={[{ label: "About" }]} title={<>Here to amplify<br />the <span className="o">roar</span> of<br />your brand.</>}>
        A Mumbai brand studio, roaring since 2018.
      </PageHero>

      <section style={{ paddingBottom: "clamp(60px,8vw,120px)" }}>
        <div className="wrap">
          <div className="wide-pic"><img data-zoom src={asset(p.src)} srcSet={srcset(p)} sizes="(max-width: 860px) 92vw, 50vw" alt="The Buzz Tiger team holding tiger masks" width={p.w} height={p.h} /></div>
        </div>
      </section>

      <section className="light pad statement">
        <div className="wrap">
          <span className="tag" data-reveal>If you grow, we grow</span>
          <p className="d" data-words="#000" style={{ marginTop: 28 }}>
            <Words text="Buzz Tiger has partnered with brands across wellness, food and beverage, fashion, art, NGOs and lifestyle, serving both B2B and B2C, with marketing strength in India, Dubai, Australia and Canada." />
          </p>
          <div className="stats" data-reveal="stagger">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <b><span data-count={s.value}>{s.value}</span>{s.suffix && <em>{s.suffix}</em>}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="white pad">
        <div className="wrap" style={{ display: "grid", gap: "clamp(70px,10vw,150px)" }}>
          {story.map((s, i) => (
            <div className={`split2 ${i % 2 ? "rev" : ""}`} key={s.t}>
              <div>
                <h2 className="d d-m" data-split>{s.t}</h2>
                <p style={{ marginTop: 24, color: "var(--grey)", fontSize: "1.1rem", maxWidth: "48ch" }} data-reveal>{s.d}</p>
              </div>
              <div className="pic" data-reveal><img src={asset(s.i.src)} srcSet={srcset(s.i)} sizes="(max-width: 860px) 92vw, 50vw" alt="" width={s.i.w} height={s.i.h} loading="lazy" /></div>
            </div>
          ))}
        </div>
      </section>

      <div className="orange band">
        <Marquee speed={60} reverse>
          {["Ideation", "Conceptualisation", "Amplification"].map((t) => <span className="mq-item" key={t}>{t}<Bolt /></span>)}
        </Marquee>
      </div>

      <section className="pad" style={{ background: "var(--black)" }}>
        <div className="wrap">
          <div className="svc-head">
            <div>
              <span className="tag">Our principles</span>
              <h2 className="d d-xl" data-split style={{ marginTop: 20 }}>How we<br />work.</h2>
            </div>
          </div>
          <div className="prin" data-reveal="stagger">
            {principles.map((pr, i) => (
              <div key={pr.t}>
                {principleIcons[i]}
                <h3 className="d d-s">{pr.t}</h3>
                {pr.d && <p className="muted" style={{ margin: 0 }}>{pr.d}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pad" style={{ background: "var(--coal)" }}>
        <div className="wrap">
          <div className="split2">
            <div>
              <span className="tag">The playbook</span>
              <h2 className="d d-l" data-split style={{ marginTop: 20 }}>From research<br />to road map.</h2>
            </div>
            <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 0 }} data-reveal="stagger">
              {[
                ["Conduct market research", "Who your potential customers are, how their behaviour is changing, and what sets you apart from competitors offering the same thing."],
                ["Build a road map from scratch", "Product inputs based on what customers need and will pay, pricing models for one-time or retainer, and the promotional channels: digital, offline, collaborations, sales."],
                ["Set timelines and scale", "Clear phases with timelines, then the next scope of growth and expansion, including new markets abroad."],
              ].map(([t, d], i) => (
                <li key={t} style={{ borderTop: "1px solid var(--line-dark)", padding: "26px 0", display: "grid", gridTemplateColumns: "60px 1fr", gap: 16 }}>
                  <span className="d d-s o">{i + 1}</span>
                  <span><b style={{ fontSize: "1.2rem" }}>{t}</b><br /><span className="muted">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="pad-s" style={{ background: "var(--black)" }}>
        <div className="wrap">
          <div className="svc-head" style={{ marginBottom: 36 }}>
            <h2 className="d d-l" data-split>As featured in</h2>
            <TLink href="/team/" className="btn ghost">Meet the team <span className="dot"><Arrow /></span></TLink>
          </div>
          <div className="press" data-reveal="stagger">
            {press.map((x) => <figure key={x.n}><img src={asset(x.i.src)} srcSet={srcset(x.i)} sizes="(max-width: 760px) 46vw, 24vw" alt={x.n} loading="lazy" width={x.i.w} height={x.i.h} /><figcaption>{x.n}</figcaption></figure>)}
          </div>
        </div>
      </section>

      <section className="orange pad cta">
        <div className="wrap">
          <h2 className="d" data-split>Ready to<br />roar?</h2>
          <div className="cta-row">
            <p className="lead" style={{ margin: 0 }}>{services.map((s) => s.name).join(" · ")}</p>
            <TLink href="/contact/" className="btn dark" data-magnetic>Start a project <span className="dot"><Arrow /></span></TLink>
          </div>
        </div>
      </section>
    </>
  );
}
