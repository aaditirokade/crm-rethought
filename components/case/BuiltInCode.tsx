/* Built in code (decision 0103): how Groundwork is put together, why this stack, the folder layout and the decisions
   that keep the approval rule, and the tests on that rule. Every claim here can be checked in the repo. */

const REPO = "https://github.com/aaditirokade/crm-rethought";

/* Decision 0149: each stack card carries its version as a chip, tinted from Groundwork's palette
   (periwinkle for the data and build side, rose for what people touch). */
const STACK: { t: string; tag: string; d: string; tone: "peri" | "rose" }[] = [
  { t: "Next.js and React", tag: "next 16 · react 19", d: "The web app and the phone app from one project.", tone: "peri" },
  { t: "TypeScript", tag: "strict", d: "Catches a line that is missing its source before it ships.", tone: "peri" },
  { t: "Tailwind CSS", tag: "tailwind 4", d: "One set of colours for light and dark, with the contrast checked.", tone: "rose" },
  { t: "React Aria", tag: "react-aria 1.22", d: "Menus, toggles and dialogs get their keyboard and screen reader behaviour from the toolkit; the design stays ours.", tone: "rose" },
];

/* The repo's shape, disclosed plainly (decision 0158): what sits where. */
const TREE: [string, string][] = [
  ["app/", "the pages: this case study, the working prototype, the mobile app, the wireframes"],
  ["components/case · proto · mobile", "the case study, the prototype and the phone app, kept apart"],
  ["content/", "the sample record and the page copy, as data separate from the components"],
  ["lib/", "small shared helpers: the base path, contrast checks, list parsing"],
  ["decisions/ · prompts/ · research/ · test/", "the trail: every decision, prompt, source and the tests for the approval rule"],
];

const CHANGES: { t: string; problem: string; change: string }[] = [
  {
    t: "One gate for everything the AI writes",
    problem: "Every new way to reach the record was a chance to skip the review step.",
    change: "Everything the AI writes lands as a pending line in one place, and only approving it and then saving can move it onto the record. A test runs the app with nothing approved and checks the record stays untouched.",
  },
  {
    t: "The phone and web stay in step",
    problem: "The phone and the web had to show the same record.",
    change: "They read and write the same record, so the phone and the web stay in sync. Approve a line on one and the other updates with it.",
  },
  {
    t: "“Drafted”, but where?",
    problem: "A confirmation said a note was drafted, with no way to get to it.",
    change: "The confirmation now has a “Review it” link that opens the exact draft.",
  },
];

const TESTS = [
  "Saving with nothing approved saves nothing",
  "Approving a log line doesn’t save it; Save does",
  "A record fix saves as soon as it is approved",
  "An edit counts as an approval and keeps the words",
  "A draft from Ask waits in Review until approved",
  "A task from Ask goes to the top of Your tasks, once",
  "A dismissed line can say why, and the team sees it",
  "A flagged Ask answer reaches the team; flagging again takes it back",
];

export function BuiltInCode() {
  return (
    <section aria-labelledby="ch-07" className="border-t border-[var(--rule)] py-16 lg:py-24">
      <div className="max-w-[60ch]">
        <h2 id="ch-07" className="mt-3 text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">
          Built in code, so the rules can be tested, not just shown
        </h2>
        <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-2">
          <p>
            An AI CRM is mostly rules about trust, and they only feel real when you can approve a line and watch the record change.
          </p>
          <p>
            Writing production code isn’t my usual craft. I took on the code side with an AI pair so the rules would actually run,
            reading every change and making the calls myself.
          </p>
        </div>
      </div>

      <h3 className="mt-12 text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">What I built it with</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map((x) => (
          <li key={x.t} className={`stack-card is-${x.tone} card-lift rounded-xl bg-surface p-5 sm:p-6`}>
            <span className="stack-chip font-mono text-[12.5px]">{x.tag}</span>
            <p className="mt-4 text-[17px] font-medium leading-snug">{x.t}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{x.d}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">How it’s organised</h3>
      <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
        It’s all one{" "}
        <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          Next.js
        </a>{" "}
        project, so the case study, the prototype and the phone app share the same code. For the fiddly interactive
        parts, like the pipeline menu and the draft buttons, I leaned on{" "}
        <a href="https://react-aria.adobe.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          React Aria
        </a>
        , a toolkit that handles the keyboard and screen reader behaviour so I could spend my time on the design. The
        sample data sits apart from the screens, and the decisions, prompts and tests are kept in the open beside the
        code.
      </p>
      <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
        The charts are the one thing I built independently rather than reach for a charting library like{" "}
        <a href="https://recharts.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          Recharts
        </a>
        ,{" "}
        <a href="https://nivo.rocks/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          Nivo
        </a>{" "}
        or{" "}
        <a href="https://www.chartjs.org/docs/latest/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          Chart.js
        </a>
        . The portfolio map, the coverage bars and the trend lines are each shaped around one question, so none is a
        standard chart a library hands you. Building them myself let me control exactly how each one looks and reads, and
        keep them consistent with the rest of the case study instead of bending a library to fit.
      </p>
      <dl className="mt-6 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {TREE.map(([path, what]) => (
          <div key={path} className="grid gap-1 py-3 sm:grid-cols-[18rem_1fr] sm:gap-6">
            <dt className="font-mono text-[13px] text-ink">{path}</dt>
            <dd className="text-[15px] leading-relaxed text-ink-2">{what}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-14 text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">Three decisions that keep the rule</h3>
      <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
        The build has to hold one line: nothing reaches the record without a person approving it. Three decisions keep that true as the
        app grew.
      </p>
      <ol className="mt-6 grid gap-8 lg:grid-cols-3">
        {CHANGES.map((c, i) => (
          <li key={c.t} className="border-t border-[var(--rule)] pt-4">
            <p className="text-[1.15rem] font-medium leading-snug">
              <span className="text-ink-2">{i + 1}.</span> {c.t}
            </p>
            <p className="mt-3 text-small leading-relaxed text-ink-2">
              <span className="font-medium text-accent">Problem. </span>
              {c.problem}
            </p>
            <p className="mt-2 text-small leading-relaxed text-ink-2">
              <span className="font-medium text-ink">What I changed. </span>
              {c.change}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h3 className="text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">The rules, checked in code</h3>
          <p className="mt-3 text-small leading-relaxed text-ink-2">
            Nothing saves without you, and tests prove it.
          </p>
          {/* The code is public (Nov 2026, decision 0106): the store and its tests, one click from the claims above. */}
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-small font-medium">
            {[
              ["See the tests", `${REPO}/blob/main/test/store.test.ts`],
              ["See the rules in code", `${REPO}/blob/main/components/proto/store.ts`],
              ["All the code", REPO],
            ].map(([t, href]) => (
              <a key={t} href={href} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                {t}
                <span className="sr-only"> (opens GitHub in a new tab)</span>
              </a>
            ))}
          </p>
          <h3 className="mt-8 text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">Working with AI</h3>
          <p className="mt-3 text-small leading-relaxed text-ink-2">
            The AI drafted the screens and the tests. I read every change, tried it, and made the call on what stayed.
          </p>
        </div>
        <ul className="card-lift space-y-2 rounded-lg bg-surface-2 p-5 font-mono text-[13px] leading-relaxed text-ink-2 lg:col-span-7">
          {TESTS.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden="true">✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
