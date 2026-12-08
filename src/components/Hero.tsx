import { useEffect, useMemo, useRef } from "react";
import { clusters, site } from "../content";
import { asset, readAccent, useReducedMotion, useTheme } from "../lib/hooks";
import { ArrowDown, FileText } from "../lib/icons";
import { scrollToId } from "../lib/scroll";
import type { PortraitField } from "../lib/portraitField";
import GradientText from "./GradientText/GradientText";
import "./Hero.css";

export function Hero({ ready }: { ready: boolean }) {
  const plate = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const labels = useRef<HTMLSpanElement[]>([]);
  const field = useRef<PortraitField | null>(null);
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const theme = useTheme();
  const readyRef = useRef(ready);
  // theme is a dependency so the gradient re-reads the palette after a switch
  const accentColors = useMemo(() => {
    const { a, b, c } = readAccent();
    return [a, b, c];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  // Boot the WebGL field (code-split so text paints first)
  useEffect(() => {
    let disposed = false;
    let f: PortraitField | null = null;
    import("../lib/portraitField").then(({ PortraitField }) => {
      if (disposed || !plate.current) return;
      try {
        f = new PortraitField(plate.current, {
          labels: clusters,
          labelEls: labels.current,
          photoEl: photo.current,
          reduced,
          accent: readAccent().a,
        });
      } catch {
        plate.current.classList.add("no-webgl");
        return;
      }
      field.current = f;
      f.load(asset("portrait.png")).then(() => {
        if (readyRef.current) f?.assemble(250);
      });
    });
    return () => {
      disposed = true;
      f?.dispose();
      field.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    readyRef.current = ready;
    if (ready) field.current?.assemble(250);
  }, [ready]);

  useEffect(() => {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    if (accent) field.current?.setAccent(accent);
  }, [theme]);

  return (
    <section className="hero" id="top" ref={section} aria-label="Introduction">
      <div className="hero-grid wrap">
        <div className={`hero-copy${ready ? " is-ready" : ""}`}>
          <h1 className="h-display hero-name">
            <span className="line-mask" style={{ ["--i" as string]: 0 }}>
              <span>Arindham</span>
            </span>
            <span className="line-mask" style={{ ["--i" as string]: 1 }}>
              <span>Srinivasan</span>
            </span>
          </h1>

          <p className="hero-statement">
            Building intelligent systems that turn complex data into{" "}
            <GradientText
              colors={accentColors}
              animationSpeed={8}
              variant="flow"
              glow={theme === "dark" ? 0.4 : 0.15}
            >
              reliable decisions.
            </GradientText>
          </p>

          <dl className="hero-meta">
            <div>
              <dt className="sr-only">Role</dt>
              <dd>
                <span className="live-dot" aria-hidden />
                <span>
                  {site.role} at{" "}
                  <a className="link" href={site.orgUrl} target="_blank" rel="noreferrer">
                    {site.org}
                  </a>
                </span>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="muted">{site.location}</dd>
            </div>
          </dl>

          <div className="hero-cta">
            <a
              className="btn btn-primary"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("work");
              }}
            >
              Selected Work <ArrowDown />
            </a>
            <a className="btn btn-ghost" href={asset(site.resume)} target="_blank" rel="noreferrer">
              <FileText /> Resume
            </a>
          </div>
        </div>

        <div className="hero-plate" ref={plate}>
          {clusters.map((c, i) => (
            <span
              key={c}
              className="cluster-label mono"
              ref={(el) => {
                if (el) labels.current[i] = el;
              }}
            >
              {c}
            </span>
          ))}
          <img className="plate-photo" ref={photo} src={asset("portrait.webp")} alt="" decoding="async" />
        </div>
      </div>
      <span className="sr-only">Portrait of Arindham Srinivasan drawn in particles.</span>
    </section>
  );
}
