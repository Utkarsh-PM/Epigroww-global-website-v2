"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

if (typeof window !== "undefined" && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Mobile browsers fire `resize` every time the address bar shows/hides
    // mid-scroll. Each one used to trigger a full ScrollTrigger.refresh(),
    // which re-measures every trigger and reads as a jump/flicker. Height-only
    // changes on touch devices are now ignored; real width changes still refresh.
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Native scrolling on touch devices — smoothing touch input adds latency
    // and fights momentum scrolling. Lenis only smooths wheel/trackpad input.
    const lenis = new Lenis({
      // `lerp` drives the smoothing (a `duration` setting is ignored when lerp
      // is set). 0.1 is Lenis's own default: still silky, but it follows the
      // wheel closely enough that the page never feels like it lags behind.
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      // We drive Lenis from GSAP's ticker below — one rAF loop, not two.
      autoRaf: false,
    });
    lenisRef.current = lenis;
    // Expose for the route-change handler so it can hard-reset the smooth
    // scroll position when the user navigates to a new page.
    window.__lenis = lenis;

    // Belt-and-braces refresh-to-top: the boot script already disables
    // `history.scrollRestoration`, but if the browser still nudges the page
    // (Safari, bf-cache, lazy images) we re-pin to the top once Lenis is alive.
    lenis.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => lenis.scrollTo(0, { immediate: true }));

    lenis.on("scroll", ScrollTrigger.update);
    const tickerFn = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // A ScrollTrigger.refresh() re-measures every trigger on the page. Doing
    // that while the page is moving is what produced the mid-scroll jump /
    // flicker, so refreshes are debounced and deferred until scrolling is idle.
    let refreshTimer = 0;
    const refresh = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    const scheduleRefresh = (delay = 250) => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(function run() {
        if (lenis.isScrolling) {
          refreshTimer = window.setTimeout(run, 200);
          return;
        }
        refresh();
      }, delay);
    };

    // Refresh once the page is fully loaded (images/iframes settle)
    if (document.readyState === "complete") {
      scheduleRefresh(0);
    } else {
      window.addEventListener("load", () => scheduleRefresh(0), { once: true });
    }

    // Refresh once webfonts finish loading — prevents stale measurements
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => scheduleRefresh(0)).catch(() => {});
    }

    // Window resizes are already handled by ScrollTrigger's own auto-refresh
    // and Lenis's autoResize, so there is no extra resize listener here (it
    // used to cause a second, redundant refresh on every resize).

    // Refresh whenever the document height changes (deferred images, sections
    // mounting, font swaps). This guards against the "blank space at the
    // bottom" issue — now debounced and scroll-idle aware.
    let lastHeight = document.documentElement.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - lastHeight) > 4) {
        lastHeight = h;
        scheduleRefresh();
      }
    });
    ro.observe(document.body);

    return () => {
      window.clearTimeout(refreshTimer);
      ro.disconnect();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) window.__lenis = null;
    };
  }, []);

  return <>{children}</>;
}
