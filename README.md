# The Elite Backend Engineer — Roadmap Tracker

A React app for tracking your progress through the 602-day, 23-phase
backend engineering roadmap (`src/data/roadmap.json`).

## What it does

- Every phase and day from the roadmap, browsable and searchable.
- Click a day to open its detail panel: what to learn, the practice task,
  and a journal box for writing the concept in your own words.
- Mark days complete — progress is saved to your browser's local storage,
  so it persists between sessions (nothing is sent anywhere).
- The vertical "progress spine" on the left is a scale of all 23 phases,
  sized by how many days each phase actually has, filled in as you complete
  days. Click a segment to jump to that phase.
- Full-text search across every day's topic, learning notes, and task.
- A "ground rules" panel with the setup checklist and daily habits from
  the roadmap's meta section.

## Running it

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

## Building for deployment

```bash
npm run build
```

This outputs a static site to `dist/`, which you can host anywhere
(Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.) — it's a fully
static app with no backend.

## Swapping in a different roadmap

Replace `src/data/roadmap.json` with any file matching this shape:

```json
{
  "title": "...",
  "subtitle": "...",
  "meta": {
    "total_days": 602,
    "before_day_1_setup": ["..."],
    "ground_rules": ["..."],
    "dsa_habit_note": "..."
  },
  "phases": [
    {
      "phase_number": 1,
      "name": "...",
      "description": "...",
      "day_range": "1-15",
      "day_count": 15,
      "days": [
        { "day": 1, "focus_topic": "...", "what_to_learn": "...", "practice_task": "..." }
      ]
    }
  ]
}
```

## Stack

Vite + React + Tailwind CSS + lucide-react icons. No backend, no auth,
no build step beyond the standard Vite build.
