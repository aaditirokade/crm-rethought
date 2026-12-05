import type { ReactNode } from "react";

/* One part of the case study under a fixed label (decision 0139), the same labels and order as every case study on
   aaditirokade.com: Key goal, The context, The challenge, Research, Rethinking the journey, Ideation, Design, Brand
   and art direction, Key learnings, What's next. The label sits in a narrow column on the left (above the part on
   small screens); the part's own sections keep their headlines. */
export type PartLabel = "Key goal" | "The context" | "The challenge" | "Research" | "Rethinking the journey" | "Ideation" | "Design" | "Brand and art direction" | "Testing and iteration" | "Key learnings" | "Production reality" | "What’s next";

export function Part({ label, children, className = "", id }: { label: PartLabel; children: ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`case-part scroll-mt-28 mt-20 border-t border-[var(--rule)] pt-14 lg:mt-28 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-x-12 lg:pt-16 ${className}`}>
      <div>
        <p className="text-[17px] font-extrabold uppercase leading-tight tracking-[0.08em] text-accent lg:sticky lg:top-28 sm:text-[18px]">{label}</p>
      </div>
      <div className="case-part-body mt-6 min-w-0 lg:mt-0">{children}</div>
    </div>
  );
}

/** The key goal, right under the title: one sentence, set large, then the quick facts as tiles. */
export function KeyGoal({ children, facts, live, id }: { children: ReactNode; facts: [string, string][]; live?: ReactNode; id?: string }) {
  return (
    <Part label="Key goal" id={id} className="!mt-14">
      <div className="max-w-5xl text-balance text-[1.45rem] font-medium leading-snug tracking-tight sm:text-[1.7rem]">{children}</div>
      <dl className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map(([l, v]) => (
          <div key={l} className="rounded-xl bg-surface px-5 py-4 card-lift">
            <dt className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent">{l}</dt>
            <dd className="mt-1.5 text-[16.5px] leading-snug">{v}</dd>
          </div>
        ))}
        {live ? (
          <div className="rounded-xl bg-surface px-5 py-4 card-lift">
            <dt className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent">Live</dt>
            <dd className="mt-1">{live}</dd>
          </div>
        ) : null}
      </dl>
    </Part>
  );
}
