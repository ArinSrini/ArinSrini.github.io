import { stack, type StackItem } from "../content";
import { logos } from "../lib/logos";
import "./Marquee.css";

function Item({ item }: { item: StackItem }) {
  return (
    <li className="mq-item">
      <span className="mq-icons">
        {item.logos.map((k) => {
          const l = logos[k];
          return (
            <svg
              key={k}
              className={`mq-icon${l.invertInDark ? " inv-dark" : ""}${l.liftInDark ? " lift-dark" : ""}`}
              viewBox={`0 0 ${l.w} ${l.h}`}
              aria-hidden
              dangerouslySetInnerHTML={{ __html: l.body }}
            />
          );
        })}
      </span>
      <span>{item.name}</span>
    </li>
  );
}

export function Marquee() {
  return (
    <section className="mq" aria-labelledby="mq-title">
      <div className="wrap mq-head">
        <h2 id="mq-title" className="mq-title">
          Tools I Work With
        </h2>
        <p className="muted mq-sub">From notebooks to production, front end to back end.</p>
      </div>
      <div className="mq-rows">
        {stack.map((r, i) => (
          <div className={`mq-row${i % 2 ? " is-rev" : ""}`} key={i}>
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="mq-track"
                aria-hidden={copy === 1 || undefined}
                style={{ ["--dur" as string]: `${r.row.length * 3.2}s` }}
              >
                {r.row.map((it) => (
                  <Item key={it.name} item={it} />
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
