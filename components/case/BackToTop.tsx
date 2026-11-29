"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Back to top (Nov 2026): a small round button that appears once you've scrolled past the first
 * screen, sitting just above the light and dark switch in the bottom right. Same size, border and
 * shadow as that button. Scrolls smoothly, or jumps for reduced motion. Hidden until it's needed,
 * and out of the tab order while hidden.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const read = () => {
      raf = 0;
      setShow(window.scrollY > window.innerHeight * 0.6);
    };
    const queue = () => {
      if (!raf) raf = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      className={`totop-fab ${show ? "is-on" : ""}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce.current ? "auto" : "smooth" })}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 15l6-6 6 6" />
      </svg>
    </button>
  );
}
