import type { Metadata } from "next";
import Link from "next/link";
import { Coverage } from "@/components/case/Coverage";
import { Demo } from "@/components/case/Demo";
import { ScrollSteps, type Step } from "@/components/case/ScrollSteps";
import { KeyGoal, Part } from "@/components/case/Part";
import { DataViz } from "@/components/case/DataViz";
import { ProblemReel } from "@/components/case/ProblemReel";
import { ThemeButton } from "@/components/case/ThemeButton";
import { BASE } from "@/lib/base";
import { AskAnatomy } from "@/components/case/AskAnatomy";
import { SiteNav } from "@/components/case/SiteNav";
import { SectionRail } from "@/components/case/SectionRail";
import { BackToTop } from "@/components/case/BackToTop";
import { BuiltInCode } from "@/components/case/BuiltInCode";
import { ApprovalExperiment, DirectionsNotTaken, LoopBeforeAfter, NextTime, WhenWrong } from "@/components/case/Story";

export const metadata: Metadata = {
  title: "Groundwork · CRM, rethought",
  description:
    "Groundwork, a concept case study by Aaditi Rokade: a CRM for account teams where AI does the groundwork, shows a source for every line, and a person approves before anything reaches the record.",
};

const REPO = "https://github.com/aaditirokade/crm-rethought";

