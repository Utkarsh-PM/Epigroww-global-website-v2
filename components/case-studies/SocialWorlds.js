"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SOCIAL_BRANDS, SOCIAL_INTRO } from "./socialPortfolioData";
import "./SocialWorlds.scss";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

// Typographic brand plate. Echoes each brand's palette from the portfolio
// deck — it is a styled name, not a reproduction of the brand's logo file.
function BrandTile({ tile }) {
  return (
    <div className={`sw-tile is-${tile.variant}`} aria-hidden="true">
      {tile.variant === "freed" ? (
        <span className="sw-tile-star">
          <span className="sw-tile-mark">{tile.mark}</span>
        </span>
      ) : tile.variant === "gourmax" ? (
        <>
          <span className="sw-tile-badge">G</span>
          <span className="sw-tile-mark">{tile.mark}</span>
        </>
      ) : (
        <span className="sw-tile-mark">
          {tile.mark}
          {tile.dot ? <span className="sw-tile-dot">{tile.dot}</span> : null}
        </span>
      )}
      {tile.sub ? <span className="sw-tile-sub">{tile.sub}</span> : null}
    </div>
  );
}

export default function SocialWorlds() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".sw-word, .sw-fade, .sw-card", { opacity: 1, y: 0, yPercent: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      tl.fromTo(
        ".sw-word",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.05, stagger: 0.06, ease: "power4.out" }
      );
      tl.fromTo(
        ".sw-fade",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: "power3.out" },
        "-=0.75"
      );

      gsap.utils.toArray(".sw-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const words = [
    { t: "One", em: false },
    { t: "partner.", em: false },
    { t: "Ten", em: true },
    { t: "distinct", em: true },
    { t: "brand", em: true },
    { t: "worlds.", em: true },
  ];

  return (
    <section ref={ref} className="sw" id="social-media" aria-labelledby="sw-title">
      <div className="sw-lines" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="sw-inner">
        <header className="sw-head">
          <div className="sw-head-l">
            <span className="sw-label sw-fade">— Social media portfolio · 2026</span>
            <h2 className="sw-heading" id="sw-title">
              {words.map((w, i) => (
                <span key={`${w.t}-${i}`} className="sw-word-wrap">
                  <span className={`sw-word ${w.em ? "is-em" : ""}`}>{w.t}</span>
                </span>
              ))}
            </h2>
            <p className="sw-lede sw-fade">{SOCIAL_INTRO.body}</p>
          </div>

          <aside className="sw-totals sw-fade" aria-label="Portfolio totals">
            <span className="sw-totals-n">{SOCIAL_INTRO.totals.brands}</span>
            <span className="sw-totals-k">Brands</span>
            <span className="sw-totals-sub">{SOCIAL_INTRO.totals.accounts} accounts</span>
            <span className="sw-totals-rule" aria-hidden="true" />
            <p className="sw-totals-line">
              <em>{SOCIAL_INTRO.totals.line}</em> {SOCIAL_INTRO.totals.lineRest}
            </p>
          </aside>
        </header>

        <ol className="sw-pillars">
          {SOCIAL_INTRO.pillars.map((p) => (
            <li key={p.num} className="sw-pillar sw-fade">
              <span className="sw-pillar-num">{p.num}</span>
              <div>
                <h3 className="sw-pillar-title">{p.title}</h3>
                <p className="sw-pillar-body">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="sw-grid">
          {SOCIAL_BRANDS.map((b) => (
            <article key={b.num} className="sw-card">
              <div className="sw-card-top">
                <BrandTile tile={b.tile} />
                <div className="sw-card-id">
                  <span className="sw-card-meta">
                    Client {b.num} · {b.category}
                  </span>
                  <h3 className="sw-card-name">{b.name}</h3>
                  <ul className="sw-handles" aria-label={`${b.name} Instagram handles`}>
                    {b.handles.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sw-card-body">
                <span className="sw-card-lab">Brand snapshot</span>
                <p className="sw-card-snap">{b.snapshot}</p>

                <span className="sw-card-lab">{b.lensLabel}</span>
                <ol className="sw-lens">
                  {b.lens.map((l, li) => (
                    <li key={l}>
                      <span className="sw-lens-num">{String(li + 1).padStart(2, "0")}</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ol>

                {b.stats ? (
                  <div className="sw-stats">
                    {b.stats.map((s) => (
                      <div key={s.l} className="sw-stat">
                        <span className="sw-stat-n ticker-num">{s.n}</span>
                        <span className="sw-stat-l">{s.l}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="sw-close sw-fade">
          <p className="sw-close-line">
            Let&rsquo;s make your <em>next story matter.</em>
          </p>
          <a className="sw-close-link" href="/contact">
            Talk social with us <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
