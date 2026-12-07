"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCORECARD, SCORECARD_READ, FATIGUE } from "../case-studies/creativeCommerceData";
import "./CreativeScorecard.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

// Bar widths are derived from the two published figures only — the longer
// value of each pair fills the track, the other is drawn to scale.
const ctrMax = Math.max(parseFloat(FATIGUE.before.ctr), parseFloat(FATIGUE.after.ctr));
const cpaNum = (v) => parseFloat(String(v).replace(/[^\d.]/g, ""));
const cpaMax = Math.max(cpaNum(FATIGUE.before.cpa), cpaNum(FATIGUE.after.cpa));
const pct = (v, max) => `${Math.round((v / max) * 100)}%`;

export default function CreativeScorecard() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".sc-fade, .sc-tr, .sc-bar-fill", { opacity: 1, y: 0, scaleX: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 76%" },
      });
      tl.fromTo(
        ".sc-fade",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" }
      );
      tl.fromTo(
        ".sc-tr",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
        "-=0.5"
      );

      gsap.fromTo(
        ".sc-bar-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sc-compare", start: "top 82%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const frames = [
    { key: "before", tag: "Before", data: FATIGUE.before },
    { key: "after", tag: "After", data: FATIGUE.after },
  ];

  return (
    <section ref={ref} className="sc" aria-labelledby="sc-title">
      <div className="sc-inner">
        <header className="sc-head">
          <span className="sc-label sc-fade">— Cross-brand scorecard</span>
          <h2 className="sc-heading sc-fade" id="sc-title">
            UGC vs static <em>vs video vs AI.</em>
          </h2>
        </header>

        <div className="sc-table-wrap sc-fade">
          <table className="sc-table">
            <thead>
              <tr>
                <th scope="col" className="is-key">Format</th>
                <th scope="col">What it wins at</th>
                <th scope="col">Watch out for</th>
              </tr>
            </thead>
            <tbody>
              {SCORECARD.map((r) => (
                <tr key={r.format} className="sc-tr">
                  <th scope="row">{r.format}</th>
                  <td data-label="What it wins at">{r.wins}</td>
                  <td data-label="Watch out for">{r.watch}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="sc-read">
            <span>Read</span> {SCORECARD_READ}
          </p>
        </div>

        <div className="sc-fatigue">
          <div className="sc-defs">
            <span className="sc-label sc-fade">— Creative diversity &amp; fatigue</span>
            <h3 className="sc-sub sc-fade">
              Diversity <em>&amp; fatigue.</em>
            </h3>
            <dl className="sc-def-list">
              <div className="sc-def sc-fade">
                <dt>Creative diversity — definition</dt>
                <dd>{FATIGUE.diversity}</dd>
              </div>
              <div className="sc-def sc-fade">
                <dt>Creative fatigue — definition</dt>
                <dd>{FATIGUE.fatigue}</dd>
              </div>
              <div className="sc-def sc-fade">
                <dt>What we track</dt>
                <dd>
                  <ul className="sc-track">
                    {FATIGUE.track.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          <div className="sc-compare sc-fade" aria-label="Live example from the accounts">
            <span className="sc-compare-lab">Live example from the accounts</span>
            {frames.map((f) => (
              <div key={f.key} className={`sc-frame is-${f.key}`}>
                <div className="sc-frame-top">
                  <span className="sc-frame-tag">{f.tag}</span>
                  <span className="sc-frame-name">{f.data.label}</span>
                </div>
                <div className="sc-meter">
                  <span className="sc-meter-k">CTR</span>
                  <span className="sc-bar">
                    <span
                      className="sc-bar-fill"
                      style={{ width: pct(parseFloat(f.data.ctr), ctrMax) }}
                    />
                  </span>
                  <span className="sc-meter-v ticker-num">{f.data.ctr}</span>
                </div>
                <div className="sc-meter">
                  <span className="sc-meter-k">CPA</span>
                  <span className="sc-bar">
                    <span
                      className="sc-bar-fill is-cost"
                      style={{ width: pct(cpaNum(f.data.cpa), cpaMax) }}
                    />
                  </span>
                  <span className="sc-meter-v ticker-num">{f.data.cpa}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
