"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const reduceQuery = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(reduceQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** Counts from 0 to `to` over `ms` each time `run` changes, or shows `to` at once when motion is reduced. */
function useCount(to: number, run: number, still: boolean, ms = 1100) {
  const [n, setN] = useState(still ? to : 0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = still ? 1 : Math.min(1, (t - start) / ms);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, run, still, ms]);
  return n;
}

const BEATS = [
  {
    tab: "A seller's week",
    n: 40,
    text: "of a seller's time goes to selling.",
    src: "Salesforce State of Sales 2026, survey of 4,050 sales pros",
  },
  {
    tab: "Typing up the call",
    n: 68,
    text: "of sellers say note taking and data entry take the most time.",
    src: "Salesforce State of Sales, via Attention (secondary)",
  },
  {
    tab: "Trusting the record",
    n: 76,
    text: "of CRM users say less than half their CRM data is accurate.",
    src: "Validity 2025 survey, via Cirrus Insight (secondary)",
  },
] as const;

const BEAT_MS = 5600;

function Week() {
  return (
    <div>
      <div className="grid max-w-[24rem] grid-cols-10 gap-1">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className={`pr-rise h-7 rounded-md ${i < 4 ? "bg-data" : "border border-[var(--line-strong)] bg-surface-2"}`}
            style={{ animationDelay: `${i * 90}ms` }}
          />
        ))}
      </div>
      <div className="mt-2 grid max-w-[24rem] grid-cols-10 gap-1 font-mono text-meta text-ink-2">
        <span className="col-span-4 border-t border-ink pt-1.5">SELLING</span>
        <span className="col-span-6 border-t border-[var(--line-strong)] pt-1.5">LOGGING, ADMIN, INTERNAL MEETINGS</span>
      </div>
    </div>
  );
}

/** Ten blocks filled to a share, like the seller's week, for the two survey findings (decision 0150). */
function Blocks({ pct, a, b }: { pct: number; a: string; b: string }) {
  const full = Math.floor(pct / 10);
  const part = pct % 10;
  const split = Math.round(pct / 10);
  return (
    <div>
      <div className="grid max-w-[24rem] grid-cols-10 gap-1">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="pr-rise relative h-7 overflow-hidden rounded-md border border-[var(--line-strong)] bg-surface-2"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {i < full || (i === full && part) ? (
              <span className="absolute inset-y-0 left-0 bg-data" style={{ width: i < full ? "100%" : `${part * 10}%` }} />
            ) : null}
          </span>
        ))}
      </div>
      <div className="mt-2 grid max-w-[24rem] grid-cols-10 gap-1 font-mono text-meta text-ink-2">
        <span className="border-t border-ink pt-1.5" style={{ gridColumn: `span ${split}` }}>{a}</span>
        <span className="border-t border-[var(--line-strong)] pt-1.5" style={{ gridColumn: `span ${10 - split}` }}>{b}</span>
      </div>
    </div>
  );
}

