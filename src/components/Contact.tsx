import { beamVariant } from "../lib/accent";
import { useState } from "react";
import { BorderBeam } from "border-beam";
import { Liquid } from "liquid-gooey";
import { ThinkingOrb } from "thinking-orbs";
import { site } from "../content";
import { asset, useReducedMotion, useTheme } from "../lib/hooks";
import { ArrowUpRight, BrandSvg, Check, Copy, FileText, LinkedIn, Plus } from "../lib/icons";
import "./Contact.css";

// five bubbles fanned over a semicircle above the button
const fan = (i: number, n: number, r = 96) => {
  const a = Math.PI - (i / (n - 1)) * Math.PI;
  return { x: Math.round(Math.cos(a) * r), y: Math.round(-Math.sin(a) * r) };
};
const elsewhere = [
  { label: "LinkedIn", href: site.links.linkedin, icon: <LinkedIn /> },
  { label: "GitHub", href: site.links.github, icon: <BrandSvg slug="github" /> },
  { label: "X", href: site.links.x, icon: <BrandSvg slug="x" /> },
  { label: "Google Scholar", href: site.links.scholar, icon: <BrandSvg slug="googlescholar" /> },
  { label: "Resume", href: asset(site.resume), icon: <FileText /> },
].map((l, i, all) => ({ ...l, ...fan(i, all.length) }));

function Elsewhere() {
  const [open, setOpen] = useState(false);
  return (
    <div className="elsewhere">
      <Liquid fill="var(--text)" blur={7} contrast={20} className="goo" style={{ width: 280, height: 164 }}>
        {elsewhere.map((l, i) => (
          <Liquid.Item
            key={l.label}
            className="goo-slot"
            x={open ? l.x : 0}
            y={open ? l.y : 0}
            transition="bouncy"
            delay={open ? i * 45 : (elsewhere.length - i) * 30}
          >
            <a
              className={`goo-btn goo-item${open ? " is-open" : ""}`}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              aria-label={l.label}
              title={l.label}
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
            >
              {l.icon}
            </a>
          </Liquid.Item>
        ))}
        <Liquid.Item className="goo-slot">
          <button
            className={`goo-btn goo-main${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-label={open ? "Hide profiles" : "Show my profiles"}
            onClick={() => setOpen((o) => !o)}
          >
            <Plus />
          </button>
        </Liquid.Item>
      </Liquid>
      <span className="elsewhere-label muted">{open ? "Pick One" : "Elsewhere"}</span>
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const theme = useTheme();
  const reduced = useReducedMotion();

  const errors = {
    name: form.name.trim() ? "" : "Tell me who you are.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "" : "I’ll need an email to reply to.",
    message: form.message.trim().length >= 10 ? "" : "A sentence or two, at least.",
  };
  const valid = !errors.name && !errors.email && !errors.message;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${site.email}`;
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!valid) return;
    if (!site.formspreeId) {
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${form.name}`)}&body=${body}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTouched({});
    } catch {
      setStatus("error");
    }
  };

  const field = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    "aria-invalid": touched[k] && !!errors[k],
    "aria-describedby": `err-${k}`,
  });

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title" className="h-display reveal-lines contact-title">
            <span className="line-mask" style={{ ["--i" as string]: 0 }}>
              <span>Exploring AI</span>
            </span>
            <span className="line-mask" style={{ ["--i" as string]: 1 }}>
              <span>Together.</span>
            </span>
            <span className="line-mask" style={{ ["--i" as string]: 2 }}>
              <span>Let’s Connect.</span>
            </span>
          </h2>
          <p className="lede reveal">
            Open to conversations about AI systems, research, and new ideas.
            <br />
            I usually reply within a day or two.
          </p>
          <div className="contact-row reveal">
            <button className="email" onClick={copy} aria-live="polite">
              <span className="email-text">{site.email}</span>
              <span className="email-icon" aria-hidden>
                {copied ? <Check /> : <Copy />}
              </span>
              <span className="email-hint mono">{copied ? "Copied" : "Copy"}</span>
            </button>
            <Elsewhere />
          </div>
        </div>

        <BorderBeam
          size="line"
          colorVariant={beamVariant}
          theme={theme}
          active={status === "sending" && !reduced}
          className="form-beam reveal"
        >
          <form className="form" onSubmit={submit} noValidate aria-busy={status === "sending"}>
            {status === "sent" ? (
              <div className="form-done">
                <span className="done-check">
                  <Check />
                </span>
                <h3 className="h-3">Message Received.</h3>
                <p className="muted">Thank you. I’ll get back to you at the address you left.</p>
                <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <label className="fld">
                  <span>Name</span>
                  <input type="text" autoComplete="name" placeholder="John Doe" {...field("name")} />
                  <em id="err-name" className="fld-err">
                    {touched.name && errors.name}
                  </em>
                </label>
                <label className="fld">
                  <span>Email</span>
                  <input type="email" autoComplete="email" placeholder="john.doe@example.com" {...field("email")} />
                  <em id="err-email" className="fld-err">
                    {touched.email && errors.email}
                  </em>
                </label>
                <label className="fld">
                  <span>Message</span>
                  <textarea rows={5} placeholder="What are you working on?" {...field("message")} />
                  <em id="err-message" className="fld-err">
                    {touched.message && errors.message}
                  </em>
                </label>
                <div className="form-foot">
                  <p className="muted form-note">
                    {status === "error"
                      ? "That didn’t go through. Try again, or email me directly."
                      : site.formspreeId
                        ? "Goes straight to my inbox."
                        : "Opens a draft in your mail app."}
                  </p>
                  <BorderBeam
                    size="pulse-inner"
                    colorVariant={beamVariant}
                    theme={theme}
                    active={valid && status === "idle"}
                    style={{ display: "inline-block", borderRadius: 999 }}
                  >
                    <button className="btn btn-primary send" type="submit" disabled={status === "sending"}>
                      {status === "sending" ? (
                        <>
                          <ThinkingOrb state="connecting" size={20} theme={theme === "dark" ? "light" : "dark"} paused={reduced} />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message <ArrowUpRight />
                        </>
                      )}
                    </button>
                  </BorderBeam>
                </div>
              </>
            )}
          </form>
        </BorderBeam>
      </div>
    </section>
  );
}
