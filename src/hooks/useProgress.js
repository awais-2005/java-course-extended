import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "elite-backend-roadmap-progress-v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedDays: [], notes: {} };
    const parsed = JSON.parse(raw);
    return {
      completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
      notes: typeof parsed.notes === "object" && parsed.notes !== null ? parsed.notes : {},
    };
  } catch {
    return { completedDays: [], notes: {} };
  }
}

export function useProgress() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable — progress just won't persist this session
    }
  }, [state]);

  const completedSet = new Set(state.completedDays);

  const toggleDay = useCallback((dayNumber) => {
    setState((prev) => {
      const isDone = prev.completedDays.includes(dayNumber);
      const completedDays = isDone
        ? prev.completedDays.filter((d) => d !== dayNumber)
        : [...prev.completedDays, dayNumber];
      return { ...prev, completedDays };
    });
  }, []);

  const markUpTo = useCallback((dayNumber) => {
    setState((prev) => {
      const days = new Set(prev.completedDays);
      for (let i = 1; i <= dayNumber; i++) days.add(i);
      return { ...prev, completedDays: Array.from(days) };
    });
  }, []);

  const setNote = useCallback((dayNumber, text) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [dayNumber]: text },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState({ completedDays: [], notes: {} });
  }, []);

  return {
    completedSet,
    completedCount: state.completedDays.length,
    notes: state.notes,
    toggleDay,
    markUpTo,
    setNote,
    resetProgress,
  };
}
