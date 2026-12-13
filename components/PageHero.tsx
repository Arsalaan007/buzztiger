import TLink from "./TLink";

export default function PageHero({ crumb, title, children, aside }: { crumb: { href?: string; label: string }[]; title: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="phero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
          <TLink href="/">Home</TLink>
          {crumb.map((c) => (
            <span key={c.label} style={{ display: "contents" }}>
              <span aria-hidden="true">/</span>
              {c.href ? <TLink href={c.href}>{c.label}</TLink> : <span style={{ color: "#fff" }}>{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="d" data-split="hero">{title}</h1>
        {(children || aside) && (
          <div className="phero-row" data-reveal>
            <div className="lead muted" style={{ margin: 0 }}>{children}</div>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
