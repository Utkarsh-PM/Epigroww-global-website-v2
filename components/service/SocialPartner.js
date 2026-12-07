"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SOCIAL_BRANDS, SOCIAL_INTRO } from "../case-studies/socialPortfolioData";
import "./SocialPartner.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function SocialPartner() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".sp-word, .sp-fade, .sp-brand", { opacity: 1, y: 0, yPercent: 0 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      tl.fromTo(
        ".sp-word",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, stagger: 0.06, ease: "power4.out" }
      );
      tl.fromTo(
        ".sp-fade",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        "-=0.7"
      );
      tl.fromTo(
        ".sp-brand",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power3.out" },
        "-=0.5"
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const words = [
    { t: "Built", em: false },
    { t: "for", em: false },
    { t: "brands", em: false },
    { t: "with", em: false },
    { t: "a", em: false },
    { t: "point", em: false },
    { t: "of", em: true },
    { t: "view.", em: true },
  ];

  return (
    <section ref={ref} className="sp" id="social-media" aria-labelledby="sp-title">
      <div className="sp-inner">
        <div className="sp-lead">
          <span className="sp-label sp-fade">— Social media management · The partner</span>
          <h2 className="sp-heading" id="sp-title">
            {words.map((w, i) => (
              <span key={`${w.t}-${i}`} className="sp-word-wrap">
                <span className={`sp-word ${w.em ? "is-em" : ""}`}>{w.t}</span>
              </span>
            ))}
          </h2>
          <p className="sp-lede sp-fade">{SOCIAL_INTRO.body}</p>

          <ol className="sp-pillars">
            {SOCIAL_INTRO.pillars.map((p) => (
              <li key={p.num} className="sp-pillar sp-fade">
                <span className="sp-pillar-num">{p.num}</span>
                <div>
                  <h3 className="sp-pillar-title">{p.title}</h3>
                  <p className="sp-pillar-body">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="sp-roster sp-fade" aria-label="Social media clients">
          <div className="sp-roster-head">
            <span className="sp-roster-n">{SOCIAL_INTRO.totals.brands}</span>
            <span className="sp-roster-k">
              Brands
              <span>{SOCIAL_INTRO.totals.accounts} accounts</span>
            </span>
          </div>
          <ol className="sp-roster-list">
            {SOCIAL_BRANDS.map((b) => (
              <li key={b.num} className="sp-brand">
                <span className="sp-brand-num">{b.num}</span>
                <span className="sp-brand-name">{b.name}</span>
                <span className="sp-brand-cat">{b.category}</span>
              </li>
            ))}
          </ol>
          <p className="sp-roster-line">
            <em>{SOCIAL_INTRO.totals.line}</em> {SOCIAL_INTRO.totals.lineRest}
          </p>
          <a className="sp-roster-link" href="/case-studies#social-media">
            See all ten brand worlds <span aria-hidden="true">→</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
