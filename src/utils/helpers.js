export function padDay(n) {
  return String(n).padStart(3, "0");
}

export function getNextObjective(phases, completedSet) {
  for (const phase of phases) {
    for (const day of phase.days) {
      if (!completedSet.has(day.day)) {
        return { day, phase };
      }
    }
  }
  return null; // everything complete
}

export function getPhaseProgress(phase, completedSet) {
  const done = phase.days.filter((d) => completedSet.has(d.day)).length;
  return { done, total: phase.days.length, pct: done / phase.days.length };
}

export function getCurrentStreak(completedSet, totalDays) {
  // consecutive completed days counting up from day 1
  let streak = 0;
  for (let i = 1; i <= totalDays; i++) {
    if (completedSet.has(i)) streak++;
    else break;
  }
  return streak;
}

export function searchDays(phases, query) {
  const q = query.toLowerCase();
  if (!q) return [];
  const results = [];
  for (const phase of phases) {
    for (const day of phase.days) {
      const haystack = `${day.focus_topic} ${day.what_to_learn} ${day.practice_task}`.toLowerCase();
      if (haystack.includes(q)) {
        results.push({ day, phase });
      }
    }
  }
  return results;
}
