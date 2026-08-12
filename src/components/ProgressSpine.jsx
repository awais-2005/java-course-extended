import { getPhaseProgress } from "../utils/helpers";

export default function ProgressSpine({ phases, completedSet, currentPhaseNumber, onJump }) {
  return (
    <nav
      aria-label="Roadmap phase scale"
      className="hidden lg:flex flex-col w-[52px] shrink-0 sticky top-6 self-start h-[calc(100vh-3rem)] py-1"
    >
      <div className="flex-1 flex flex-col gap-[3px]">
        {phases.map((phase) => {
          const { pct } = getPhaseProgress(phase, completedSet);
          const isCurrent = phase.phase_number === currentPhaseNumber;
          return (
            <button
              key={phase.phase_number}
              onClick={() => onJump(phase.phase_number)}
              title={`Phase ${phase.phase_number} — ${phase.name} (${phase.day_count} days, ${Math.round(pct * 100)}% done)`}
              style={{ flexGrow: phase.day_count, flexBasis: 0 }}
              className={`group relative w-full min-h-[6px] rounded-xs overflow-hidden bg-inset transition-transform hover:scale-x-[1.6] origin-left ${
                isCurrent ? "ring-1 ring-today" : ""
              }`}
            >
              <span
                className="absolute inset-x-0 bottom-0 bg-done transition-all"
                style={{ height: `${Math.max(pct * 100, pct > 0 ? 6 : 0)}%` }}
              />
              {isCurrent && (
                <span className="absolute inset-x-0 top-0 h-[3px] bg-today" />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-3 font-mono text-[9px] text-ink-400 tracking-wider text-center rotate-180 [writing-mode:vertical-rl] hidden xl:block">
        SCALE · 441 DAYS
      </div>
    </nav>
  );
}
