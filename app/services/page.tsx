import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import TLink from "@/components/TLink";
import { Arrow } from "@/components/Icons";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Branding, marketing, technical solutions, consultancy and export trading from Buzz Tiger, Mumbai.",
};

export default function Services() {
  return (
    <>
      <PageHero crumb={[{ label: "Services" }]} title={<>Everything your<br />brand needs to <span className="o">roar.</span></>}>
        Five practices under one roof, working in sync from the first brief.
      </PageHero>
      <section style={{ paddingBottom: "clamp(80px,10vw,160px)" }}>
        <div className="wrap"><ServiceList items={services} /></div>
      </section>
      <section className="light pad">
        <div className="wrap split2">
          <h2 className="d d-l" data-split>Not sure where to start?</h2>
          <div data-reveal>
            <p className="lead" style={{ color: "var(--grey)" }}>Tell us where your brand is today and where you want it to be. We will map the services that get you there, and nothing you don&apos;t need. #budgetfriendly</p>
            <TLink href="/contact/" className="btn dark" data-magnetic>Talk to us <span className="dot"><Arrow /></span></TLink>
          </div>
        </div>
      </section>
    </>
  );
}
