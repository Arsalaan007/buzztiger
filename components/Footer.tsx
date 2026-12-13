import TLink from "./TLink";
import { site, services, nav } from "@/lib/data";
import { asset } from "@/lib/asset";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <TLink href="/" className="logo" aria-label="Buzz Tiger home">
              <img src={asset("/img/Logo-white.png")} alt="Buzz Tiger" width={524} height={108} />
            </TLink>
            <p style={{ marginTop: 22, maxWidth: "34ch" }}>
              A Mumbai brand studio for branding, marketing, technical solutions, consultancy and export trading.
            </p>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              {site.address.map((l) => <li key={l}>{l}</li>)}
              <li><a className="link-u" href={site.mapUrl} target="_blank" rel="noopener">Open in Maps</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a className="link-u" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="link-u" href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
              <li>{site.hours}</li>
              <li><a className="link-u" href={site.instagram} target="_blank" rel="noopener">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {services.map((s) => <li key={s.slug}><TLink className="link-u" href={`/services/${s.slug}/`}>{s.name}</TLink></li>)}
            </ul>
          </div>
        </div>
      </div>
      <p className="ftr-big" aria-hidden="true" data-footer-big>BUZZ<span>/</span>TIGER</p>
      <div className="wrap">
        <div className="ftr-bot">
          <span>© {new Date().getFullYear()} Buzz Tiger. All rights reserved.</span>
          <nav style={{ display: "flex", gap: 18, flexWrap: "wrap" }} aria-label="Footer">
            {nav.slice(1).map((n) => <TLink key={n.href} className="link-u" href={n.href}>{n.label}</TLink>)}
          </nav>
          <span>Built and maintained by <a className="link-u" href="https://akwebdevelopers.com" target="_blank" rel="noopener">akwebdevelopers.com</a></span>
        </div>
      </div>
    </footer>
  );
}
