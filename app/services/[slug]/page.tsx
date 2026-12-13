import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import TLink from "@/components/TLink";
import { Arrow } from "@/components/Icons";
import { services } from "@/lib/data";
import { asset, srcset } from "@/lib/asset";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.name, description: `${s.lead} ${s.body[0]}` } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];
  const hasImgs = s.items.some((x) => x.img);

  return (
    <>
      <PageHero crumb={[{ href: "/services/", label: "Services" }, { label: s.name }]} title={s.name} />

      <section style={{ paddingBottom: "clamp(70px,9vw,140px)" }}>
        <div className="wrap sd-hero">
          <div>
            <h2 className="d d-m" data-split>{s.lead}</h2>
            <div style={{ marginTop: 28, display: "grid", gap: 4, maxWidth: "56ch" }} data-reveal>
              {s.body.map((b) => <p key={b} className="muted" style={{ fontSize: "1.1rem" }}>{b}</p>)}
            </div>
            <div data-reveal style={{ marginTop: 10 }}>
              <TLink href="/contact/" className="btn" data-magnetic>Start a {s.name.toLowerCase()} project <span className="dot"><Arrow /></span></TLink>
            </div>
          </div>
          <div className="pic" data-reveal><img src={asset(s.hero.src)} srcSet={srcset(s.hero)} sizes="(max-width: 860px) 92vw, 33vw" alt="" width={s.hero.w} height={s.hero.h} /></div>
        </div>
      </section>

      <section className="light pad">
        <div className="wrap">
          <div className="svc-head">
            <h2 className="d d-l" data-split>What&apos;s included</h2>
            <p style={{ color: "var(--grey)", maxWidth: "36ch", margin: 0 }} data-reveal>{s.items.length} disciplines, one team. Mix and match to fit the stage your brand is at.</p>
          </div>
          <div className="items" data-reveal="stagger">
            {s.items.map((it, k) =>
              hasImgs && it.img ? (
                <div className="item" key={it.name}>
                  <img src={asset(it.img.src)} srcSet={srcset(it.img)} sizes="(max-width: 600px) 92vw, 300px" alt="" width={it.img.w} height={it.img.h} loading="lazy" />
                  <h3 className="d d-s">{it.name}</h3>
                </div>
              ) : (
                <div className="item text" key={it.name}>
                  <span className="n">{String(k + 1).padStart(2, "0")}</span>
                  <h3 className="d d-s">{it.name}</h3>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {s.work && s.work.length > 0 && (
        <section className="pad" style={{ background: "var(--black)" }}>
          <div className="wrap">
            <div className="svc-head">
              <h2 className="d d-l" data-split>Recent {s.name.toLowerCase()} work</h2>
              <TLink href="/work/" className="btn ghost">All work <span className="dot"><Arrow /></span></TLink>
            </div>
            <div className="wgrid" data-reveal="stagger">
              {s.work.map((w) => (
                <figure key={w.src} style={{ cursor: "default" }}><img src={asset(w.src)} srcSet={srcset(w)} sizes="(max-width: 860px) 92vw, 33vw" alt="" width={w.w} height={w.h} loading="lazy" /></figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <TLink href={`/services/${next.slug}/`} className="orange next-svc" data-cursor="Next">
        <div className="wrap">
          <span className="tag">Next service</span>
          <p className="d d-xl" style={{ marginTop: 20 }}>{next.name} →</p>
        </div>
      </TLink>
    </>
  );
}
