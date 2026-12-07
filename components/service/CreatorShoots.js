"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MICRO_STEPS,
  CREATOR_WHY,
  SHOOTS,
  REFERENCE_POLICY,
} from "../case-studies/creativeCommerceData";
import "./CreatorShoots.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function CreatorShoots() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".crs-fade, .crs-step", { opacity: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 76%" },
      });
      tl.fromTo(
        ".crs-fade",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" }
      );
      tl.fromTo(
        ".crs-step",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.09, ease: "power3.out" },
        "-=0.5"
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="crs" aria-labelledby="crs-title">
      <div className="crs-inner">
        <header className="crs-head">
          <span className="crs-label crs-fade">— Micro-influencer partnership ads</span>
          <h2 className="crs-heading crs-fade" id="crs-title">
            Small creators, <em>system output.</em>
          </h2>
        </header>

        <ol className="crs-steps">
          {MICRO_STEPS.map((s, i) => (
            <li key={s.num} className="crs-step">
              <span className="crs-step-num">{s.num}</span>
              <h3 className="crs-step-title">{s.title}</h3>
              <p className="crs-step-body">{s.body}</p>
              {i === MICRO_STEPS.length - 1 ? (
                <span className="crs-step-loop" aria-hidden="true">↻</span>
              ) : null}
            </li>
          ))}
        </ol>

        <p className="crs-why crs-fade">
          <span>Why it matters</span> {CREATOR_WHY}
        </p>

        <div className="crs-shoots">
          <div className="crs-shoots-copy">
            <span className="crs-label crs-fade">— Production-led campaigns</span>
            <h3 className="crs-sub crs-fade">
              In-house <em>shoots.</em>
            </h3>
            <ul className="crs-points">
              {SHOOTS.points.map((p) => (
                <li key={p.title} className="crs-fade">
                  <strong>{p.title}</strong> {p.body}
                </li>
              ))}
            </ul>
          </div>

          <aside className="crs-output crs-fade" aria-label="Production output">
            <span className="crs-output-lab">Production output</span>
            <span className="crs-output-n ticker-num">{SHOOTS.output.n}</span>
            <span className="crs-output-l">{SHOOTS.output.l}</span>
            <p className="crs-policy">
              <strong>Policy —</strong> {REFERENCE_POLICY}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
