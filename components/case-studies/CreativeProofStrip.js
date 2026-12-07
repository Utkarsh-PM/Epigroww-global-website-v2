import { CREATIVE_CASES } from "./creativeCommerceData";
import "./CreativeProofStrip.scss";

// Compact, server-rendered proof band for service pages. Reads the same
// creative-for-commerce data as /case-studies, so a figure can never drift
// between pages. Each card deep-links to that brand's open file.
export default function CreativeProofStrip({
  label = "— Proof, from the creative files",
  heading = "Creative that earned its spend.",
  ids = [],
}) {
  const cases = ids
    .map((id) => CREATIVE_CASES.find((c) => c.id === id))
    .filter(Boolean);

  if (!cases.length) return null;

  return (
    <section className="cps" aria-label="Creative for commerce results">
      <div className="cps-inner">
        <div className="cps-head">
          <span className="cps-label">{label}</span>
          <h2 className="cps-heading">{heading}</h2>
          <a className="cps-all" href="/case-studies#creative-for-commerce">
            All twelve brand files <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="cps-list">
          {cases.map((c) => (
            <li key={c.id}>
              <a className="cps-card" href={`/case-studies#${c.id}`}>
                <span className="cps-brand">{c.brand}</span>
                <span className="cps-line">{c.line}</span>
                <dl className="cps-figs">
                  {c.results.slice(0, 2).map((r) => (
                    <div key={r.k} className="cps-fig">
                      <dt>{r.k}</dt>
                      <dd className="ticker-num">{r.v}</dd>
                    </div>
                  ))}
                </dl>
                <span className="cps-open" aria-hidden="true">
                  Open file →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
