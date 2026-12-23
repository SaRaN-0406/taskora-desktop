# TaskOra Desktop

An all-in-one Windows 11 personal life management & productivity desktop application built with **Electron**, **React**, **TypeScript**, **Tailwind CSS**, and **SQLite (`sql.js`)**, featuring floating desktop widgets, global quick-capture, an offline AI assistant, and an integrated **AI Exercise Coach** (Workouts, Yoga & Breathing with live MediaPipe pose detection).

## Features

- **Multi-Window Architecture**
  - **Main App Window**: Frameless dark/light neumorphic interface that minimizes to the Windows System Tray.
  - **Floating Desktop Widgets**: Independent translucent acrylic Calendar & Tasks widgets pinned to the desktop layer (stays visible on `Win + D` and out of `Alt + Tab`).
  - **Real-Time Sync**: Shared local SQLite database with IPC broadcasts across all windows.
- **Unified Productivity Modules**
  - **Home Dashboard**, **Tasks** (folders, 2-column card matrix, subtasks, priorities, recurring rules), **Notes & Study** (rich multimedia notes), **Full Calendar**, **Events**, **Reminders**, **Modes & Routines**, **Plans**, and **Trackers**.
  - **Money**: Balance dashboard, income/expense tracking, category breakdown, and built-in calculators (Split, Percentage, Interest, General).
  - **Health**: Body measurements, BMI, hydration tracking, workout log, and **AI Exercise Coach**.
  - **Wolf Radial Action Menu**: Customizable 12-slot rotating radial launcher.
  - **Global Quick-Capture**: `Ctrl + Shift + Space` Spotlight bar with natural language parsing.
  - **Offline AI Assistant**: Natural language command processing for tasks, events, reminders, expenses, water intake, and exercise summaries.
- **AI Exercise Coach (Workouts, Yoga & Breathing)**
  - 80+ guided activities across **Workouts**, **Yoga**, and **Breathing**.
  - **Live AI Coach**: Real-time MediaPipe pose landmark detection, skeleton overlay, form-gated timer, rep counter, breathing pacer with audio chimes, voice coaching, hands-free voice commands, and instant replay.
  - **Image Analyzer**: Upload any workout or yoga photo for pose classification and skeleton evaluation.
  - **Weekly Planner & Session History**: Synced directly into TaskOra Health workouts.

## Tech Stack

- **Desktop Runtime**: Electron 35 + Win32 desktop pinning (`koffi`)
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Vite 6, Lucide Icons
- **Database**: SQLite via `sql.js`
- **Pose Detection**: MediaPipe Pose (bundled offline under `public/mediapipe/pose/`)

## Getting Started

```bash
# Install dependencies
npm install

# Build renderer and Electron main process
npm run build

# Run the desktop app
npx electron .
```

## Notes

- Tauri scaffolding is also present under `src-tauri/`, while the active Windows desktop build uses Electron.
- Local runtime database files (`*.db`), `node_modules/`, and build outputs (`dist/`, `dist-electron/`) are excluded via `.gitignore`.
