import { useMemo, useState } from "react";
import roadmap from "./data/roadmap.json";
import { useProgress } from "./hooks/useProgress";
import {
  getCurrentStreak,
  getNextObjective,
  searchDays,
} from "./utils/helpers";

import Header from "./components/Header";
import ProgressSpine from "./components/ProgressSpine";
import PhaseCard from "./components/PhaseCard";
import DayRow from "./components/DayRow";
import DayDetailPanel from "./components/DayDetailPanel";
import SearchBar from "./components/SearchBar";
import InfoPanel from "./components/InfoPanel";

export default function App() {
  const { phases, meta } = roadmap;
  const totalDays = meta.total_days;

  const { completedSet, completedCount, notes, toggleDay, setNote, resetProgress } =
    useProgress();

  const [expandedPhases, setExpandedPhases] = useState(() => new Set());
  const [activeEntry, setActiveEntry] = useState(null); // { day, phase }
  const [query, setQuery] = useState("");
  const [showInfo, setShowInfo] = useState(false);

  const nextObjective = useMemo(
    () => getNextObjective(phases, completedSet),
    [phases, completedSet]
  );

  const phasesCompleted = useMemo(
    () => phases.filter((p) => p.days.every((d) => completedSet.has(d.day))).length,
    [phases, completedSet]
  );

  const streak = useMemo(
    () => getCurrentStreak(completedSet, totalDays),
    [completedSet, totalDays]
  );

  const searchResults = useMemo(() => searchDays(phases, query), [phases, query]);
  const isSearching = query.trim().length > 0;

  function togglePhaseExpanded(phaseNumber) {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseNumber)) next.delete(phaseNumber);
      else next.add(phaseNumber);
      return next;
    });
  }

  function jumpToPhase(phaseNumber) {
    setExpandedPhases((prev) => new Set(prev).add(phaseNumber));
    requestAnimationFrame(() => {
      document
        .getElementById(`phase-${phaseNumber}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function openObjective() {
    if (!nextObjective) return;
    setActiveEntry(nextObjective);
  }

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex gap-6">
        <ProgressSpine
          phases={phases}
          completedSet={completedSet}
          currentPhaseNumber={nextObjective?.phase.phase_number}
          onJump={jumpToPhase}
        />

        <main className="flex-1 min-w-0">
          <Header
            meta={meta}
            totalDays={totalDays}
            completedCount={completedCount}
            phaseCount={phases.length}
            phasesCompleted={phasesCompleted}
            streak={streak}
            nextObjective={nextObjective}
            onOpenObjective={openObjective}
            onOpenInfo={() => setShowInfo(true)}
          />

          <SearchBar value={query} onChange={setQuery} />

          {isSearching ? (
            <div className="border border-line rounded-md bg-paper shadow-card p-2">
              <p className="font-mono text-[11px] tracking-wide text-ink-400 uppercase px-3 py-2">
                {searchResults.length} result{searchResults.length === 1 ? "" : "s"}
              </p>
              {searchResults.length === 0 ? (
                <p className="text-sm text-ink-500 px-3 pb-3">
                  Nothing matches "{query}". Try a different term.
                </p>
              ) : (
                <div className="space-y-0.5 pb-1">
                  {searchResults.map(({ day, phase }) => (
                    <DayRow
                      key={day.day}
                      day={day}
                      phase={phase}
                      isDone={completedSet.has(day.day)}
                      isCurrent={nextObjective?.day.day === day.day}
                      onToggle={toggleDay}
                      onOpen={(d, p) => setActiveEntry({ day: d, phase: p })}
                      showPhaseLabel
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {phases.map((phase) => (
                <PhaseCard
                  key={phase.phase_number}
                  phase={phase}
                  completedSet={completedSet}
                  nextObjectiveDay={nextObjective?.day.day}
                  isExpanded={expandedPhases.has(phase.phase_number)}
                  onToggleExpand={() => togglePhaseExpanded(phase.phase_number)}
                  onToggleDay={toggleDay}
                  onOpenDay={(d, p) => setActiveEntry({ day: d, phase: p })}
                />
              ))}
            </div>
          )}

          <footer className="mt-10 pb-6 text-center">
            <p className="font-mono text-[11px] text-ink-300 tracking-wide">
              {totalDays} DAYS · {phases.length} PHASES · BEGINNER → ELITE BACKEND ENGINEER
            </p>
          </footer>
        </main>
      </div>

      {activeEntry && (
        <DayDetailPanel
          entry={activeEntry}
          isDone={completedSet.has(activeEntry.day.day)}
          note={notes[activeEntry.day.day]}
          onClose={() => setActiveEntry(null)}
          onToggle={toggleDay}
          onSaveNote={setNote}
        />
      )}

      {showInfo && (
        <InfoPanel
          meta={meta}
          onClose={() => setShowInfo(false)}
          onResetProgress={() => {
            resetProgress();
            setShowInfo(false);
          }}
        />
      )}
    </div>
  );
}
