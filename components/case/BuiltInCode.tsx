/* Built in code (decision 0103): how Groundwork is put together, why this stack, the folder layout and the decisions
   that keep the approval rule, and the tests on that rule. Every claim here can be checked in the repo. */

const REPO = "https://github.com/aaditirokade/crm-rethought";

/* Decision 0149: each stack card carries its version as a chip, tinted from Groundwork's palette
   (periwinkle for the data and build side, rose for what people touch). */
const STACK: { t: string; tag: string; d: string; tone: "peri" | "rose" }[] = [
  { t: "Next.js and React", tag: "next 16 · react 19", d: "Web and phone from one codebase.", tone: "peri" },
  { t: "TypeScript", tag: "strict", d: "A line without sources fails the build.", tone: "peri" },
  { t: "Tailwind CSS", tag: "tailwind 4", d: "Tokens for light and dark, contrast checked.", tone: "rose" },
  { t: "React Aria Components", tag: "react-aria 1.22", d: "Menus, toggles and dialogs get focus, keyboard and ARIA from the toolkit; the design stays ours.", tone: "rose" },
];

/* The repo's shape, disclosed plainly (decision 0158): what sits where. */
const TREE: [string, string][] = [
  ["app/", "the routes: this case study, the working prototype, the mobile app, the wireframes"],
  ["components/case · proto · mobile", "the case study, the prototype and the phone app, kept apart"],
  ["content/", "the sample record and the page copy, as data separate from the components"],
  ["lib/", "small shared helpers: the base path, contrast checks, list parsing"],
  ["decisions/ · prompts/ · research/ · test/", "the trail: every decision, prompt, source and the approval-rule tests"],
];

const CHANGES: { t: string; problem: string; change: string }[] = [
  {
    t: "One gate for everything the AI writes",
    problem: "Every new path to the record was a chance to skip review.",
    change: "One gate for every line, with a test that proves it.",
  },
  {
    t: "Phone and web share one store",
    problem: "Phone and web had to agree.",
    change: "One store and one commit function for both.",
  },
  {
    t: "“Drafted”, but where?",
    problem: "A confirmation pointed to a draft with no way to reach it.",
    change: "Review it now opens the draft, with focus moved there.",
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
          <p>About 8,500 lines of TypeScript, over 100 commits.</p>
        </div>
      </div>

      <h3 className="mt-12 text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">Why this stack</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map((x) => (
          <li key={x.t} className={`stack-card is-${x.tone} card-lift rounded-xl bg-surface p-5 sm:p-6`}>
            <span className="stack-chip font-mono text-[12.5px]">{x.tag}</span>
            <p className="mt-4 text-[17px] font-medium leading-snug">{x.t}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{x.d}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">How the repo is laid out</h3>
      <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
        It is one Next.js app, so the case study, the prototype and the phone app share a codebase. The interactive
        components, like the pipeline menu, the draft card actions and the toggles, are built on{" "}
        <a href="https://react-aria.adobe.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          React Aria Components
        </a>
        , so focus, keyboard and ARIA come from the toolkit and only the look is ours. The sample data lives apart from
        the components, and the decisions, prompts and tests sit in the open beside the code.
      </p>
      <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
        The charts are the exception, drawn by hand in SVG and CSS. A general charting library, such as Recharts, Nivo or
        Chart.js, would have meant generic shapes to fight. The portfolio map, the coverage bars and the trend lines are
        each built to answer one question, so they are drawn from scratch rather than themed into a library’s.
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
        The build has to hold one line: nothing reaches the record without a person. Three decisions keep that true as the
        app grew.
      </p>
      <ol className="mt-6 grid gap-8 lg:grid-cols-3">
        {CHANGES.map((c, i) => (
          <li key={c.t} className="border-t border-[var(--rule)] pt-4">
            <p className="text-[1.15rem] font-medium leading-snug">
              <span className="text-ink-2">{i + 1}.</span> {c.t}
            </p>
            <p className="mt-3 text-small leading-relaxed text-ink-2">
              <span className="font-medium text-ink">Problem. </span>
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
              ["See the store", `${REPO}/blob/main/components/proto/store.ts`],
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
            AI drafted components and tests. I read every change and made every call.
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
