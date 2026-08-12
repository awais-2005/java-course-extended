import { X } from "lucide-react";

export default function InfoPanel({ meta, onClose, onResetProgress }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink-900/30 backdrop-blur-[1px]"
      />
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-paper rounded-lg shadow-lift border border-line">
        <div className="flex items-start justify-between gap-4 p-6 border-b border-line2 sticky top-0 bg-paper">
          <h2 className="font-display text-lg font-semibold text-ink-900">
            Ground rules &amp; setup
          </h2>
          <button
            onClick={onClose}
            className="shrink-0 w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-500 hover:border-brand hover:text-brand transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase mb-2">
              Before Day 1
            </p>
            <ul className="space-y-1.5">
              {meta.before_day_1_setup.map((item, i) => (
                <li key={i} className="text-[13.5px] text-ink-700 leading-relaxed flex gap-2">
                  <span className="text-brand mt-0.5">·</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase mb-2">
              Ground rules
            </p>
            <ul className="space-y-1.5">
              {meta.ground_rules.map((item, i) => (
                <li key={i} className="text-[13.5px] text-ink-700 leading-relaxed flex gap-2">
                  <span className="text-brand mt-0.5">·</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md bg-today-soft border border-today/30 p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-today uppercase mb-1.5">
              DSA habit
            </p>
            <p className="text-[13.5px] text-ink-700 leading-relaxed">{meta.dsa_habit_note}</p>
          </div>

          <div className="pt-2 border-t border-line2">
            <button
              onClick={() => {
                if (confirm("Reset all progress and journal notes? This can't be undone.")) {
                  onResetProgress();
                }
              }}
              className="text-xs font-medium text-ink-400 hover:text-red-600 transition-colors"
            >
              Reset all progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
