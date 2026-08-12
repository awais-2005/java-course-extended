import { Info } from "lucide-react";
import { padDay } from "../utils/helpers";

export default function Header({
  meta,
  totalDays,
  completedCount,
  phaseCount,
  phasesCompleted,
  streak,
  nextObjective,
  onOpenObjective,
  onOpenInfo,
}) {
  const pct = totalDays ? Math.round((completedCount / totalDays) * 100) : 0;

  return (
    <header className="mb-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-brand uppercase mb-2">
            {meta.title}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 leading-tight">
            441-Day Roadmap
          </h1>
          <p className="text-ink-600 mt-2 max-w-xl text-[15px] leading-relaxed">
            {meta.subtitle}
          </p>
        </div>
        <button
          onClick={onOpenInfo}
          className="shrink-0 flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-ink-600 hover:border-brand hover:text-brand transition-colors"
        >
          <Info size={14} />
          Ground rules
        </button>
      </div>

      {/* spec plate */}
      <div className="mt-6 border border-line rounded-md bg-panel">
        <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_1px_1fr_1px_1fr_1px_1fr]">
          <button
            onClick={onOpenObjective}
            className="text-left p-5 hover:bg-inset/60 transition-colors rounded-md sm:rounded-none sm:rounded-l-md"
          >
            <p className="font-mono text-[10px] tracking-[0.16em] text-today uppercase mb-1.5">
              {nextObjective ? "Next objective" : "Roadmap complete"}
            </p>
            {nextObjective ? (
              <>
                <p className="font-mono text-2xl text-ink-900 tabular-nums">
                  DAY {padDay(nextObjective.day.day)}
                  <span className="text-ink-400 text-base"> / {totalDays}</span>
                </p>
                <p className="font-display text-[15px] text-ink-700 mt-1 truncate">
                  {nextObjective.day.focus_topic}
                </p>
              </>
            ) : (
              <p className="font-display text-[15px] text-done mt-1">
                Every day is marked complete. Time for Phase 24: the actual job.
              </p>
            )}
          </button>

          <div className="hidden sm:block bg-line" />

          <Stat label="Progress" value={`${pct}%`} sub={`${completedCount} / ${totalDays} days`} />
          <div className="hidden sm:block bg-line" />
          <Stat label="Phases done" value={`${phasesCompleted}`} sub={`of ${phaseCount}`} />
          <div className="hidden sm:block bg-line" />
          <Stat label="Streak" value={`${streak}`} sub="days from Day 1" />
        </div>
      </div>
    </header>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div className="p-5">
      <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase mb-1.5">
        {label}
      </p>
      <p className="font-mono text-2xl text-ink-900 tabular-nums">{value}</p>
      <p className="text-xs text-ink-400 mt-1">{sub}</p>
    </div>
  );
}
