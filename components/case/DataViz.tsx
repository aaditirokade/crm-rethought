import { BASE } from "@/lib/base";

const REPO = "https://github.com/aaditirokade/crm-rethought";

/**
 * Chapter 04 (decision 0137): the data visualization work on its own. First the longest walk a chart offers, from a
 * question to a saved move; then the rules every chart follows; then the record of how the palette was chosen.
 * Each picture is a light and dark pair, so the chapter follows the page's theme like the recordings do.
 */
function Shot({ name, w, h, alt, className = "" }: { name: string; w: number; h: number; alt: string; className?: string }) {
  return (
    <span className={`dv-shot ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${BASE}/case/viz/${name}-light.jpg`} width={w} height={h} alt={alt} className="only-light" loading="lazy" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${BASE}/case/viz/${name}-dark.jpg`} width={w} height={h} alt={alt} className="only-dark" loading="lazy" decoding="async" />
    </span>
  );
}

const RULES: [string, string][] = [
  [
    "Color never works alone",
    "Health is three solid colors and three words; confidence is bars that count as well as color. The three are checked for colorblind separation, so a row of accounts still sorts itself with the color gone.",
  ],
  [
    "Periwinkle is data, rose is action",
    "Marks and trends are periwinkle; the one warm color on the page is the rose of the actions. A chart can sit beside a button without competing for the eye.",
  ],
  [
    "The exact number is one hover away",
    "The surface shows the shape; a cursor line with its day label and a tooltip carry the numbers. The same data sits in a table below the chart, for screen readers and for anyone who wants rows.",
  ],
  [
    "Readable in both themes",
    "Text on every chart passes WCAG AA in light and dark, and the marks hold at least 3:1 against their cards.",
  ],
];

const ROUNDS: { imgs: { src: string; w: number; h: number }[]; text: string; wide?: boolean }[] = [
  { imgs: [{ src: "round-dark", w: 1400, h: 601 }], text: "Dark and glossy first: glass cubes, faceted tetrahedra, prisms. Striking, and too heavy for a tool used all day." },
  { imgs: [{ src: "round-grass", w: 1400, h: 969 }], text: "Then light, and the art grew into glass leaves: broad ones against long arching ones. Broad won." },
  {
    imgs: [
      { src: "round-blend-peri", w: 1400, h: 862 },
      { src: "round-blend-rose", w: 1400, h: 855 },
    ],
    text: "Periwinkle blended with rose quartz, seen at night. Rose leads won: on a periwinkle page, the rose actions are the one warm thing.",
    wide: true,
  },
];

/** A short dotted connector with an arrowhead, showing one shot leads to the next (decision 0157). */
function DotArrow({ dir }: { dir: "right" | "down" }) {
  return (
    <span aria-hidden="true" className={`dv-arrow text-[var(--line-strong)] ${dir === "down" ? "dv-arrow-down" : ""}`}>
      <svg width="58" height="16" viewBox="0 0 58 16" fill="none">
        <line x1="2" y1="8" x2="44" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 5" />
        <path d="M44 3l8 5-8 5z" fill="currentColor" />
      </svg>
    </span>
  );
}

export function DataViz() {
  return (
    <section aria-labelledby="ch-04" className="border-t border-[var(--rule)] py-16 lg:py-24">
      <div className="max-w-[62ch]">
        <h2 id="ch-04" className="mt-3 text-[1.75rem] font-medium leading-tight tracking-tight sm:text-[2rem]">
          Every chart leads to a next step
        </h2>
        <p className="mt-5 text-[17px] leading-relaxed text-ink-2">
          A chart that only reports gets ignored. Each chart here answers a question an account manager has, and
          leads to something they can do about it. The portfolio map shows the whole path.
        </p>
      </div>

      {/* Decision 0157: dotted arrows run 01 → 02 → 03, so the three shots read as one path. */}
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-4">
        {/* Decision 0157: 03's caption fills the space under 01, since the Review shot below is short. */}
        <div className="flex min-w-0 flex-col gap-7 lg:col-span-7">
          <figure>
            <Shot name="dd1" w={1760} h={940} alt="The portfolio map: accounts plotted by days until renewal against the eight week usage trend, bubble size showing stores. A shaded corner is labeled renewing soon and falling. The cursor rests on Fernhill Outfitters, with a dotted day line at 74 days and a tooltip giving health, renewal, usage and stores." className="dv-frame" />
            <figcaption className="mt-3 text-[15px] leading-relaxed text-ink-2">
              <span className="font-mono text-meta tracking-wide text-ink">01 · THE QUESTION ON THE WALL</span>
              <span className="mt-1 block">
                Days until renewal against the usage trend; the shaded corner is the one that costs money. The hover brings
                the exact numbers: Fernhill renews in 74 days with usage down 36%.
              </span>
            </figcaption>
          </figure>
          <p className="max-w-[58ch] border-t border-[var(--rule)] pt-4 text-[15px] leading-relaxed text-ink-2">
            <span className="font-mono text-meta tracking-wide text-ink">03 · IT ENDS IN A MOVE</span>
            <span className="mt-1 block">
              Review holds the drafted lines the chart led to, each with its source and confidence. Approving saves to the
              record; nothing moves without a person.
            </span>
          </p>
        </div>
        <div className="flex justify-center self-center lg:col-span-1" aria-hidden="true">
          <span className="hidden lg:block">
            <DotArrow dir="right" />
          </span>
          <span className="lg:hidden">
            <DotArrow dir="down" />
          </span>
        </div>
        <figure className="min-w-0 lg:col-span-4">
          <Shot name="dd2" w={1036} h={1640} alt="The account panel opened from the map: Fernhill Outfitters with its health tag, renewal, usage, last touch and store count on a night periwinkle block, then the next step, ten lines waiting for approval with a Review link, people, the renewal opportunity, and the latest interactions." className="dv-frame" />
          <figcaption className="mt-3 text-[15px] leading-relaxed text-ink-2">
            <span className="font-mono text-meta tracking-wide text-ink">02 · THE ACCOUNT BEHIND THE BUBBLE</span>
            <span className="mt-1 block">Selecting the bubble opens the account in place: the numbers, the people, and what waits for approval.</span>
          </figcaption>
        </figure>
        {/* The arrow drops from point 2 (right) to the Review shot below (decision 0157). */}
        <div className="flex justify-center lg:col-span-12 lg:-mt-2 lg:justify-end lg:pr-[14%]" aria-hidden="true">
          <DotArrow dir="down" />
        </div>
        <figure className="min-w-0 lg:col-span-12 lg:-mt-2">
          <Shot name="dd3" w={2600} h={840} alt="Review: the Fernhill Outfitters quarterly review group with nine drafted cards, each carrying its source and confidence, with approve, edit and dismiss controls. This is where the chart's path ends; approving saves to the record." className="dv-frame" />
        </figure>
      </div>

      <div className="mt-14">
        <h3 className="text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">The rules the charts follow</h3>
        <ul className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {RULES.map(([t, d]) => (
            <li key={t} className="border-t border-[var(--rule)] pt-4">
              <p className="font-medium">{t}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <h3 className="text-[1.5rem] font-medium leading-snug tracking-tight sm:text-[1.75rem]">How the palette was chosen</h3>
        <p className="mt-2 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
          The colors came out of a recorded exploration, not a mood board: twelve rounds, each a set of options compared
          on the same screens. Three of them below.
        </p>
        {/* Decision 0148: each round's line sits above its pictures; 01 and 02 share a row, 03 runs full width with its two pairs side by side. */}
        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {ROUNDS.map((r, i) => (
            <li key={r.imgs[0].src} className={r.wide ? "sm:col-span-2" : ""}>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink-2">
                <span className="font-mono text-meta tracking-wide text-ink">{String(i + 1).padStart(2, "0")}</span> · {r.text}
              </p>
              <div className={`mt-3 grid gap-6 ${r.imgs.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {r.imgs.map((m) => (
                  <span key={m.src} className="dv-shot dv-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${BASE}/case/viz/${m.src}.jpg`} width={m.w} height={m.h} alt="" loading="lazy" decoding="async" />
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
          Then the numbers: white on the rose button 5.1:1 in light and 4.5:1 in dark, rose draft text 6.1:1 on cards and
          8.5:1 at night, periwinkle chart marks 3.7:1 and 5.8:1 against their cards. The whole exploration, image by
          image, is{" "}
          <a href={`${REPO}/tree/main/research/color-exploration`} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
            in the repo
          </a>
          .
        </p>
      </div>
    </section>
  );
}
