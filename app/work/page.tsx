import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import TLink from "@/components/TLink";
import { Arrow } from "@/components/Icons";
import { work } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Branding, social media, photography and web projects by Buzz Tiger for Educate Girls, Botany Bar, Punjabi by Nature, Traditions and more.",
};

export default function Work() {
  return (
    <>
      <PageHero crumb={[{ label: "Work" }]} title={<>Proof of<br /><span className="o">roar.</span></>}>
        Branding, social, photography and web for brands in India and abroad.
      </PageHero>
      <section style={{ paddingBottom: "clamp(80px,10vw,160px)" }}>
        <div className="wrap"><WorkGrid items={work} /></div>
      </section>
      <section className="orange pad cta">
        <div className="wrap">
          <h2 className="d" data-split>Your brand<br />could be next.</h2>
          <div className="cta-row">
            <p className="lead" style={{ margin: 0 }}>Let&apos;s build the next one together.</p>
            <TLink href="/contact/" className="btn dark" data-magnetic>Start a project <span className="dot"><Arrow /></span></TLink>
          </div>
        </div>
      </section>
    </>
  );
}
