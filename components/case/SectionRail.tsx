"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A slim rail of dots down the right edge of the case study (Nov 2026), one dot per section.
 * The dot for the section you're reading fills in with the rose accent; hovering or focusing a
 * dot shows the section's name, and clicking it jumps there. It's decoration over the real
 * headings, so it's hidden on narrow screens and for anyone who can't hover, and every dot is a
 * real button with the section name as its label for screen readers and the keyboard.
 */
export type RailSection = { id: string; label: string };

const TOP = "__top__";

export function SectionRail({ sections }: { sections: RailSection[] }) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? TOP);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const line = window.scrollY + 140; // the reading line, a little below the top
        let current = sections[0]?.id ?? TOP;
        for (const s of sections) {
          const el = document.getElementById(s.id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= line) current = s.id;
        }
        // At the very top, light the first dot; at the very bottom, the last.
        if (window.scrollY < 120) current = sections[0]?.id ?? TOP;
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
          current = sections[sections.length - 1]?.id ?? current;
        setActive(current);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  const go = (id: string) => {
    const behavior: ScrollBehavior = reduce.current ? "auto" : "smooth";
    if (id === TOP) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 104; // clear the fixed nav
    window.scrollTo({ top: Math.max(0, top), behavior });
  };

  return (
    <nav aria-label="Jump to a section" className="section-rail">
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className="rail-dot"
              aria-current={active === s.id ? "true" : undefined}
              aria-label={s.label}
              onClick={() => go(s.id)}
            >
              <span className="rail-tip" aria-hidden="true">
                {s.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
