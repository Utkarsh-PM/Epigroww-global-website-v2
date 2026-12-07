"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CREATIVE_CASES } from "./creativeCommerceData";
import "./CreativeFiles.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const pad = (n) => String(n).padStart(2, "0");
const TOTAL = pad(CREATIVE_CASES.length);

export default function CreativeFiles() {
  const ref = useRef(null);
  const tabsRef = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".ccf-word, .ccf-fade, .ccf-tab", { opacity: 1, y: 0, yPercent: 0 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      tl.fromTo(
        ".ccf-word",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, stagger: 0.06, ease: "power4.out" }
      );
      tl.fromTo(
        ".ccf-fade",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        "-=0.7"
      );
      tl.fromTo(
        ".ccf-tab",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.035, ease: "power3.out" },
        "-=0.6"
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  // Deep links from other pages (/case-studies#cc-anemone) open that file.
  // The hash names a brand, not an element, so we do the scroll ourselves.
  useEffect(() => {
    let timer;
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      const idx = CREATIVE_CASES.findIndex((c) => c.id === id);
      if (idx < 0) return;
      setActive(idx);
      timer = window.setTimeout(() => {
        const section = document.getElementById("creative-for-commerce");
        if (!section) return;
        const lenis = window.__lenis;
        if (lenis && typeof lenis.scrollTo === "function") {
          lenis.scrollTo(section, { offset: -80 });
        } else {
          section.scrollIntoView({ block: "start" });
        }
      }, 150);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const select = (i, { focus = false, reveal = false } = {}) => {
    setActive(i);
    if (focus && tabsRef.current[i]) tabsRef.current[i].focus();
    // On a stacked (mobile/tablet) layout the panel sits below the index, so
    // a tap would otherwise change content the reader can't see.
    if (reveal && window.matchMedia("(max-width: 1000px)").matches) {
      const panel = document.getElementById("ccf-stage");
      if (!panel) return;
      const lenis = window.__lenis;
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(panel, { offset: -90 });
      } else {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const onKey = (e, i) => {
    const last = CREATIVE_CASES.length - 1;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    select(next, { focus: true });
  };

  const heading = [
    { t: "Twelve", em: false },
    { t: "brand", em: false },
    { t: "files.", em: false },
    { t: "One", em: true },
    { t: "production", em: true },
    { t: "brain.", em: true },
  ];

  return (
    <section ref={ref} className="ccf" id="creative-for-commerce" aria-labelledby="ccf-title">
      <div className="ccf-inner">
        <header className="ccf-head">
          <div className="ccf-head-l">
            <span className="ccf-label ccf-fade">— Creative for commerce</span>
            <h2 className="ccf-heading" id="ccf-title">
              {heading.map((w, i) => (
                <span key={`${w.t}-${i}`} className="ccf-word-wrap">
                  <span className={`ccf-word ${w.em ? "is-em" : ""}`}>{w.t}</span>
                </span>
              ))}
            </h2>
          </div>
          <div className="ccf-head-r">
            <p className="ccf-lede ccf-fade">
              UGC, repurposing, static and AI video, built for performance ads.
              Each file below is the brand&rsquo;s creative approach, the formats
              that won and the results as reported to the client. Where the
              brand runs its own ad accounts, we say so.
            </p>
            <a className="ccf-method ccf-fade" href="/brand-solutions#creative-for-commerce">
              How the engine works <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <div className="ccf-body">
          <div
            className="ccf-index"
            role="tablist"
            aria-label="Creative for commerce brand files"
            aria-orientation="vertical"
          >
            {CREATIVE_CASES.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => (tabsRef.current[i] = el)}
                type="button"
                role="tab"
                id={`${c.id}-tab`}
                aria-selected={active === i}
                aria-controls={`${c.id}-panel`}
                tabIndex={active === i ? 0 : -1}
                className={`ccf-tab ${active === i ? "is-active" : ""}`}
                onClick={() => select(i, { reveal: true })}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="ccf-tab-num">{pad(i + 1)}</span>
                <span className="ccf-tab-brand">{c.brand}</span>
                <span className="ccf-tab-head">{c.headline}</span>
              </button>
            ))}
          </div>

          <div className="ccf-stage" id="ccf-stage">
            {CREATIVE_CASES.map((c, i) => (
              <article
                key={c.id}
                id={`${c.id}-panel`}
                role="tabpanel"
                aria-labelledby={`${c.id}-tab`}
                hidden={active !== i}
                className="ccf-panel"
                tabIndex={0}
              >
                <div className="ccf-panel-top">
                  <span className="ccf-panel-count">
                    <span className="ccf-panel-cur">{pad(i + 1)}</span> / {TOTAL}
                  </span>
                  <h3 className="ccf-panel-brand">{c.brand}</h3>
                  <p className="ccf-panel-line">{c.line}</p>
                </div>

                <div className="ccf-panel-grid">
                  <section className="ccf-col">
                    <span className="ccf-col-lab">{c.approachLabel || "Creative approach"}</span>
                    <ul className="ccf-points">
                      {c.approach.map((p) => (
                        <li key={p.title}>
                          <strong>{p.title}</strong> {p.body}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="ccf-col">
                    {c.impact ? (
                      <>
                        <span className="ccf-col-lab">UGC impact</span>
                        <div className="ccf-impact">
                          {c.impact.map((m) => (
                            <div key={m.l} className="ccf-impact-item">
                              <span className="ccf-impact-n ticker-num">{m.n}</span>
                              <span className="ccf-impact-l">{m.l}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="ccf-col-lab">Winning formats</span>
                        <ul className="ccf-points is-tight">
                          {c.formats.map((p) => (
                            <li key={p.title}>
                              <strong>{p.title}</strong> {p.body}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {c.feature ? (
                      <div className="ccf-ticket">
                        <span className="ccf-ticket-lab">
                          {c.feature.label === "Hero video" ? (
                            <span className="ccf-ticket-play" aria-hidden="true">▶</span>
                          ) : null}
                          {c.feature.label}
                        </span>
                        <span className="ccf-ticket-text">{c.feature.text}</span>
                      </div>
                    ) : null}

                    {c.briefLink ? (
                      <a className="ccf-brief-link" href="/brand-solutions#sample-brief">
                        Read the Plix batch brief <span aria-hidden="true">→</span>
                      </a>
                    ) : null}
                  </section>

                  <section className="ccf-results" aria-label={`${c.brand} results`}>
                    <span className="ccf-results-tag">Results</span>
                    <dl className="ccf-results-list">
                      {c.results.map((r) => (
                        <div key={r.k} className="ccf-result">
                          <dt>{r.k}</dt>
                          <dd>{r.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
