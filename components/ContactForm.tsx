"use client";
import { useState, type FormEvent } from "react";
import { Arrow } from "./Icons";
import { services, site } from "@/lib/data";

/** Static-host friendly: opens the visitor's mail app with the brief filled in.
 *  To post to a form service instead (Formspree, Web3Forms, Hostinger mail script), set ENDPOINT. */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "mail" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const picked = f.getAll("service").join(", ") || "Not sure yet";
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone") || "-"}\nCompany: ${f.get("company") || "-"}\nInterested in: ${picked}\n\n${f.get("message")}`;
    if (ENDPOINT) {
      setState("sending");
      try {
        const r = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: f });
        setState(r.ok ? "done" : "error");
      } catch { setState("error"); }
      return;
    }
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${f.get("company") || f.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setState("mail");
  };

  return (
    <form className="form" onSubmit={submit} data-reveal>
      <div className="full"><h2 className="d d-m" style={{ marginBottom: 4 }}>Have a project?</h2><p className="form-note" style={{ margin: 0 }}>Let&apos;s make something great.</p></div>
      <div className="field"><label htmlFor="f-name">Your name</label><input id="f-name" name="name" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" required autoComplete="email" /></div>
      <div className="field"><label htmlFor="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" /></div>
      <div className="field"><label htmlFor="f-co">Brand or company</label><input id="f-co" name="company" autoComplete="organization" /></div>
      <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: "0.88rem", fontWeight: 600, marginBottom: 8 }}>I&apos;m interested in</legend>
        <div className="chips">
          {services.map((s) => <label key={s.slug}><input type="checkbox" name="service" value={s.name} /><span>{s.name}</span></label>)}
        </div>
      </fieldset>
      <div className="field full"><label htmlFor="f-msg">Tell us about your brand</label><textarea id="f-msg" name="message" required /></div>
      <div className="full" style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <button className="btn dark" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send brief"} <span className="dot"><Arrow /></span></button>
        <span className="form-note">Or write to {site.email}</span>
      </div>
      {state === "done" && <p className="sent" role="status">Thank you! Your brief is with us.</p>}
      {state === "mail" && <p className="sent" role="status">Your email app should open with the brief filled in. If it didn&apos;t, write to <b>{site.email}</b> or call <b>{site.phone}</b>.</p>}
      {state === "error" && <p className="sent" role="alert">Something went wrong sending the form. Please email <b>{site.email}</b> directly.</p>}
    </form>
  );
}
