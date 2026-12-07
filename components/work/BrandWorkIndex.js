"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND_WORK, SERVICES } from "./brandWorkData";
import "./BrandWorkIndex.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["all", "performance", "creative", "social"];
const count = (f) =>
  f === "all" ? BRAND_WORK.length : BRAND_WORK.filter((b) => b.services.includes(f)).length;

export default function BrandWorkIndex() {
  const ref = useRef(null);
  const [filter, setFilter] = useState("all");

  // Section head reveals once on scroll.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".bwi-word, .bwi-fade", { opacity: 1, y: 0, yPercent: 0 });
        return;
      }
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 78%" } });
      tl.fromTo(".bwi-word", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: "power4.out" });
      tl.fromTo(".bwi-fade", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" }, "-=0.7");
    }, ref);
    return () => ctx.revert();
  }, []);

  // Cards stagger in on first view and again whenever the filter changes.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".bwi-card", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".bwi-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.035,
          ease: "power3.out",
          scrollTrigger: { trigger: ".bwi-grid", start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [filter]);

  const shown = filter === "all" ? BRAND_WORK : BRAND_WORK.filter((b) => b.services.includes(filter));

  const words = [
    { t: "The", em: false },
    { t: "work,", em: false },
    { t: "brand", em: true },
    { t: "by", em: true },
    { t: "brand.", em: true },
  ];

  return (
    <section ref={ref} className="bwi" aria-labelledby="bwi-title">
      <div className="bwi-inner">
        <header className="bwi-head">
          <div className="bwi-head-l">
            <span className="bwi-label bwi-fade">— Brands we&rsquo;ve worked on</span>
            <h2 className="bwi-heading" id="bwi-title">
              {words.map((w, i) => (
                <span key={`${w.t}-${i}`} className="bwi-word-wrap">
                  <span className={`bwi-word ${w.em ? "is-em" : ""}`}>{w.t}</span>
                </span>
              ))}
            </h2>
          </div>
          <p className="bwi-lede bwi-fade">
            Performance marketing, creative for commerce and social media — what
            we did for each brand and the result on file. Every figure is as
            reported to the client; open any brand for the full case.
          </p>
        </header>

        <div className="bwi-filters bwi-fade" role="group" aria-label="Filter brands by service">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`bwi-filter ${filter === f ? "is-active" : ""}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All brands" : SERVICES[f]}
              <span className="bwi-filter-n">{count(f)}</span>
            </button>
          ))}
        </div>

        <ul className="bwi-grid">
          {shown.map((b) => (
            <li key={b.name} className={`bwi-card ${b.services.length > 1 ? "is-multi" : ""}`}>
              <div className="bwi-card-top">
                <ul className="bwi-tags" aria-label="Services">
                  {b.services.map((s) => (
                    <li key={s} className={`bwi-tag is-${s}`}>
                      {(b.tags && b.tags[s]) || SERVICES[s]}
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="bwi-name">{b.name}</h3>
              <p className="bwi-about">{b.category || b.about}</p>

              <dl className="bwi-proofs">
                {b.proofs.map((p, i) => (
                  <div key={`${p.service}-${i}`} className="bwi-proof">
                    <dt>{(b.tags && b.tags[p.service]) || SERVICES[p.service]}</dt>
                    <dd>
                      {p.n ? <strong className="ticker-num">{p.n}</strong> : null}
                      {p.n ? " " : null}
                      {p.l}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="bwi-links">
                {b.links.map((l) => (
                  <a key={l.service} className="bwi-link" href={l.href}>
                    {b.links.length > 1
                      ? `${(b.tags && b.tags[l.service]) || SERVICES[l.service]} file`
                      : "Open the file"}
                    <span aria-hidden="true"> →</span>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
