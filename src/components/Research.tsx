import { publications, questions, site } from "../content";
import { ArrowUpRight, BrandSvg } from "../lib/icons";
import "./Research.css";

function Authors({ text }: { text: string }) {
  const parts = text.split(/(Srinivasan Arindham)/);
  return (
    <>
      {parts.map((p, i) => (p === "Srinivasan Arindham" ? <strong key={i}>{p}</strong> : <span key={i}>{p}</span>))}
    </>
  );
}

export function Research() {
  return (
    <section className="section" id="research" aria-labelledby="research-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="research-title" className="h-section reveal-lines">
            <span className="line-mask">
              <span>Research.</span>
            </span>
          </h2>
          <div className="reveal">
            <p className="lede">
              Across optimization, recommendation and autonomous systems, the same lesson held: a result is only as
              trustworthy as the conditions it was measured under.
            </p>
            <a className="chip scholar" href={site.links.scholar} target="_blank" rel="noreferrer">
              <BrandSvg slug="googlescholar" /> Google Scholar <ArrowUpRight />
            </a>
          </div>
        </div>

        <ol className="pubs">
          {publications.map((p, i) => (
            <li key={p.title} className="pub reveal" style={{ ["--d" as string]: `${i * 60}ms` }}>
              <div className="pub-meta mono">
                <span>{p.year}</span>
                <span className="muted">{p.venue}</span>
                <span className="pub-role">{p.role}</span>
              </div>
              <div className="pub-main">
                <h3 className="pub-title">
                  {p.links[0] ? (
                    <a href={p.links[0].href} target="_blank" rel="noreferrer" className="link">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>
                <p className="pub-authors muted">
                  <Authors text={p.authors} />
                </p>
                <p className="pub-finding">{p.summary}</p>
                {p.links.length > 0 && (
                  <div className="pub-links">
                    {p.links.map((l) => (
                      <a key={l.label} className="chip" href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="questions" id="questions">
          <div className="q-head reveal">
            <h3 className="h-3">Questions I Keep Coming Back To</h3>
            <p className="muted">
              Building agent systems over enterprise data showed me how they fail: fluent answers built on evidence that
              was incomplete, with nothing to say so. These are the questions I want to answer properly.
            </p>
          </div>
          <ol className="q-list">
            {questions.map((q, i) => (
              <li key={q.tag} className="q reveal" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="q-tag mono">{q.tag}</span>
                <p>{q.q}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
