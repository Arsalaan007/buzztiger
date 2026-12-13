import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Buzz Tiger. 701 Peninsula Plaza, Andheri West, Mumbai. info@buzztiger.in, +91 91379 39951.",
};

export default function Contact() {
  return (
    <>
      <PageHero crumb={[{ label: "Contact" }]} title={<>Let&apos;s make<br />some <span className="o">noise.</span></>}>
        Let our energies align and rise towards growth.
      </PageHero>
      <section style={{ paddingBottom: "clamp(80px,10vw,160px)" }}>
        <div className="wrap contact">
          <div className="cinfo" data-reveal="stagger">
            <div><h4>Email</h4><a className="link-u" href={`mailto:${site.email}`}>{site.email}</a></div>
            <div><h4>Phone</h4><a className="link-u" href={`tel:${site.phoneHref}`}>{site.phone}</a></div>
            <div><h4>Studio</h4><p>{site.address.join(", ")}</p><a className="link-u muted" style={{ fontSize: "0.95rem" }} href={site.mapUrl} target="_blank" rel="noopener">Open in Google Maps ↗</a></div>
            <div><h4>Hours</h4><p>{site.hours}</p></div>
            <div><h4>Follow</h4><a className="link-u" href={site.instagram} target="_blank" rel="noopener">Instagram</a></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
