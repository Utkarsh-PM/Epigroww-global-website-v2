"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SAMPLE_BRIEF, STRATEGY, RULE_OF_THUMB } from "../case-studies/creativeCommerceData";
import "./BriefDesk.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function BriefDesk() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".bd-fade, .bd-row, .bd-col", { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".bd-top", start: "top 78%" },
      });
      tl.fromTo(
        ".bd-fade",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" }
      );
      // The brief "prints" row by row — the one moment in this section that
      // moves with intent, because the brief is the product here.
      tl.fromTo(
        ".bd-row",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" },
        "-=0.5"
      );

      gsap.fromTo(
        ".bd-col",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".bd-strategy", start: "top 80%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bd" id="sample-brief" aria-labelledby="bd-title">
      <div className="bd-inner">
        <div className="bd-top">
          <div className="bd-copy">
            <span className="bd-label bd-fade">— Sample brief</span>
            <h2 className="bd-heading bd-fade" id="bd-title">
              The brief, <em>as we write it.</em>
            </h2>

            <span className="bd-sub bd-fade">How we read it</span>
            <ul className="bd-reading">
              {SAMPLE_BRIEF.reading.map((r) => (
                <li key={r.title} className="bd-fade">
                  <strong>{r.title}</strong> {r.body}
                </li>
              ))}
            </ul>
            <p className="bd-foot bd-fade">{SAMPLE_BRIEF.footnote}</p>
          </div>

          <div className="bd-doc-wrap bd-fade">
            <figure className="bd-doc" aria-label="Sample one-page creative brief">
              <div className="bd-doc-bar">
                <span>{SAMPLE_BRIEF.title}</span>
                <span>{SAMPLE_BRIEF.pages}</span>
              </div>
              <dl className="bd-doc-rows">
                {SAMPLE_BRIEF.rows.map((r) => (
                  <div key={r.k} className="bd-row">
                    <dt>{r.k}</dt>
                    <dd>{r.v}</dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
        </div>

        <div className="bd-strategy">
          <div className="bd-strategy-head">
            <span className="bd-label">— Strategy thought process</span>
            <h3 className="bd-strategy-title">
              Angles, tests, <em>scale or kill.</em>
            </h3>
          </div>

          <div className="bd-cols">
            {STRATEGY.map((col) => (
              <section key={col.num} className="bd-col">
                <span className="bd-col-num">{col.num}</span>
                <h4 className="bd-col-title">{col.title}</h4>
                <ul className="bd-col-list">
                  {col.items.map((it) => (
                    <li key={it.title}>
                      <strong>{it.title}</strong> {it.body}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="bd-rule">
            Rule of thumb — <strong>{RULE_OF_THUMB}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
