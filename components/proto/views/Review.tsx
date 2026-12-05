"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Corrections } from "../Corrections";
import { Triage } from "../Triage";
import { PageHead } from "../bits";
import { groupByOrigin } from "../groups";
import { GateLine } from "../Lines";
import { actions, allSugs, entryOf, isGated, useProto } from "../store";
import { Leaves } from "../Leaves";

/**
 * One group's cards as a row that scrolls sideways (decision 0046): cards snap into place,
 * the arrows page by a screenful, and an edge fades out while more cards wait past it.
 * Trackpads, touch and Shift with the wheel scroll it too; Tab moves through each card's buttons.
 */
function CardRail({ label, count, ai = false, children }: { label: string; count: number; ai?: boolean; children: React.ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [count]);
  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reduce ? "auto" : "smooth" });
  };
  const scrolls = !(edge.start && edge.end);
  return (
    <div className={`proto-card rail-box mt-3 p-3 ${ai ? "is-ai" : ""}`}>
      <div className="flex min-h-9 items-center justify-between gap-3 px-1">
        <p className="font-mono text-meta tracking-wide text-ink-2">
          {count} {count === 1 ? "CARD" : "CARDS"}
        </p>
        {scrolls ? (
          <div className="flex gap-1.5">
            <button type="button" className="sig-btn icon-act" aria-label={`Earlier cards, ${label}`} disabled={edge.start} onClick={() => page(-1)}>
              <span aria-hidden="true">{"←"}</span>
            </button>
            <button type="button" className="sig-btn icon-act" aria-label={`More cards, ${label}`} disabled={edge.end} onClick={() => page(1)}>
              <span aria-hidden="true">{"→"}</span>
            </button>
          </div>
        ) : null}
      </div>
      <ul ref={rail} className={`card-rail mt-2 ${edge.start ? "" : "fade-start"} ${edge.end ? "" : "fade-end"}`}>
        {children}
      </ul>
    </div>
  );
}

export function Review() {
  const s = useProto();
  const open = allSugs(s).filter((x) => isGated(x) && entryOf(s, x.id).status !== "saved");
  const approved = open.filter((x) => entryOf(s, x.id).status === "approved").length;
  const groups = groupByOrigin(open);
  const [mode, setMode] = useState<"list" | "triage">("list");

  return (
    <div>
      <PageHead title="Review" sub="Every line waiting for you, across accounts. Approving here is the same as approving in place." />
      <div className="mt-4 flex gap-2" role="group" aria-label="Review mode">
        <button type="button" className="sig-btn" aria-pressed={mode === "list"} onClick={() => setMode("list")}>
          List
        </button>
        <button type="button" className="sig-btn" aria-pressed={mode === "triage"} onClick={() => setMode("triage")}>
          Triage, one at a time
        </button>
      </div>
      {mode === "triage" ? (
        <Triage />
      ) : groups.length === 0 ? (
        <div className="proto-card mt-8 p-5">
          <p className="font-semibold">Nothing waiting</p>
          <p className="mt-1 text-ink-2">Everything the AI drafted has been approved, edited or dismissed.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* Meetings take the full width; what Ask drafted and what the AI spotted sit side by side from 1024px (decision 0123; was 1280px, Dec 2026). */}
          {groups.filter((g) => !paired(g.origin.key)).map((g) => (
            <Group key={g.origin.key} {...g} />
          ))}
          {groups.some((g) => paired(g.origin.key)) ? (
            <div className={`grid gap-8 ${groups.filter((g) => paired(g.origin.key)).length > 1 ? "lg:grid-cols-2" : ""}`}>
              {groups
                .filter((g) => paired(g.origin.key))
                .sort((x, y) => (x.origin.key === "opps" ? 1 : 0) - (y.origin.key === "opps" ? 1 : 0))
                .map((g) => (
                  <Group key={g.origin.key} {...g} />
                ))}
            </div>
          ) : null}
        </div>
      )}
      <Corrections />
      <div className="action-bar sticky bottom-0 mt-8 flex flex-wrap items-center justify-between gap-3">
            <Leaves seed={20} count={6} scale={0.55} />
        <p className="font-mono text-meta tracking-wide">
          <span className="font-medium">{approved} APPROVED</span>
          <span className="text-ink-2"> · RECORD FIXES AND OPPORTUNITY CHANGES SAVE AS SOON AS YOU APPROVE THEM</span>
        </p>
        <button type="button" className="sig-btn sig-btn-primary" disabled={approved === 0} onClick={() => actions.save()}>
          Save {approved || ""} approved {approved === 1 ? "line" : "lines"}
        </button>
      </div>
    </div>
  );
}

const paired = (key: string) => key === "opps" || key.startsWith("ask:");

function Group({ origin, items }: ReturnType<typeof groupByOrigin>[number]) {
  const hid = `h-${origin.key.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <section aria-labelledby={hid} className="min-w-0">
      <h2 id={hid} className="text-h3 font-semibold">
        {origin.label}
      </h2>
      <p className="text-small text-ink-2">
        {origin.when ? `${origin.when} · ` : ""}
        <Link href={origin.href} className="underline underline-offset-4">
          Open in context
        </Link>
      </p>
      <CardRail label={origin.label} count={items.length} ai={origin.key === "opps"}>
        {items.map((x) => (
          <GateLine key={x.id} sug={x} icons />
        ))}
      </CardRail>
    </section>
  );
}
