/* Story blocks for the case study (decision 0105): the meeting loop before and after, the experiment I'd run on
   the approval step, and what I'd do differently. A plan, not a result: Groundwork has no users yet. */

import { BASE } from "@/lib/base";
import { Demo } from "./Demo";


/* Decision 0146: the meeting loop as Morning Crate and Firstword tell it on the portfolio: two cards side by side,
   each step a line icon in a ring, joined by a dotted line. Before in grey, After in rose on a light pink card. */
const ICON: Record<string, string> = {
  tabs: "M3 6h18v13H3zM3 9.5h18M7 6V4h5v2M13 6V4h5v2",
  paper: "M6 3h9l3 3v15H6zM15 3v3h3M9 10h6M9 13.5h6M9 17h4",
  type: "M3 8h18v10H3zM6.5 11.5h1M9.5 11.5h1M12.5 11.5h1M15.5 11.5h1M8 15h8",
  slip: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5v5l3 2M3.5 3.5l17 17",
  stale: "M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4M16.5 15.5l2.5 2.5",
  distrust: "M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6zM15.5 15.5l5 5M20.5 15.5l-5 5",
  brief: "M6 3h12v18H6zM9 7.5h6M9 11h6M9 14.5h4M18.5 2.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z",
  talk: "M4 5h12v8H8l-4 3zM10 15v1h6l4 3v-9h-2",
  approve: "M5 4h14v16H5zM8.5 12.5l2.5 2.5 4.5-5",
  tasks: "M9 6h11M9 12h11M9 18h11M4 5.5l1 1 2-2M4 11.5l1 1 2-2M4 17.5l1 1 2-2",
};
const BEFORE: [string, string][] = [["Prep from five tabs", "tabs"], ["Take notes on paper", "paper"], ["Type the call in later", "type"], ["A promise slips", "slip"], ["The record goes stale", "stale"], ["AI built on it can’t be trusted", "distrust"]];
const AFTER: [string, string][] = [["Read the brief", "brief"], ["Talk", "talk"], ["Approve the drafted log", "approve"], ["Follow ups go straight to your to-do list", "tasks"]];

