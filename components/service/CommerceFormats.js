"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FORMATS, PROCESS, LOOP } from "../case-studies/creativeCommerceData";
import "./CommerceFormats.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function CommerceFormats() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".cf-word, .cf-fade, .cf-format, .cf-step, .cf-loop", {
          opacity: 1,
          y: 0,
          yPercent: 0,
          scaleX: 1,
        });
        return;
      }

      const head = gsap.timeline({
        scrollTrigger: { trigger: ".cf-head", start: "top 80%" },
      });
      head.fromTo(
        ".cf-word",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, stagger: 0.05, ease: "power4.out" }
      );
      head.fromTo(
        ".cf-fade",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        "-=0.7"
      );

      gsap.fromTo(
        ".cf-format",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: ".cf-formats", start: "top 82%" },
        }
      );

      // The process reads left-to-right like a conveyor: the rail draws,
      // then each station lands in order, then the loop closes it.
      const flow = gsap.timeline({
        scrollTrigger: { trigger: ".cf-flow", start: "top 80%" },
      });
      flow.fromTo(
        ".cf-rail",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "power3.inOut" }
      );
      flow.fromTo(
        ".cf-step",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" },
        "-=0.8"
      );
      flow.fromTo(
        ".cf-loop",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "-=0.3"
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const words = [
    { t: "One", em: false },
    { t: "production", em: false },
    { t: "brain,", em: false },
    { t: "four", em: true },
    { t: "output", em: true },
    { t: "formats.", em: true },
  ];

  return (
    <section ref={ref} className="cf" id="creative-for-commerce" aria-labelledby="cf-title">
      <div className="cf-inner">
        <header className="cf-head">
          <span className="cf-label cf-fade">— Creative for commerce · Our approach</span>
          <h2 className="cf-heading" id="cf-title">
            {words.map((w, i) => (
              <span key={`${w.t}-${i}`} className="cf-word-wrap">
                <span className={`cf-word ${w.em ? "is-em" : ""}`}>{w.t}</span>
              </span>
            ))}
          </h2>
          <p className="cf-lede cf-fade">
            UGC, repurposing, static and AI video. Every brief gets routed to the
            format — or combination — most likely to win.
          </p>
        </header>

        <ol className="cf-formats">
          {FORMATS.map((f) => (
            <li key={f.num} className="cf-format">
              <span className="cf-format-num">{f.num}</span>
              <h3 className="cf-format-title">{f.title}</h3>
              <p className="cf-format-body">{f.body}</p>
            </li>
          ))}
        </ol>

        <div className="cf-flow">
          <div className="cf-flow-head">
            <span className="cf-label">— The process</span>
            <h3 className="cf-flow-title">
              How work <em>moves.</em>
            </h3>
          </div>

          <div className="cf-steps-wrap">
            <span className="cf-rail" aria-hidden="true" />
            <ol className="cf-steps">
              {PROCESS.map((s, i) => (
                <li key={s.num} className="cf-step">
                  <span className="cf-step-top">
                    <span className="cf-step-num">{s.num}</span>
                    <span
                      className={`cf-step-node ${i === PROCESS.length - 1 ? "is-loop" : ""}`}
                      aria-hidden="true"
                    >
                      {i === PROCESS.length - 1 ? "↻" : "→"}
                    </span>
                  </span>
                  <h4 className="cf-step-title">{s.title}</h4>
                  <p className="cf-step-body">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <p className="cf-loop">
            <span className="cf-loop-k">The loop</span>
            <span className="cf-loop-flow">{LOOP.flow}</span>
            <span className="cf-loop-body">{LOOP.body}</span>
            <span className="cf-loop-cycle">
              Cycle time per batch: <strong>{LOOP.cycle}</strong>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
