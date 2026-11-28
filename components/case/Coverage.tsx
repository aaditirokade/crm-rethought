"use client";

import { useEffect, useRef, useState } from "react";

/**
 * How many of the 13 AI sales products we read do each of the six things Groundwork plans to do
 * (research/competitive-analysis.md, as of Nov 6, 2026). One ordinal scale in one hue:
 * dark = yes, light = partly, fill = no mention found. Every segment carries its number.
 */
const ROWS: { label: string; yes: number; partly: number; none: number; ours?: boolean }[] = [
  { label: "Call log into the CRM", yes: 9, partly: 3, none: 1 },
  { label: "Brief before a meeting", yes: 7, partly: 3, none: 3 },
  { label: "Deal risk with a reason", yes: 4, partly: 8, none: 1 },
  { label: "What changed since last time", yes: 2, partly: 5, none: 6 },
  { label: "Person approves first", yes: 3, partly: 3, none: 7 },
  { label: "Source on each AI line", yes: 0, partly: 5, none: 8 },
];
const TOTAL = 13;
/** Which products make up each segment, from the capability matrix in research/competitive-analysis.md (decision 0153). */
const NAMES: Record<string, { yes: string[]; partly: string[]; none: string[] }> = {
  "Brief before a meeting": { yes: ["Salesforce Agentforce Sales", "Attio", "Gong", "Granola", "Sybill", "Sentra", "Lightfield"], partly: ["HubSpot Breeze", "Day.ai", "AskElephant"], none: ["Clari", "Rox", "Momentum"] },
  "Call log into the CRM": { yes: ["Salesforce Agentforce Sales", "Attio", "Clari", "Day.ai", "Granola", "Sybill", "Lightfield", "AskElephant", "Momentum"], partly: ["HubSpot Breeze", "Gong", "Rox"], none: ["Sentra"] },
  "Deal risk with a reason": { yes: ["Gong", "Sybill", "Sentra", "Lightfield"], partly: ["Salesforce Agentforce Sales", "HubSpot Breeze", "Attio", "Clari", "Day.ai", "AskElephant", "Rox", "Momentum"], none: ["Granola"] },
  "Source on each AI line": { yes: [], partly: ["Day.ai", "Granola", "Sybill", "Sentra", "Lightfield"], none: ["Salesforce Agentforce Sales", "HubSpot Breeze", "Attio", "Gong", "Clari", "AskElephant", "Rox", "Momentum"] },
  "Person approves first": { yes: ["Salesforce Agentforce Sales", "HubSpot Breeze", "Granola"], partly: ["Day.ai", "Lightfield", "AskElephant"], none: ["Attio", "Gong", "Clari", "Sybill", "Sentra", "Rox", "Momentum"] },
  "What changed since last time": { yes: ["Sybill", "Sentra"], partly: ["Gong", "Clari", "Day.ai", "Granola", "AskElephant"], none: ["Salesforce Agentforce Sales", "HubSpot Breeze", "Attio", "Lightfield", "Rox", "Momentum"] },
};
const KIND = { yes: "Yes", partly: "Partly", none: "No mention found" } as const;


export function Coverage() {
  // The bars fill from left to right, one after another, the first time the chart scrolls into view (decision 0095).
  const box = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  // The segment being pointed at or focused, and where its tooltip sits inside the figure.
  const [tip, setTip] = useState<{ row: string; k: "yes" | "partly" | "none"; x: number; y: number } | null>(null);
  const show = (row: string, k: "yes" | "partly" | "none", el: HTMLElement) => {
    const f = box.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (f) setTip({ row, k, x: r.left - f.left + r.width / 2, y: r.top - f.top });
  };
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={box} className={`cov-anim relative max-w-[32rem] ${on ? "is-on" : ""}`}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-meta tracking-wide text-ink-2" aria-hidden="true">
        <span className="flex items-center gap-1.5">
          <span className="cov-key cov-yes" /> YES
        </span>
        <span className="flex items-center gap-1.5">
          <span className="cov-key cov-partly" /> PARTLY
        </span>
        <span className="flex items-center gap-1.5">
          <span className="cov-key cov-none" /> NO MENTION FOUND
        </span>
      </div>
      <ol className="mt-4 space-y-3" aria-hidden="true">
        {ROWS.map((r, i) => (
          <li key={r.label} style={{ "--cov-i": i } as React.CSSProperties}>
            <p className="flex justify-between gap-3 text-small">
              <span className="font-medium">{r.label}</span>
              <span className="font-mono text-meta text-ink-2">{r.yes} OF {TOTAL} YES</span>
            </p>
            <div className="cov-bar mt-1.5">
              {(["yes", "partly", "none"] as const).map((k) =>
                r[k] ? (
                  <span
                    key={k}
                    className={`cov-seg cov-${k}`}
                    style={{ flexGrow: r[k] }}
                    onMouseEnter={(e) => show(r.label, k, e.currentTarget)}
                    onMouseLeave={() => setTip(null)}
                  >
                    {r[k]}
                  </span>
                ) : null,
              )}
            </div>
          </li>
        ))}
      </ol>
      {tip ? (
        <div
          role="tooltip"
          className="cov-tip pointer-events-none absolute z-20 w-[17rem] -translate-x-1/2 -translate-y-full rounded-lg px-3 py-2.5 text-small leading-snug"
          style={{ left: `clamp(8.5rem, ${tip.x}px, calc(100% - 8.5rem))`, top: tip.y - 8 }}
        >
          <p className="font-mono text-meta tracking-wide opacity-80">
            {tip.row.toUpperCase()} · {KIND[tip.k].toUpperCase()} · {NAMES[tip.row][tip.k].length} OF {TOTAL}
          </p>
          <p className="mt-1">{NAMES[tip.row][tip.k].join(", ")}</p>
        </div>
      ) : null}
      <div className="sr-only">
      <table>
        <caption>How many of 13 AI sales products do each thing, from their public pages</caption>
        <thead>
          <tr>
            <th scope="col">Capability</th>
            <th scope="col">Yes</th>
            <th scope="col">Partly</th>
            <th scope="col">No mention found</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.yes}{r.yes ? `: ${NAMES[r.label].yes.join(", ")}` : ""}</td>
              <td>{r.partly}{r.partly ? `: ${NAMES[r.label].partly.join(", ")}` : ""}</td>
              <td>{r.none}{r.none ? `: ${NAMES[r.label].none.join(", ")}` : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <figcaption className="mt-5 text-small text-ink-2">
        Thirteen products that put AI around the meeting, read from their public pages on Nov 6, 2026. Not hands on trials.
      </figcaption>
    </figure>
  );
}
