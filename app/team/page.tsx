import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TLink from "@/components/TLink";
import { Arrow } from "@/components/Icons";
import { team, img } from "@/lib/data";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the leaders behind Buzz Tiger: branding, marketing, technology, photography and legal under one roof.",
};

export default function Team() {
  const [founder, ...rest] = team;
  const g1 = img("people", 1), g2 = img("people", 2);
  return (
    <>
      <PageHero crumb={[{ label: "Team" }]} title={<>The tigers<br />behind the <span className="o">roar.</span></>}>
        The team to help you stand out.
      </PageHero>

      <section className="light pad">
        <div className="wrap founder">
          <div className="pic" data-reveal><img src={asset(founder.photo!.src)} alt={founder.n} width={founder.photo!.w} height={founder.photo!.h} /></div>
          <div>
            <span className="tag" data-reveal>{founder.r}</span>
            <h2 className="d d-xl" data-split style={{ marginTop: 20 }}>{founder.n}</h2>
            <p className="d d-m" style={{ marginTop: 28, color: "var(--orange)" }} data-reveal>&ldquo;{founder.q}&rdquo;</p>
            <p style={{ marginTop: 26, color: "var(--grey)", fontSize: "1.1rem", maxWidth: "48ch" }} data-reveal>
              Srishti founded Buzz Tiger in 2018 to give brands a voice that carries, and has been featured among The Emerging Icons and as a young Indian entrepreneur.
            </p>
          </div>
        </div>
      </section>

      <section className="pad" style={{ background: "var(--black)" }}>
        <div className="wrap">
          <div className="svc-head">
            <h2 className="d d-l" data-split>Meet the leaders</h2>
            <p className="muted" style={{ maxWidth: "34ch", margin: 0 }} data-reveal>Creative, strategy, tech, photography and legal, in sync on every brief.</p>
          </div>
          <div className="tgrid" data-reveal="stagger">
            {rest.map((t) => (
              <article className="tcard" key={t.n}>
                <span className="mono">{t.n.split(" ").map((x) => x[0]).join("")}</span>
                <div>
                  <h3 className="d d-s">{t.n}</h3>
                  <div className="r">{t.r}</div>
                  {t.q && <q>{t.q}</q>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pad-s" style={{ background: "var(--black)", paddingTop: 0 }}>
        <div className="wrap split2" style={{ alignItems: "stretch" }}>
          <div className="wide-pic" style={{ height: "auto", aspectRatio: "3/2" }}><img data-parallax="6" src={asset(g1.src)} alt="Team Buzz Tiger" width={g1.w} height={g1.h} loading="lazy" /></div>
          <div className="wide-pic" style={{ height: "auto", aspectRatio: "3/2" }}><img data-parallax="-6" src={asset(g2.src)} alt="Team Buzz Tiger" width={g2.w} height={g2.h} loading="lazy" /></div>
        </div>
      </section>

      <section className="orange pad cta">
        <div className="wrap">
          <h2 className="d" data-split>Join the<br />pride.</h2>
          <div className="cta-row">
            <p className="lead" style={{ margin: 0 }}>Want to roar with us? Drop the pride a line.</p>
            <TLink href="/contact/" className="btn dark" data-magnetic>Get in touch <span className="dot"><Arrow /></span></TLink>
          </div>
        </div>
      </section>
    </>
  );
}