function Links({ big = false, center = false, compact = false }: { big?: boolean; center?: boolean; compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center ${compact ? "gap-x-5 gap-y-2" : "gap-x-7 gap-y-4"} ${center ? "justify-center" : ""}`}>
      <Link
        href="/prototype"
        className={`group inline-flex items-center gap-2 rounded-full bg-accent font-medium text-accent-ink transition-transform hover:brightness-110 active:scale-[0.98] ${
          big ? "px-7 py-4 text-body" : compact ? "whitespace-nowrap px-4 py-1 text-small" : "px-5 py-3 text-small"
        }`}
      >
        Web Prototype
        <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </Link>
      <Link href="/mobile" className={`group inline-flex items-center gap-2 whitespace-nowrap font-medium ${compact ? "" : "min-h-11"} ${big ? "text-body" : "text-small"}`}>
        <span className="underline underline-offset-4">Mobile app</span>
        <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}

function Chapter({
  n,
  kicker,
  title,
  children,
  visual,
  flip = false,
  top = false,
  narrow = false,
  last = false,
}: {
  n: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
  visual: React.ReactNode;
  flip?: boolean;
  /** Top align the text and the visual instead of centering them. */
  top?: boolean;
  /** A small visual: it takes 5 columns and the text moves up beside it. */
  narrow?: boolean;
  /** The last chapter in its part: no bottom padding, since the next part brings its own space. */
  last?: boolean;
}) {
  return (
    <section aria-labelledby={`ch-${n}`} className={`border-t border-[var(--rule)] ${last ? "pt-16 lg:pt-24" : "py-16 lg:py-24"}`}>
      <div className={`grid gap-10 lg:grid-cols-12 lg:gap-16 ${top ? "items-start" : "items-center"}`}>
        <div className={`${narrow ? "lg:col-span-7" : "lg:col-span-5"} ${flip ? "lg:order-2" : ""}`}>
          <h2 id={`ch-${n}`} className={`${top ? "" : "mt-3 "}text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]`}>
            {title}
          </h2>
          <div className="mt-5 max-w-[60ch] space-y-4 text-[17px] leading-relaxed text-ink-2">{children}</div>
        </div>
        <div className={`min-w-0 ${narrow ? "lg:col-span-5" : "lg:col-span-7"} ${flip ? "lg:order-1" : ""}`}>{visual}</div>
      </div>
    </section>
  );
}

const SWATCHES = [
  { name: "Page", light: "#f9f8fc", dark: "#11111c" },
  { name: "Mist", light: "#ece9f5", dark: "#24243a" },
  { name: "Ink", light: "#1e2140", dark: "#eceefa" },
  { name: "Rose: AI, actions", light: "#b03c77", dark: "#f394c4" },
  { name: "Draft wash", light: "#f0f2fd", dark: "#1f2140" },
  { name: "Charts", light: "#6576d4", dark: "#8f9cf0" },
];


const WALKTHROUGH: Step[] = [
  {
    title: "Approve drafts where they sit",
    body: "AI writes drafts with a source. Approve, edit or dismiss in place.",
    video: "review",
    width: 1520,
    height: 960,
    alt: "Review: a person opens the source behind a drafted line, today’s call at 12:05, and the quote shows in place; they approve the line, then approve an opportunity Spotted by AI, which saves to the record at once.",
  },
  {
    title: "Say the list you want",
    body: "Type what you want. It shows how it understood you, as chips you can remove.",
    video: "lists",
    width: 1520,
    height: 960,
    alt: "Accounts: a person points at Fernhill on the portfolio map and its numbers appear, then picks “quiet for 2 weeks with more than 10 stores” under Lists; the AI shows how it understood it as two filter chips with a reason beside each account, and removing one chip drops that reason.",
  },
];

export default function Home() {
  return (
    <div className="sig case-home min-h-svh">
      {/* The portfolio's own nav, so the way back to aaditirokade.com is always at the top (decision 0052). */}
      <SiteNav />

      <ThemeButton />
      <BackToTop />

      <SectionRail
        sections={[
          { id: "key-goal", label: "Key goal" },
          { id: "context", label: "The context" },
          { id: "challenge", label: "The challenge" },
          { id: "research", label: "Research" },
          { id: "rethinking", label: "Rethinking the journey" },
          { id: "ideation", label: "Ideation" },
          { id: "design", label: "Design" },
          { id: "brand", label: "Brand and art direction" },
          { id: "learnings", label: "Key learnings" },
          { id: "whats-next", label: "What’s next" },
        ]}
      />

      {/* Same container, top padding and type as the Firstword case study, so the nav and title sit
          exactly in place on both (decision 0055). The tabs above the title were removed (decision 0056). */}
      <main id="main" className="mx-auto w-full max-w-6xl px-6 pb-20 pt-28 xl:max-w-7xl">
        <header className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-[14px] leading-5 tracking-wide text-ink-2">AI Integrated CRM · Web first · 2026</p>
            {/* Title and line slide up from behind a clipped edge, as on aaditirokade.com (decision 0041). */}
            <h1 className="cs-title mt-4">
              {/* A descriptive two-line title, like Morning Crate's (decision 0148). */}
              <span className="mask-line">
                <span style={{ animationDelay: "150ms" }}>Groundwork: a CRM where AI drafts</span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: "250ms" }}>and people approve every line</span>
              </span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2 sm:text-xl">
              <span className="mask-line">
                <span style={{ animationDelay: "300ms" }}>CRM, rethought. The AI does the groundwork; your team makes every call.</span>
              </span>
            </p>
            <p className="mt-3 text-lg leading-relaxed text-ink-2 sm:text-xl">
              A CRM where AI preps, drafts and answers, every line shows its source, and nothing saves until a person approves.
              From research to a coded prototype.
            </p>
            {/* Dec 2026: Project snapshot, the same three facts on every concept case study. */}
            <dl className="mt-8 grid gap-5 border-t border-[var(--rule)] pt-6 sm:grid-cols-3">
              {([
                ["Status", "Self-initiated concept and a working Next.js, React and TypeScript prototype"],
                ["Role", "End-to-end product strategy, UX/UI, design tokens and front-end build"],
                ["Core bet", "Testing whether inline sources and a person approving every line make AI-drafted CRM updates trustworthy enough for daily use"],
              ] as const).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent">{k}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">What I’d measure</p>
            <ul className="mt-3 space-y-2">
              {["Drafts approved without edits", "Meetings logged within a day", "Answers opened to their source"].map((t) => (
                <li key={t} className="flex items-baseline gap-3 text-[17px] leading-snug"><span aria-hidden="true" className="h-1.5 w-1.5 flex-none translate-y-[-0.15em] rounded-full bg-accent" />{t}</li>
              ))}
            </ul>
          </div>
        </header>

        {/* Decision 0139: the key goal and its facts, then the work itself, as on every case study of the portfolio. */}
        <KeyGoal
          id="key-goal"
          facts={[["Role", "Research, design, front end"], ["When", "2026"], ["Platforms", "Desktop web and phone"], ["Built with", "Next.js, React, TypeScript"], ["Status", "A concept, built in code with tests"]]}
          live={<Links compact />}
        >
          A CRM that account managers keep current, without the typing.
          <span className="mt-6 grid gap-4 text-[16.5px] font-normal leading-relaxed tracking-normal text-ink-2 sm:grid-cols-3">
            <span><b className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent">The problem</b>Account managers have to type up every call. It’s a chore, so the notes fall behind, and AI that reads them can’t be trusted.</span>
            <span><b className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent">The solution</b>A layer between the meeting and the record: AI drafts, every line shows its source, and nothing saves until a person approves.</span>
            <span><b className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent">The result</b>A working web and phone app, built in code with tests. Next, I’d measure drafts approved without edits.</span>
          </span>
        </KeyGoal>

        <section aria-label="Ask, working" className="case-hero mt-20 lg:mt-28 lg:pl-[218px]">
          <Demo
              priority
              rate={0.75}
              name="ask"
              width={1520}
              height={960}
              alt="Ask about any account: a person picks “Why is Fernhill slipping?”, the AI reads emails, tickets, the last call and usage, then answers in three bullets with a source on every claim, three numbers, a suggested next move and suggested actions. Choosing “Draft it” drafts a note, and “Review it” opens Review, where the note waits under Drafted from Ask, ready to approve."
            />
        </section>

        {/* Decision 0142: the background, with the numbers that frame it, before the problem. */}
        <Part label="The context" id="context">
          <section aria-labelledby="ctx-h">
            <h2 id="ctx-h" className="mt-3 max-w-[30ch] text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">AI now sits around the sales meeting</h2>
            {/* Decision 0150: beside the check it adds, a short clip zooms in on one line's source and opens it. */}
            <div className="mt-5 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="max-w-[62ch] space-y-4 text-[17px] leading-relaxed text-ink-2 lg:col-span-6">
              <p>Account managers look after a set of client accounts. After every call they are meant to log it in the CRM, mostly so their managers’ reports stay up to date.</p>
              <p>AI has moved in around that meeting: briefs before it, automatic logs after it. What it hasn’t brought is a way to check where each line came from.</p>
              <p>Groundwork adds that check. Every line the AI drafts carries its source, a tap away, and nothing reaches the record until a person approves it.</p>
            </div>
            <div className="lg:col-span-6">
              <Demo
                name="source"
                width={1200}
                height={900}
                alt="Close up on a drafted line in Review: “Fernhill will renew all 40 stores on Jan 25.” A pointer taps its source, CALL 12:05, and the quote opens in place: Sam saying they are renewing all 40. Then it closes."
              />
            </div>
            </div>
            <dl className="mt-10 grid gap-4 sm:grid-cols-3">
              {([
                ["13", "products already put AI around the meeting, from Salesforce and HubSpot to Gong and Attio", "Per my research as of Nov 6, 2026"],
                ["0 of 13", "show a source on every line the AI writes", "The same read"],
                ["76%", "of CRM users say less than half of their CRM data is accurate", "Validity 2025 survey, via Cirrus Insight"],
              ] as const).map(([v, l, src]) => (
                <div key={v} className="card-lift flex flex-col rounded-xl bg-surface p-5 sm:p-6">
                  <dt className="sr-only">{l}</dt>
                  <dd className="flex flex-1 flex-col">
                    <span className="text-[2.6rem] font-medium leading-none tracking-tight tabular-nums">{v}</span>
                    <span className="mt-3 text-[16px] leading-snug">{l}</span>
                    <span className="mt-auto pt-4 text-meta text-ink-2">{src}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </Part>

        <Part label="The challenge" id="challenge">
          <Chapter
            n="01"
            kicker=""
            title="CRMs are built for reporting, not for the people who fill them in"
            top
            last
            visual={<ProblemReel />}
          >
            <p>
              Picture Daniel, an account manager. On Oct 14 he promises Fernhill a custom report by Nov 1. Three calls later, the
              note is still in his notebook, never typed into the CRM. Nov 1 passes, and nobody notices until Fernhill does.
            </p>
            <p>
              That is the job today: type up every call later, mostly for your manager&rsquo;s reports. The notes fall behind, so AI
              that reads them can&rsquo;t be trusted either.
            </p>
          </Chapter>

        </Part>

        <Part label="Research" id="research">
          <Chapter
            n="02"
            kicker=""
            title="Briefs and automatic logs are now expected. Trust isn&rsquo;t built in yet."
            flip
            top
            visual={<Coverage />}
          >
            <p>
              I read thirteen products that already put AI around the meeting, from Salesforce and HubSpot to Gong, Attio and
              newer AI first CRMs, against the six things Groundwork set out to do.
            </p>
            {/* Decision 0152: the thirteen, one click away (the full matrix is in research/competitive-analysis.md). */}
            <details className="products-acc group">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium text-ink [&::-webkit-details-marker]:hidden">
                <span className="underline underline-offset-4">See which 13 products</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-90">→</span>
              </summary>
              <p className="mt-1 text-[16px] leading-relaxed text-ink-2">
                Salesforce Agentforce Sales, HubSpot Breeze, Attio, Gong, Clari, Day.ai, Granola, Sybill, Sentra, Lightfield,
                AskElephant, Rox, Momentum.
              </p>
            </details>
            <p>
              None of thirteen products shows a source on every AI line. So Groundwork competes on trust.
            </p>
          </Chapter>

          {/* Decision 0143: what account managers want, said plainly, after the competitive read. */}
          <section aria-labelledby="want-h" className="border-t border-[var(--rule)] pt-16 lg:pt-24">
            <h2 id="want-h" className="max-w-[30ch] text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">So what do account managers want?</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {([
                ["Less typing after the call", "The record should fill in from the meeting, not from notes typed in later."],
                ["The brief before the meeting", "What changed since last time, on the way in."],
                ["A reason with every risk", "A score alone gets ignored. A reason gets acted on."],
                ["A source on every line", "To trust a line the AI wrote, they need to see where it came from."],
                ["The final say", "Nothing saves to the record until a person approves it."],
              ] as const).map(([t, d], i) => (
                <li key={t} className="card-lift flex flex-col rounded-xl bg-surface p-5 sm:p-6">
                  <span className="font-mono text-[13px] tracking-wide text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-3 text-[17px] font-medium leading-snug">{t}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-ink-2">{d}</span>
                </li>
              ))}
            </ol>
          </section>
        </Part>

        <Part label="Rethinking the journey" id="rethinking">
          <LoopBeforeAfter />
        </Part>

        <Part label="Ideation" id="ideation">
          <DirectionsNotTaken />
          <WhenWrong />
        </Part>

        <Part label="Design" id="design">
          {/* Decision 0156: Ask and what the team sees are one section; the source is made once, then shown to be kept. */}
          <section aria-labelledby="ask-h" className="border-t border-[var(--rule)] py-16 lg:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 id="ask-h" className="text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">Ask anything about an account. Every claim brings its source.</h2>
                <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">
                  Ask reads the emails, tickets, calls and usage behind the account, then answers in plain words you can open
                  to the source.
                </p>
              </div>
              <div className="min-w-0 lg:col-span-7">
                <div className="max-w-[32rem]">
                  <AskAnatomy />
                </div>
              </div>
            </div>

            {/* The account manager approves each line; the team lead sees the whole trail (decisions 0145, 0148). */}
            <div className="mt-14 lg:mt-20">
              <h3 className="max-w-[40ch] text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">And the team can see everything the AI did</h3>
              <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">The account manager checks every line before it saves. The team lead sees the rest: what the AI did across the team, and who approved it.</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {([
                  ["Every line keeps its source", "A saved line links to the email, ticket or call it came from."],
                  ["Every save has a name", "The record says who approved each line, not just that the AI wrote it."],
                  ["Corrections reach the team", "Review shows what people corrected, by reason and by source, so a bad source gets checked first."],
                ] as const).map(([t, d]) => (
                  <li key={t} className="card-lift flex flex-col rounded-xl bg-surface p-5 sm:p-6">
                    <span className="text-[17px] font-medium leading-snug">{t}</span>
                    <span className="mt-2 text-[15px] leading-relaxed text-ink-2">{d}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-[62ch] text-small text-ink-2">Designed to sit between the meeting and the CRM a team already keeps.</p>
            </div>
          </section>

          <ScrollSteps
            id="how"
            kicker="How it works"
            title="Approve in place, and ask for a list"
            intro="Recorded from the working prototype, in two steps."
            steps={WALKTHROUGH}
          />

        {/* Nov 2026 (decision 0118): the phone, right after the story. Since decision 0135 it plays the whole phone
            loop as a recording, so a reader sees the workflow without having to click through it; the live app is one
            link away at /mobile. */}
        {/* Decision 0147: both phone recordings side by side, beside the text, so the phone takes one row. */}
        <section aria-labelledby="phone-h" className="grid gap-10 border-t border-[var(--rule)] py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 id="phone-h" className="text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">For the minutes between meetings</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">
              On the way to a meeting, the phone shows what to know, not a dashboard. After it, a minute logs it. Same rule as
              the desktop: the AI drafts, a person approves.
            </p>
            <ul className="mt-5 space-y-2 text-[15px] leading-relaxed">
              <li><span className="font-medium">Next up:</span> <span className="text-ink-2">the next meeting and what changed, each line with its source.</span></li>
              <li><span className="font-medium">Approve:</span> <span className="text-ink-2">swipe right to approve, left to dismiss.</span></li>
              <li><span className="font-medium">Ask:</span> <span className="text-ink-2">the same sourced answers as the desktop.</span></li>
              <li><span className="font-medium">Voice note:</span> <span className="text-ink-2">each sentence becomes a line to approve.</span></li>
            </ul>
            <p className="mt-6 text-small text-ink-2">
              <Link href="/mobile" className="font-medium text-ink underline underline-offset-4">Try the working app</Link> with synthetic account data.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
            <div>
              <div className="sm:min-h-[5rem]">
              <p className="text-[17px] font-medium leading-snug">Keep going between meetings</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">Read, approve drafts, ask. Nothing saves without you.</p>
              </div>
              <div className="mt-5">
                <Demo
                  name="mobile"
                  phone
                  width={750}
                  height={1484}
                  alt="Mobile app: from Next up, a person opens the drafts waiting for them and approves one card, then opens Ask, picks “Why is Fernhill slipping?”, reads the answer in bullets with its sources, three numbers and suggested actions, and chooses “Draft it”, which offers “Review it”."
                />
              </div>
            </div>
            <div>
              <div className="sm:min-h-[5rem]">
              <p className="text-[17px] font-medium leading-snug">After the meeting, a voice note</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">Each sentence becomes a line to approve.</p>
              </div>
              <div className="mt-5">
                <Demo
                  name="phone-tour"
                  phone
                  width={750}
                  height={1484}
                  alt="The phone loop, recorded: from Next up, a person approves a waiting card, asks why Fernhill is slipping and reads the sourced answer, then records a voice note, whose words become lines to approve as Draft log lines."
                />
              </div>
            </div>
          </div>
        </section>

          <DataViz />
          <Chapter
            n="06"
            kicker="Built in the open"
            top
            title="Every prompt and decision is in the open"
            visual={
              <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {[
                  ["Decision records", "Short records of every call, from the clean room rule to the colors", `${REPO}/tree/main/decisions`],
                  ["Prompt log", "The prompts behind each step, what came back and what I chose", `${REPO}/tree/main/prompts`],
                  ["Research", "The desk research and the look at other products, every claim linked", `${REPO}/tree/main/research`],
                  ["Wireframes", "The grayscale meeting loop before any color", "/wireframes"],
                ].map(([t, d, href]) => (
                  <li key={t}>
                    <a href={href.startsWith("/") ? BASE + href : href} className="open-row group flex items-center justify-between gap-4 py-4">
                      <span>
                        <span className="block font-medium">{t}</span>
                        <span className="block text-small text-ink-2">{d}</span>
                      </span>
                      <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            }
          >
            <p>
              Built by prompting AI, with a record for every decision and prompt.
            </p>
            <p>It is designed from scratch and uses nothing from any CRM I worked on before.</p>
          </Chapter>

          <BuiltInCode />
        </Part>

        <Part label="Brand and art direction" id="brand">
          <Chapter
            n="05"
            kicker=""
            title="Calm to use all day, rose where the AI asks you to act"
            flip
            narrow
            visual={
              <div className="max-w-[26rem]">
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SWATCHES.map((s) => (
                    <li key={s.name} className="ask-tile ds-swatch card-lift flex flex-col rounded-[14px] p-3">
                      <span className="flex h-6 w-10 overflow-hidden rounded-[7px] border border-[var(--line-strong)]" aria-hidden="true">
                        <span className="flex-1" style={{ background: s.light }} />
                        <span className="flex-1" style={{ background: s.dark }} />
                      </span>
                      <p className="mt-3 text-small font-medium">{s.name}</p>
                      <p className="mt-0.5 font-mono text-meta text-ink-2">
                        {s.light} / {s.dark}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-small text-ink-2">Left half light, right half dark. Every text color passes WCAG AA on every background in both.</p>
              </div>
            }
          >
            <p>
              Space and rules instead of boxes, one friendly typeface, and one material: soft periwinkle blocks with glass leaves, night periwinkle in the dark.
            </p>
            <p>
              The typeface is{" "}
              <a href="https://vercel.com/font" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
                Geist
              </a>
              , a plain, screen first sans that stays quiet and easy to read all day, from the dense tables to the small print, with its matching monospace for the numbers and IDs. A tool you sit in for hours needs type that gets out of the way.
            </p>
            <p>
              Rose is the one warm color, for the AI and the actions it asks for. Periwinkle carries the data.
            </p>
            <p>
              <Link href="/tokens" className="font-medium text-ink underline underline-offset-4">
                See the tokens and contrast checks
              </Link>
            </p>
          </Chapter>

        </Part>

        <Part label="Key learnings" id="learnings">
          <ul className="grid gap-6 sm:grid-cols-3">
            {[
              ["Compete on trust", "None of thirteen similar products shows a source on every AI line. That became the reason to exist."],
              ["The record as a by product", "Notes go stale because typing them is a chore. Drafting from the meeting makes the record a side effect of the work."],
              ["Plan for the AI being wrong", "It says how sure it is, saying no takes one tap, and the team sees which sources keep failing."],
            ].map(([t, d]) => (
              <li key={t} className="border-l-2 border-accent/40 pl-4"><p className="text-balance text-xl font-medium leading-snug">{t}</p><p className="mt-2 text-[17px] leading-relaxed text-ink-2">{d}</p></li>
            ))}
          </ul>
        </Part>

        {/* Dec 2026: what would break first in production, and the first test with real users. */}
        <Part label="Production reality" id="production">
          <section aria-labelledby="prod-h">
            <h2 id="prod-h" className="max-w-[30ch] text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">Production reality: trade-offs and what would break first</h2>
            <ol className="mt-8 grid gap-4 lg:grid-cols-3">
              {([
                ["Approval fatigue vs. accuracy", "Requiring a manual click for every drafted CRM line protects data integrity, but if 90% of drafts need zero edits, human gating becomes pure friction. In production, I would track edit rates per field type to graduate low-risk updates to auto-save, while keeping deal-stage changes and risk flags human-gated."],
                ["Conflicting account signals", "When an email thread sounds positive but product usage drops 40%, the interface cannot average those signals together. It must surface the contradiction side by side, so the account owner decides which signal carries weight."],
                ["First validation test", "Observe 5 account managers reviewing AI-drafted call notes right after a customer meeting, to measure whether they actually open inline sources or approve drafts blindly under time pressure."],
              ] as const).map(([t, d], i) => (
                <li key={t} className="card-lift flex flex-col rounded-xl bg-surface p-5 sm:p-6">
                  <span className="font-mono text-[13px] tracking-wide text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-3 text-[17px] font-medium leading-snug">{t}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-ink-2">{d}</span>
                </li>
              ))}
            </ol>
          </section>
        </Part>

        <Part label="What’s next" id="whats-next">
          <ApprovalExperiment />
          <section aria-labelledby="ch-09" className="border-t border-[var(--rule)] py-16 lg:py-24">
            {/* Nov 28, 2026: one soft periwinkle panel with plain bulleted questions, styled like Morning
                Crate’s "What I’d measure next" but in Groundwork’s palette: the draft wash and periwinkle dots. */}
            <div className="rounded-3xl px-6 py-8 sm:px-10 sm:py-10" style={{ background: "var(--draft)" }}>
              <h2 id="ch-09" className="text-[1.4rem] font-medium leading-tight tracking-tight sm:text-[1.6rem]">
                What I’d want to learn next, and how I’d measure it
              </h2>
              <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-3">
                {[
                  ["Do people approve drafts as they are?", "Drafts approved without edits."],
                  ["Is the record more complete?", "Meetings logged within a day."],
                  ["Do people trust Ask?", "Answers opened to their source."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 flex-none rounded-full" style={{ background: "var(--data)" }} />
                    <span>
                      <span className="block text-[1.05rem] font-medium leading-snug">{t}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-ink-2">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <NextTime />
            </div>
          </section>
        </Part>

        <section aria-labelledby="try" className="border-t border-[var(--rule)] py-20 text-center">
          {/* On wide screens, center on the gap between the chapters' 5 and 7 column split: (100% + gap) / 6 off the right. */}
          <div className="lg:mr-[calc((100%_+_4rem)/6)]">
            <h2 id="try" className="text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">
              Try it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-ink-2">
              Ask, approve, make a list. Built using synthetic account datasets and structured scenario testing to pressure-test
              AI trust patterns, citation inspection and approval friction before live user testing.
            </p>
            <div className="mt-8">
              <Links big center />
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
