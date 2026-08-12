import { Check } from "lucide-react";
import { padDay } from "../utils/helpers";

export default function DayRow({ day, phase, isDone, isCurrent, onToggle, onOpen, showPhaseLabel }) {
  return (
    <div
      className={`group flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-colors border border-transparent ${
        isCurrent ? "bg-today-soft border-today/30" : "hover:bg-panel"
      }`}
      onClick={() => onOpen(day, phase)}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle(day.day);
        }}
        aria-label={isDone ? `Mark day ${day.day} incomplete` : `Mark day ${day.day} complete`}
        className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
          isDone
            ? "bg-done border-done text-white"
            : "border-line2 text-transparent group-hover:border-ink-300"
        }`}
      >
        <Check size={12} strokeWidth={3} />
      </button>

      <span className="font-mono text-xs text-ink-400 tabular-nums w-9 shrink-0">
        {padDay(day.day)}
      </span>

      <span
        className={`text-[13.5px] truncate flex-1 ${
          isDone ? "text-ink-400 line-through decoration-line2" : "text-ink-700"
        }`}
      >
        {day.focus_topic}
      </span>

      {showPhaseLabel && (
        <span className="hidden sm:block font-mono text-[10px] text-ink-400 uppercase tracking-wide shrink-0">
          Phase {phase.phase_number}
        </span>
      )}

      {isCurrent && (
        <span className="shrink-0 font-mono text-[10px] tracking-wide text-today uppercase">
          Next
        </span>
      )}
    </div>
  );
}