function Typing({ run, still }: { run: number; still: boolean }) {
  const min = useCount(18, run, still, 2600);
  const fields = [
    ["Next step", "Send a fix date for the refreshes by Friday"],
    ["Notes", "Lena left; Nora now owns the account. Usage down since Oct 20"],
    ["Stage", "Renewal · at risk"],
  ];
  return (
    <div className="border-t border-[var(--rule)] pt-3">
      <div className="flex items-center justify-between font-mono text-meta text-ink-2">
        <span>LOG A CALL · FERNHILL OUTFITTERS</span>
        <span className="tabular-nums text-ink">{min} MIN</span>
      </div>
      <dl className="mt-3 space-y-2.5">
        {fields.map(([k, v], i) => (
          <div key={k} className="grid grid-cols-[6rem_1fr] items-baseline gap-3 text-small">
            <dt className="text-ink-2">{k}</dt>
            <dd className="min-w-0 truncate border-b border-[var(--line)] pb-1">
              <span className="pr-type inline-block max-w-full" style={{ animationDelay: `${300 + i * 1300}ms` }}>
                {v}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Stale() {
  const rows = [
    ["Fernhill Outfitters", "94 days ago", true],
    ["Brightwater Grocers", "2 days ago", false],
    ["Harbor Lane Books", "120 days ago", true],
    ["Juniper & Co", "47 days ago", true],
    ["Cedar Row Hardware", "73 days ago", true],
  ] as const;
  return (
    <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-small">
      {rows.map(([name, when, stale], i) => (
        <li key={name} className="flex items-center justify-between gap-3 py-1">
          <span>{name}</span>
          <span className="flex items-center gap-2 font-mono text-meta">
            <span className="text-ink-2">UPDATED {when.toUpperCase()}</span>
            {stale ? (
              <span className="pr-flag font-semibold text-warn" style={{ animationDelay: `${400 + i * 260}ms` }}>
                STALE
              </span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The problem, told as a short loop instead of three big numbers: a seller's
 * week where only 4 of 10 blocks are selling, a call being typed into the CRM
 * while the minutes run, and a list of accounts going stale one by one. Each
 * beat brings its number and source. It moves on by itself every few seconds,
 * can be paused or stepped through, and stays still for reduced motion. The
 * three figures are also written out for screen readers.
 */
export function ProblemReel() {
  const still = useSyncExternalStore(subscribe, () => window.matchMedia(reduceQuery).matches, () => true);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !still;
  const [beat, setBeat] = useState(0);
  const [run, setRun] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const box = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const started = useRef(false);

  // The reel starts when it scrolls into view, from the first beat, instead of having played out unseen below the
  // fold; it waits while off screen (decision 0094).
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting && !started.current) {
          started.current = true;
          setBeat(0);
          setRun((r) => r + 1);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    timer.current = setTimeout(() => {
      setBeat((b) => (b + 1) % BEATS.length);
      setRun((r) => r + 1);
    }, BEAT_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, inView, beat, run]);

  const b = BEATS[beat];
  const n = useCount(b.n, run, still);

  return (
    <figure ref={box} className="relative max-w-[35rem]">
      {/* Pause sits at the reel's top right (Nov 28, 2026). */}
      <button type="button" onClick={() => setChoice(!playing)} className="sig-btn absolute right-0 top-0 z-10 inline-flex min-h-9 items-center gap-2 text-small font-medium">
        <span aria-hidden="true" className="text-[10px]">
          {playing ? "❚❚" : "▶"}
        </span>
        {playing ? "Pause" : "Play"}
      </button>
      <figcaption className="sr-only">
        Three findings, shown in turn: 40% of a seller&apos;s time goes to selling; 68% of sellers say note taking and data entry take the most time;
        76% of CRM users say less than half their CRM data is accurate.
      </figcaption>
      <div>
        <div aria-hidden="true" key={run} className="flex min-h-[24rem] flex-col justify-start sm:min-h-[21rem]">
          {/* The number and its line sit on one bottom edge, even when the line wraps to two. */}
          <p className="flex items-end gap-3">
            <span className="text-[2.75rem] font-medium leading-[0.8] tracking-tight tabular-nums">{n}%</span>
            <span className="max-w-[30ch] pr-20 leading-snug">{b.text}</span>
          </p>
          <div className="mt-6">
            {beat === 0 ? (
              <Week />
            ) : beat === 1 ? (
              <>
                <Blocks pct={68} a="NOTES AND DATA ENTRY TAKE THE MOST TIME" b="OTHER" />
                <div className="mt-5"><Typing run={run} still={still} /></div>
              </>
            ) : (
              <>
                <Blocks pct={76} a="LESS THAN HALF THEIR DATA IS ACCURATE" b="OTHER" />
                <div className="mt-5"><Stale /></div>
              </>
            )}
          </div>
          <p className="mt-4 text-small text-ink-2">{b.src}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {/* Decision 0151: numbered tabs with a hand-drawn highlight, like Morning Crate's flow tabs, in Groundwork's rose. */}
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          {BEATS.map((x, i) => (
            <button
              key={x.tab}
              type="button"
              aria-current={i === beat ? "true" : undefined}
              onClick={() => {
                setBeat(i);
                setRun((r) => r + 1);
              }}
              className={`flex min-h-11 items-baseline gap-2 text-[17px] font-semibold transition-colors ${i === beat ? "text-ink" : "text-ink-2 opacity-70 hover:opacity-100"}`}
            >
              <span className={`text-[14px] ${i === beat ? "text-accent" : ""}`}>{i + 1}</span>
              <span className="relative inline-block px-1">
                {i === beat ? <span aria-hidden="true" className="reel-mark absolute inset-x-0 bottom-0 top-[45%] -rotate-1 rounded-sm" /> : null}
                <span className="relative">{x.tab}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
