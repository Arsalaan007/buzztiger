import TLink from "@/components/TLink";
import { Arrow, Glasses } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="phero" style={{ minHeight: "90svh", display: "flex", alignItems: "center" }}>
      <div className="wrap">
        <Glasses className="cta-eyes" />
        <h1 className="d d-xxl">4<span className="o">0</span>4</h1>
        <p className="lead muted" style={{ marginTop: 24 }}>This page wandered off the trail. Let&apos;s get you back to the roar.</p>
        <TLink href="/" className="btn" style={{ marginTop: 20 }}>Back home <span className="dot"><Arrow /></span></TLink>
      </div>
    </section>
  );
}
