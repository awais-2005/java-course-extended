import { ChevronDown } from "lucide-react";
import { getPhaseProgress } from "../utils/helpers";
import DayRow from "./DayRow";

export default function PhaseCard({
  phase,
  completedSet,
  nextObjectiveDay,
  isExpanded,
  onToggleExpand,
  onToggleDay,
  onOpenDay,
}) {
  const { done, total, pct } = getPhaseProgress(phase, completedSet);
  const isPhaseDone = done === total;

  return (
    <section
      id={`phase-${phase.phase_number}`}
      className="scroll-mt-6 border border-line rounded-md bg-paper shadow-card"
    >
      <button
        onClick={onToggleExpand}
        className="w-full flex items-start gap-4 p-4 sm:p-5 text-left"
        aria-expanded={isExpanded}
      >
        <div className="shrink-0 w-11 h-11 rounded-md bg-brand-soft flex items-center justify-center">
          <span className="font-mono text-sm text-brand font-medium">
            {String(phase.phase_number).padStart(2, "0")}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-display text-[17px] font-semibold text-ink-900">
              {phase.name}
            </h2>
            {isPhaseDone && (
              <span className="font-mono text-[10px] tracking-wide uppercase text-done bg-done-soft px-1.5 py-0.5 rounded-xs">
                Complete
              </span>
            )}
          </div>
          <p className="text-ink-500 text-[13px] mt-1 leading-relaxed max-w-2xl">
            {phase.description}
          </p>
          <div className="flex items-center gap-3 mt-3">
            <div className="h-1.5 flex-1 max-w-[220px] rounded-full bg-inset overflow-hidden">
              <div
                className="h-full bg-done rounded-full transition-all"
                style={{ width: `${pct * 100}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-ink-400 tabular-nums shrink-0">
              {done}/{total} · days {phase.day_range}
            </span>
          </div>
        </div>

        <ChevronDown
          size={18}
          className={`shrink-0 text-ink-400 mt-2 transition-transform ${isExpanded ? "rotate-180" : ""}`}
        />
      </button>

      {isExpanded && (
        <div className="px-3 sm:px-4 pb-4 pt-1 border-t border-line2 space-y-0.5">
          {phase.days.map((day) => (
            <DayRow
              key={day.day}
              day={day}
              phase={phase}
              isDone={completedSet.has(day.day)}
              isCurrent={nextObjectiveDay === day.day}
              onToggle={onToggleDay}
              onOpen={onOpenDay}
              showPhaseLabel={false}
            />
          ))}
        </div>
      )}
    </section>
  );
}
