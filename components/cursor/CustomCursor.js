"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./CustomCursor.scss";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState("");
  const [variant, setVariant] = useState("default");

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    // The cursor is hidden at <=1024px (CSS) and pointless on touch screens,
    // so don't run its per-frame loop there at all.
    if (!window.matchMedia("(min-width: 1025px) and (hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    const speed = 0.22;

    const xSet = gsap.quickSetter(dot, "x", "px");
    const ySet = gsap.quickSetter(dot, "y", "px");
    const rxSet = gsap.quickSetter(ring, "x", "px");
    const rySet = gsap.quickSetter(ring, "y", "px");

    const move = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      xSet(mouse.x);
      ySet(mouse.y);
    };

    const tick = () => {
      const dx = mouse.x - pos.x;
      const dy = mouse.y - pos.y;
      // Ring has caught up with the pointer — skip the style write until the
      // mouse moves again instead of touching the DOM every frame.
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return;
      pos.x += dx * speed;
      pos.y += dy * speed;
      rxSet(pos.x);
      rySet(pos.y);
    };
    gsap.ticker.add(tick);
    window.addEventListener("mousemove", move, { passive: true });

    const hoverables = document.querySelectorAll("[data-cursor]");
    const listeners = [];
    hoverables.forEach((el) => {
      const enter = () => {
        const v = el.getAttribute("data-cursor") || "hover";
        const l = el.getAttribute("data-cursor-label") || "";
        setVariant(v);
        setLabel(l);
      };
      const leave = () => {
        setVariant("default");
        setLabel("");
      };
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      listeners.push({ el, enter, leave });
    });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("mousemove", move);
      listeners.forEach(({ el, enter, leave }) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className={`cursor-dot cursor-${variant}`} />
      <div ref={ringRef} className={`cursor-ring cursor-${variant}`}>
        {label && <span className="cursor-label">{label}</span>}
      </div>
    </>
  );
}
