import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { padDay } from "../utils/helpers";

export default function DayDetailPanel({ entry, isDone, note, onClose, onToggle, onSaveNote }) {
  const [draft, setDraft] = useState(note || "");

  useEffect(() => {
    setDraft(note || "");
  }, [entry, note]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!entry) return null;
  const { day, phase } = entry;

  function commitAndClose() {
    onSaveNote(day.day, draft);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        aria-label="Close panel"
        onClick={commitAndClose}
        className="absolute inset-0 bg-ink-900/30 backdrop-blur-[1px]"
      />
      <aside className="relative w-full max-w-lg h-full bg-paper shadow-lift flex flex-col animate-[slideIn_.2s_ease-out]">
        <style>{`@keyframes slideIn { from { transform: translateX(24px); opacity: .6 } to { transform: translateX(0); opacity: 1 } }`}</style>

        <div className="flex items-start justify-between gap-4 p-6 border-b border-line2">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-brand uppercase mb-2">
              Phase {phase.phase_number} · {phase.name}
            </p>
            <p className="font-mono text-xl text-ink-900 tabular-nums">
              DAY {padDay(day.day)} <span className="text-ink-400 text-sm">/ 441</span>
            </p>
            <h2 className="font-display text-xl font-semibold text-ink-900 mt-1.5 leading-snug">
              {day.focus_topic}
            </h2>
          </div>
          <button
            onClick={commitAndClose}
            className="shrink-0 w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-500 hover:border-brand hover:text-brand transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <Section label="What to learn">
            <p className="text-[14.5px] text-ink-700 leading-relaxed">{day.what_to_learn}</p>
          </Section>

          <Section label="Practice task">
            <p className="text-[14.5px] text-ink-700 leading-relaxed">{day.practice_task}</p>
          </Section>

          <Section label="Journal — explain it in your own words">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="3-5 sentences, plain words. If you can't explain it simply, you don't know it yet."
              rows={6}
              className="w-full resize-none rounded-md border border-line bg-panel p-3 text-[13.5px] text-ink-700 leading-relaxed placeholder:text-ink-400 focus:bg-paper transition-colors"
            />
          </Section>
        </div>

        <div className="p-6 border-t border-line2 flex items-center gap-3">
          <button
            onClick={() => onToggle(day.day)}
            className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-colors ${
              isDone
                ? "bg-done-soft text-done border border-done/30"
                : "bg-brand text-white hover:bg-brand-dark"
            }`}
          >
            <Check size={15} strokeWidth={3} />
            {isDone ? "Marked complete" : "Mark day complete"}
          </button>
          <button
            onClick={commitAndClose}
            className="rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink-600 hover:border-ink-300 transition-colors"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}

function Section({ label, children }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase mb-2">
        {label}
      </p>
      {children}
    </div>
  );
}
