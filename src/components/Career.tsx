import { certifications, education, roles, site, testimonials } from "../content";
import { ArrowUpRight, LinkedIn } from "../lib/icons";
import "./Career.css";

export function Career() {
  return (
    <section className="section" id="career" aria-labelledby="career-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="career-title" className="h-section reveal-lines">
            <span className="line-mask">
              <span>Career.</span>
            </span>
          </h2>
          <div className="reveal">
            <p className="lede">Enterprise AI by day, with a research habit I picked up at university and kept.</p>
            <a className="chip li-chip" href={site.links.linkedinExperience} target="_blank" rel="noreferrer">
              <LinkedIn /> LinkedIn <ArrowUpRight />
            </a>
          </div>
        </div>

        <ol className="roles">
          {roles.map((r, i) => (
            <li key={r.title + r.when} className="role reveal" style={{ ["--d" as string]: `${i * 50}ms` }}>
              <div className="role-when mono">
                <span>{r.when}</span>
                <span className="muted">{r.where}</span>
              </div>
              <div className="role-main">
                <h3 className="role-title">
                  <span>{r.title}</span>
                  <span className="role-org">
                    {r.orgUrl ? (
                      <a className="link" href={r.orgUrl} target="_blank" rel="noreferrer">
                        {r.org}
                      </a>
                    ) : (
                      r.org
                    )}
                  </span>
                </h3>
                <ul className="role-points">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {r.awards && (
                  <ul className="role-badges" aria-label="Awards">
                    {r.awards.map((b) => (
                      <li key={b.name + b.when} className={`badge${b.name === "Passion Award" ? " is-passion" : ""}`}>
                        <svg viewBox="0 0 16 16" aria-hidden>
                          <path d="M8 1.5 9.9 5.4l4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6Z" />
                        </svg>
                        {b.name}
                        <span className="badge-when mono">{b.when}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="edu-grid">
          <div className="edu reveal">
            <h3 className="h-3">Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.school} className="edu-item">
                  <div className="edu-top">
                    <span className="edu-school">{e.school}</span>
                    <span className="edu-score tnum">{e.score}</span>
                  </div>
                  <p className="muted">{e.degree}</p>
                  <p className="mono muted">
                    {e.when} · {e.where}
                  </p>
                  {e.notes.map((n) => (
                    <p key={n} className="edu-note">
                      {n}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </div>

          <div className="certs reveal" style={{ ["--d" as string]: "80ms" }}>
            <h3 className="h-3">Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.name}>
                  <a href={site.links.linkedinCerts} target="_blank" rel="noreferrer" className="cert">
                    <span>{c.name}</span>
                    <span className="mono muted">{c.year}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {site.showTestimonials && (
          <div className="quotes">
            <h3 className="h-3 reveal">In Other People’s Words</h3>
            <ul>
              {testimonials.map((t, i) => (
                <li key={t.who} className="quote reveal" style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <blockquote>“{t.quote}”</blockquote>
                  <p>
                    <strong>{t.who}</strong>
                    <span className="muted"> · {t.role}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