function Steps({ items, after = false }: { items: [string, string][]; after?: boolean }) {
  return (
    <ol className="mt-6">
      {items.map(([s, k], i) => (
        <li key={s} className="relative pb-6 last:pb-0">
          {i < items.length - 1 ? <span aria-hidden="true" className={`absolute bottom-[4px] left-[19px] top-[46px] border-l-[2.5px] border-dotted ${after ? "border-accent/45" : "border-[var(--line-strong)]/50"}`} /> : null}
          <span className="flex items-center gap-3.5">
            <span aria-hidden="true" className={`grid h-10 w-10 flex-none place-items-center rounded-full ${after ? "border-[1.5px] border-accent/55 text-accent" : "border-[1.5px] border-[var(--line-strong)]/70 text-ink-2"}`}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[k]} /></svg>
            </span>
            <span className={`text-[17px] leading-snug ${after ? "font-medium text-ink" : "text-ink-2"}`}>{s}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

const word = "relative inline-block px-1 text-[1.6rem] font-medium leading-none tracking-tight";

/** The meeting loop, before and after. */
export function LoopBeforeAfter() {
  return (
    <section aria-labelledby="loop-h" className="border-t border-[var(--rule)] py-14 lg:py-16">
      <h2 id="loop-h" className="max-w-[40ch] text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">
        Take the typing out of the week
      </h2>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">
        The AI drafts, the person approves, and the record is current by the end of the call.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="card-lift rounded-2xl bg-surface p-5 sm:p-6">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={word}><span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[45%] -rotate-1 rounded-sm bg-[var(--surface-2)]" /><span className="relative">Before</span></span>
            <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-ink-2">The record is a chore</span>
          </p>
          <Steps items={BEFORE} />
        </div>
        <div className="card-lift rounded-2xl bg-[color-mix(in_srgb,var(--accent)_6%,var(--surface))] p-5 sm:p-6">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={word}><span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[45%] -rotate-1 rounded-sm bg-[color-mix(in_srgb,var(--accent)_18%,transparent)]" /><span className="relative">After</span></span>
            <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-ink-2">The record is a by product</span>
          </p>
          <Steps items={AFTER} after />
        </div>
      </div>
    </section>
  );
}

/** A small log card for the experiment: line by line, or the meeting at once. */
function MiniLog({ v }: { v: "lines" | "meeting" }) {
  const lines = ["Fernhill will renew all 40 stores on Jan 25.", "Price the 12 new stores as a separate expansion.", "Late data refreshes are their main complaint."];
  return (
    <div className="rounded-xl bg-surface p-4 card-lift" aria-hidden="true">
      <p className="text-[12px] font-medium text-ink-2">Fernhill · today’s call · 6 lines drafted</p>
      {v === "lines" ? (
        <ul className="mt-3 space-y-2">
          {lines.map((l) => (
            <li key={l} className="rounded-lg bg-surface-2 px-3 py-2">
              <p className="text-[13px] leading-snug">{l}</p>
              <p className="mt-1.5 flex gap-3 text-[12px] font-medium"><span className="text-accent">Approve</span><span className="text-ink-2">Edit</span><span className="text-ink-2">Dismiss</span></p>
            </li>
          ))}
          <li className="pt-1 text-center text-[12px] text-ink-2">+ 3 more, then Save</li>
        </ul>
      ) : (
        <div className="mt-3 space-y-2">
          <div className="rounded-lg bg-[var(--draft)] px-3 py-2 shadow-[inset_3px_0_0_var(--accent)]">
            <p className="text-[12px] font-medium text-accent">NEEDS A LOOK · LOW CONFIDENCE</p>
            <p className="mt-1 text-[13px] leading-snug">Price the 12 new stores as a separate expansion.</p>
          </div>
          <p className="rounded-lg bg-surface-2 px-3 py-2 text-[13px] leading-snug text-ink-2">5 lines with a source and high confidence</p>
          <p className="rounded-lg bg-accent px-3 py-2 text-center text-[13px] font-medium text-accent-ink">Approve the meeting</p>
        </div>
      )}
    </div>
  );
}

const PLAN: [string, string][] = [
  ["Hypothesis", "Approving a meeting at once logs more meetings the same day, without more mistakes."],
  ["Who sees what", "Split by person, not by meeting."],
  ["Main number", "Meetings with an approved log on the same day."],
  ["Guardrails", "Edits after saving, sources opened, lines flagged later."],
  ["How long", "Four weeks, so each person has enough meetings to compare."],
  ["Decision rule", "Ship B only if same day logs rise and corrections don’t."],
];

/** The test I'd run first: line by line approval, or the meeting at once. It tests the product's own core rule. */
export function ApprovalExperiment() {
  return (
    <section aria-labelledby="ch-08" className="border-t border-[var(--rule)] py-16 lg:py-24">
      <div className="max-w-[60ch]">
        <h2 id="ch-08" className="mt-3 text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">
          Approve every line, or approve the meeting?
        </h2>
        <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-2">
          <p>
            Approving line by line keeps the core rule strict, but it’s work, and work made CRMs go stale.
          </p>
          <p>So the first test questions the rule itself.</p>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {(["lines", "meeting"] as const).map((v) => (
          <figure key={v}>
            <figcaption className="mb-2 flex items-baseline justify-between gap-3">
              <span className="font-medium">{v === "lines" ? "A · One line at a time" : "B · The meeting at once"}</span>
              <span className="text-small text-ink-2">{v === "lines" ? "Today’s design" : "The challenger"}</span>
            </figcaption>
            <p className="mb-3 text-small leading-relaxed text-ink-2">
              {v === "lines"
                ? "You check each drafted line and approve, edit or dismiss it one at a time."
                : "You read the whole meeting’s draft and approve it in a single action."}
            </p>
            <MiniLog v={v} />
          </figure>
        ))}
      </div>
      <dl className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLAN.map(([t, d]) => (
          <div key={t} className="border-t border-[var(--rule)] pt-4">
            <dt className="font-medium">{t}</dt>
            <dd className="mt-1 text-small leading-relaxed text-ink-2">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** What I'd do differently, inside the Next chapter. */
export function NextTime() {
  return (
    <div className="mt-10 border-t border-[var(--rule)] pt-6">
      <p className="text-small font-medium text-ink">What I’d do differently</p>
      <p className="mt-2.5 max-w-3xl text-balance text-[1.15rem] font-medium leading-snug text-ink">
        Talk to account managers first. Real interviews would have tested the core bet sooner.
      </p>
    </div>
  );
}

/* The three visual directions from decision 0010, drawn from their own tokens: two not taken, and why. */
type Dir = { name: string; idea: string; bg: string; surface: string; ink: string; ink2: string; line: string; accent: string; draft: string; style: "margin" | "badge" | "note"; verdict: string; kept?: boolean; dark: { bg: string; surface: string; ink: string; ink2: string; line: string; accent: string; draft: string } };
const DIRS: Dir[] = [
  { name: "Ledger", idea: "Calm and editorial, one deep green", bg: "#f6f4ef", surface: "#fffdf8", ink: "#1d1b16", ink2: "#5b574d", line: "#ddd8cc", accent: "#1f5c4a", draft: "#efeadf", style: "margin", verdict: "Drafts were marked by italics alone, which a screen reader can’t hear and low vision can miss.", dark: { bg: "#171612", surface: "#201e19", ink: "#ece8de", ink2: "#b3ad9f", line: "#36332b", accent: "#6fc2a6", draft: "#2a2720" } },
  { name: "Signal", idea: "Dense and precise, one electric blue", bg: "#f4f5f7", surface: "#ffffff", ink: "#111318", ink2: "#535866", line: "#dde0e6", accent: "#2d5bff", draft: "#eef2ff", style: "badge", verdict: "Chosen: DRAFT is a word, so everyone gets it, and density suits a tool open all day. Its blue later became today’s violet.", kept: true, dark: { bg: "#111318", surface: "#191c23", ink: "#eceef3", ink2: "#a8adba", line: "#2c303a", accent: "#8aa4ff", draft: "#1f2640" } },
  { name: "Margin note", idea: "Warm and human, a clay accent", bg: "#fbf8f3", surface: "#ffffff", ink: "#2a2420", ink2: "#6b5f57", line: "#e7ded3", accent: "#b4532a", draft: "#fdf1d8", style: "note", verdict: "The clay sat too close to the warning colors a risk flag needs, and drafts relied on a tint.", dark: { bg: "#1a1714", surface: "#221e1a", ink: "#efe7df", ink2: "#b9aca1", line: "#3a332c", accent: "#e08a62", draft: "#3a2f1c" } },
];

/* Each direction in the site's theme (Nov 2026, decision 0117): its light palette, or a dark one drawn from the same
   hues, set as CSS variables and picked by .dir-card in globals.css. */
function DirCard({ d }: { d: Dir }) {
  const line = "Fernhill will renew all 40 stores on Jan 25.";
  const vars = Object.fromEntries(
    (["bg", "surface", "ink", "ink2", "line", "accent", "draft"] as const).flatMap((k) => [[`--${k}-l`, d[k]], [`--${k}-d`, d.dark[k]]]),
  ) as React.CSSProperties;
  return (
    <div className="dir-card rounded-xl p-4" style={{ ...vars, background: "var(--d-bg)", color: "var(--d-ink)", border: "1px solid var(--d-line)" }} aria-hidden="true">
      <div className="flex gap-1.5">
        {(["ink", "accent", "draft", "line"] as const).map((c) => (
          <span key={c} className="h-4 w-4 rounded-full" style={{ background: `var(--d-${c})`, border: "1px solid var(--d-line)" }} />
        ))}
      </div>
      <div className="mt-3 rounded-lg p-3" style={{ background: "var(--d-surface)", border: "1px solid var(--d-line)" }}>
        {d.style === "badge" ? (
          <p className="text-[12.5px] leading-snug">
            <span className="mr-1.5 rounded px-1.5 py-0.5 font-mono text-[12px] font-semibold" style={{ background: "var(--d-draft)", color: "var(--d-accent)" }}>DRAFT</span>
            {line}
          </p>
        ) : d.style === "margin" ? (
          <p className="border-l-2 pl-2 text-[12.5px] italic leading-snug" style={{ borderColor: "var(--d-line)", color: "var(--d-ink2)" }}>{line}</p>
        ) : (
          <p className="rounded-md px-2 py-1.5 text-[12.5px] leading-snug" style={{ background: "var(--d-draft)" }}>{line}</p>
        )}
        <p className="mt-2 text-[12px] font-semibold" style={{ color: "var(--d-accent)" }}>Approve</p>
      </div>
    </div>
  );
}

/** Directions I didn't take: the three visual directions side by side, with the reason each was kept or dropped. */
export function DirectionsNotTaken() {
  return (
    <section aria-labelledby="dirs-h" className="border-t border-[var(--rule)] py-14 lg:py-16">
      <h2 id="dirs-h" className="max-w-[40ch] text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">
        Three looks, judged on one question: is a draft still a draft without color?
      </h2>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">
        Only one passed. The others marked drafts with italics or a tint alone.
      </p>
      <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-y-0">
        {DIRS.map((d) => (
          // A subgrid keeps the three cards, names and lines on shared rows, whatever each card's height.
          <li key={d.name} className="grid md:row-span-4 md:grid-rows-subgrid">
            <DirCard d={d} />
            <p className="mt-4 flex items-baseline gap-2.5">
              <span className="text-[17px] font-medium">{d.name}</span>
              <span className={`font-mono text-meta ${d.kept ? "text-accent" : "text-ink-2"}`}>{d.kept ? "KEPT" : "DROPPED"}</span>
            </p>
            <p className="mt-1 text-[15px] leading-snug text-ink">{d.idea}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{d.verdict}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-small">
        <a href={`${BASE}/directions`} className="group inline-flex items-center gap-2 font-medium text-ink">
          <span className="underline underline-offset-4">Directions</span>
          <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
        </a>
      </p>
    </section>
  );
}

/** When the AI is wrong (decision 0107): how sure it is, how a person says it was wrong, and what the team sees. */
export function WhenWrong() {
  const chip = (t: string, on = false) => (
    <span className={`rounded-full border px-2 py-0.5 text-[12px] ${on ? "border-accent bg-accent text-accent-ink" : "border-[var(--rule)] text-ink-2"}`}>{t}</span>
  );
  const CLIPS = [
    { name: "confidence", alt: "Close up on a drafted line in Review: the pointer rests on its confidence, three bars, two filled, reading Confidence medium, check this." },
    { name: "dismiss", alt: "Close up on a drafted line: the pointer dismisses it, picks Out of date from Wrong, Out of date and Wrong source, and Undo stays beside it." },
    { name: "pattern", alt: "A second line is dismissed as Wrong source, then the page scrolls to What people corrected, which counts the reasons and says two corrections trace back to the same call." },
  ];
  const panels: { title: string; body: string; ui: React.ReactNode }[] = [
    {
      title: "It says how sure it is",
      body: "Every AI line carries its confidence. Medium means check this.",
      ui: (
        <div className="rounded-lg bg-surface-2 p-3 card-lift">
          <p className="text-[13px] leading-snug">Price the 12 new stores as a separate expansion.</p>
          <p className="mt-2 font-mono text-[12px] tracking-wide text-ink-2">CONFIDENCE MEDIUM · CHECK THIS</p>
        </div>
      ),
    },
    {
      title: "Saying no takes one tap, and says why",
      body: "Dismiss a line and tap why. Undo is always there.",
      ui: (
        <div className="rounded-lg bg-surface p-3 card-lift">
          <p className="text-[13px] text-ink-2">Dismissed: Late data refreshes are their main complaint.</p>
          <p className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[12px] tracking-wide text-ink-2">SENT TO THE TEAM ·</span>
            {chip("Wrong")}
            {chip("Out of date", true)}
            {chip("Wrong source")}
          </p>
        </div>
      ),
    },
    {
      title: "The team sees the pattern",
      body: "Corrections gather by source, so a bad source gets checked first.",
      ui: (
        <div className="rounded-lg bg-surface p-3 card-lift">
          <p className="flex justify-between font-mono text-[12px] tracking-wide text-ink-2">
            <span>WRONG 1</span>
            <span>OUT OF DATE 2</span>
            <span>SOURCE 1</span>
          </p>
          <p className="mt-2 border-l-2 border-accent pl-2 text-[12.5px] leading-snug">3 corrections trace back to Ticket 4821. Worth checking that source first.</p>
        </div>
      ),
    },
  ];
  return (
    <section aria-labelledby="wrong-h" className="border-t border-[var(--rule)] py-14 lg:py-16">
      <h2 id="wrong-h" className="max-w-[40ch] text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">
        Designed for the moment the AI is wrong
      </h2>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">
        One bad suggestion breeds doubt, so how sure the AI is and how people correct it were designed first.
      </p>
      <ol className="mt-8 grid gap-x-6 gap-y-8 md:grid-cols-3 md:gap-y-0">
        {panels.map((p, i) => (
          <li key={p.title} className="grid content-start gap-y-1 md:row-span-3 md:grid-rows-subgrid md:gap-y-0">
            <p className="text-[1.15rem] font-medium leading-snug">
              <span className="text-ink-2">{i + 1}.</span> {p.title}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
            {/* Decision 0155: each point shows its interaction, a short clip that zooms in on it and back out. */}
            <div className="mt-3">
              <Demo name={`wrong-${CLIPS[i].name}`} width={1200} height={900} alt={CLIPS[i].alt} />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-small text-ink-2">Try it: dismiss any line or flag an Ask answer in the prototype, then open Review.</p>
    </section>
  );
}
