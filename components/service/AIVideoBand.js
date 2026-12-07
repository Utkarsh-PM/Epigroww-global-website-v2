"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FORMATS,
  SCORECARD,
  PROCESS,
  SAMPLE_BRIEF,
  CREATIVE_CASES,
} from "../case-studies/creativeCommerceData";
import "./AIVideoBand.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

// Everything below is read from the Creative for Commerce data, so the AI
// page can never say something the brand files don't.
const AI_FORMAT = FORMATS.find((f) => f.title === "AI video");
const AI_SCORE = SCORECARD.find((r) => r.format === "AI video");
const PRODUCTION = PROCESS.find((p) => p.title === "Production");
const byId = (id) => CREATIVE_CASES.find((c) => c.id === id);
const point = (c, title) => c.approach.find((p) => p.title === title) || c.formats.find((p) => p.title === title);

const boheco = byId("cc-boheco");
const beardo = byId("cc-beardo");
const split = SAMPLE_BRIEF.rows.find((r) => r.k === "Format split");
const objective = SAMPLE_BRIEF.rows.find((r) => r.k === "Objective");

const IN_USE = [
  {
    brand: boheco.brand,
    line: point(boheco, "Objective achieved.").body,
    fig: point(boheco, "Volume:").body,
    href: `/case-studies#${boheco.id}`,
  },
  {
    brand: beardo.brand,
    line: point(beardo, "Format mix.").body,
    fig: point(beardo, "Volume engine.").body,
    href: `/case-studies#${beardo.id}`,
  },
  {
    brand: "Plix",
    line: `Batch 04 brief — ${objective.v}.`,
    fig: `Format split: ${split.v}.`,
    href: "/brand-solutions#sample-brief",
  },
];

export default function AIVideoBand() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".aiv-fade, .aiv-use", { opacity: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 76%" } });
      tl.fromTo(".aiv-fade", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" });
      tl.fromTo(".aiv-use", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, "-=0.5");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="aiv" aria-labelledby="aiv-title">
      <div className="aiv-inner">
        <div className="aiv-lead">
          <span className="aiv-label aiv-fade">— AI video · in production for brands</span>
          <h2 className="aiv-heading aiv-fade" id="aiv-title">
            Extend the winners. <em>Skip the reshoot.</em>
          </h2>
          <p className="aiv-lede aiv-fade">{AI_FORMAT.body}</p>

          <dl className="aiv-score aiv-fade">
            <div>
              <dt>Wins at</dt>
              <dd>{AI_SCORE.wins}</dd>
            </div>
            <div>
              <dt>Watch out for</dt>
              <dd>{AI_SCORE.watch}</dd>
            </div>
          </dl>

          <p className="aiv-pipeline aiv-fade">
            <span>Pipeline</span> {PRODUCTION.body}
          </p>
        </div>

        <div className="aiv-uses">
          <span className="aiv-uses-lab aiv-fade">Where it&rsquo;s running</span>
          <ul className="aiv-use-list">
            {IN_USE.map((u) => (
              <li key={u.brand} className="aiv-use">
                <a href={u.href} className="aiv-use-link">
                  <span className="aiv-use-brand">{u.brand}</span>
                  <span className="aiv-use-line">{u.line}</span>
                  <span className="aiv-use-fig">{u.fig}</span>
                  <span className="aiv-use-open" aria-hidden="true">Open file →</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
