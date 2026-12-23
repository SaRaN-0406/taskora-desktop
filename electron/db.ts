import fs from "node:fs";
import path from "node:path";
import initSqlJs, { Database } from "sql.js";

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  path: string;
  type: "file" | "image" | "audio" | "link";
}

function formatLocalISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function genId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export class ChronosDb {
  private db: Database;
  private dbPath: string;

  private constructor(db: Database, dbPath: string) {
    this.db = db;
    this.dbPath = dbPath;
  }

  static async create(userDataDir: string): Promise<ChronosDb> {
    fs.mkdirSync(userDataDir, { recursive: true });
    const dbPath = path.join(userDataDir, "chronos.db");

    const wasmPath = require.resolve("sql.js/dist/sql-wasm.wasm");
    const SQL = await initSqlJs({
      locateFile: () => wasmPath,
    });

    let db: Database;
    if (fs.existsSync(dbPath)) {
      const buf = fs.readFileSync(dbPath);
      db = new SQL.Database(buf);
    } else {
      db = new SQL.Database();
    }

    const instance = new ChronosDb(db, dbPath);
    instance.initSchema();
    instance.seedIfEmpty();
    instance.save();
    return instance;
  }

  private save(): void {
    const data = this.db.export();
    fs.writeFileSync(this.dbPath, Buffer.from(data));
  }

  private ensureColumn(table: string, col: string, def: string): void {
    const cols = this.queryAll<{ name: string }>(`PRAGMA table_info(${table})`);
    if (!cols.some((c) => c.name === col)) {
      this.db.run(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`);
    }
  }

  private initSchema(): void {
    this.db.run(`
      CREATE TABLE IF NOT EXISTS lists (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT NOT NULL DEFAULT '#F97316',
        icon TEXT NOT NULL DEFAULT 'folder',
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        notes TEXT NOT NULL DEFAULT '',
        completed INTEGER NOT NULL DEFAULT 0,
        start_date TEXT,
        due_date TEXT,
        reminder_time TEXT,
        priority TEXT NOT NULL DEFAULT 'none',
        tags TEXT NOT NULL DEFAULT '[]',
        recurrence TEXT NOT NULL DEFAULT 'none',
        list_id TEXT NOT NULL DEFAULT 'inbox',
        subtasks TEXT NOT NULL DEFAULT '[]',
        attachments TEXT NOT NULL DEFAULT '[]',
        plan_id TEXT,
        notified INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        color TEXT NOT NULL DEFAULT '#F97316',
        location TEXT NOT NULL DEFAULT '',
        notes TEXT NOT NULL DEFAULT '',
        attachments TEXT NOT NULL DEFAULT '[]',
        task_id TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS reminders (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        repeat_rule TEXT NOT NULL DEFAULT 'once',
        custom_days TEXT NOT NULL DEFAULT '[]',
        priority TEXT NOT NULL DEFAULT 'medium',
        completed INTEGER NOT NULL DEFAULT 0,
        snoozed_until TEXT,
        notified INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS notes (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'General',
        pinned INTEGER NOT NULL DEFAULT 0,
        favorite INTEGER NOT NULL DEFAULT 0,
        archived INTEGER NOT NULL DEFAULT 0,
        blocks TEXT NOT NULL DEFAULT '[]',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS modes (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        icon TEXT NOT NULL DEFAULT 'sparkles',
        color TEXT NOT NULL DEFAULT '#F97316',
        dnd INTEGER NOT NULL DEFAULT 0,
        mute_notifications INTEGER NOT NULL DEFAULT 0,
        allowed_apps TEXT NOT NULL DEFAULT '[]',
        active INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS routines (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        mode_id TEXT NOT NULL,
        days TEXT NOT NULL DEFAULT '[]',
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        schedule_type TEXT NOT NULL DEFAULT 'weekly',
        enabled INTEGER NOT NULL DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS courses (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        platform TEXT NOT NULL,
        url TEXT NOT NULL,
        color TEXT NOT NULL DEFAULT '#F97316'
      );

      CREATE TABLE IF NOT EXISTS plans (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        objective TEXT NOT NULL DEFAULT '',
        strategy TEXT NOT NULL DEFAULT '',
        timeline TEXT NOT NULL DEFAULT '',
        resources TEXT NOT NULL DEFAULT '',
        investment TEXT NOT NULL DEFAULT '',
        milestones TEXT NOT NULL DEFAULT '[]',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS trackers (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        unit TEXT NOT NULL DEFAULT 'units',
        daily_target REAL NOT NULL DEFAULT 1,
        color TEXT NOT NULL DEFAULT '#F97316',
        icon TEXT NOT NULL DEFAULT 'activity',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS tracker_logs (
        id TEXT PRIMARY KEY,
        tracker_id TEXT NOT NULL,
        date TEXT NOT NULL,
        value REAL NOT NULL DEFAULT 0,
        note TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS transactions (
        id TEXT PRIMARY KEY,
        kind TEXT NOT NULL,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS health_measurements (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL,
        weight_kg REAL NOT NULL,
        height_cm REAL NOT NULL,
        note TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS workouts (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        duration_min INTEGER NOT NULL DEFAULT 30,
        calories INTEGER NOT NULL DEFAULT 200,
        date TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        notes TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS radial_shortcuts (
        position INTEGER PRIMARY KEY,
        action_id TEXT NOT NULL,
        label TEXT NOT NULL,
        color TEXT NOT NULL DEFAULT '#F97316'
      );

      CREATE TABLE IF NOT EXISTS yoga_sessions (
        id TEXT PRIMARY KEY,
        pose_id TEXT NOT NULL,
        pose_name TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'yoga',
        asanas_practiced TEXT NOT NULL DEFAULT '[]',
        planned_hold_time_seconds INTEGER NOT NULL DEFAULT 30,
        actual_hold_time_seconds INTEGER NOT NULL DEFAULT 0,
        reps_completed INTEGER NOT NULL DEFAULT 0,
        cycles_completed INTEGER NOT NULL DEFAULT 0,
        calories_estimate REAL NOT NULL DEFAULT 0,
        accuracy_percentage INTEGER NOT NULL DEFAULT 0,
        started_at TEXT NOT NULL,
        ended_at TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `);

    // Backward-compatible column upgrades if an earlier chronos.db exists
    this.ensureColumn("tasks", "start_date", "TEXT");
    this.ensureColumn("tasks", "attachments", "TEXT NOT NULL DEFAULT '[]'");
    this.ensureColumn("tasks", "plan_id", "TEXT");
    this.ensureColumn("events", "location", "TEXT NOT NULL DEFAULT ''");
    this.ensureColumn("events", "attachments", "TEXT NOT NULL DEFAULT '[]'");
  }

  private queryAll<T = Record<string, unknown>>(sql: string, params: unknown[] = []): T[] {
    const stmt = this.db.prepare(sql);
    stmt.bind(params);
    const rows: T[] = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject() as T);
    }
    stmt.free();
    return rows;
  }

  private queryOne<T = Record<string, unknown>>(sql: string, params: unknown[] = []): T | null {
    const rows = this.queryAll<T>(sql, params);
    return rows.length > 0 ? rows[0] : null;
  }

  private count(table: string): number {
    return this.queryOne<{ c: number }>(`SELECT COUNT(*) AS c FROM ${table}`)?.c ?? 0;
  }

  private seedIfEmpty(): void {
    const now = new Date();
    const today = formatLocalISODate(now);
    const tomorrowD = new Date(now);
    tomorrowD.setDate(now.getDate() + 1);
    const tomorrow = formatLocalISODate(tomorrowD);
    const yesterdayD = new Date(now);
    yesterdayD.setDate(now.getDate() - 1);
    const yesterday = formatLocalISODate(yesterdayD);
    const nowIso = now.toISOString();

    if (this.count("lists") <= 3) {
      const folderSeeds = [
        ["work", "Work", "#D4A359", "briefcase", 1],
        ["college", "College", "#F97316", "graduation-cap", 2],
        ["projects", "Projects", "#A78BFA", "layers", 3],
        ["exams", "Exams", "#FB7185", "book-open", 4],
        ["personal", "Personal", "#60A5FA", "user", 5],
        ["important", "Important Tasks", "#FBBF24", "star", 6],
      ] as const;
      for (const [id, name, color, icon, sortOrder] of folderSeeds) {
        this.db.run(
          "INSERT OR IGNORE INTO lists (id, name, color, icon, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)",
          [id, name, color, icon, sortOrder, nowIso]
        );
      }
    }

    if (this.count("tasks") === 0) {
      const seedTasks = [
        [
          "task-seed-1",
          "Review design proposal",
          "Check typography, spacing, and warm accent tokens across desktop & widgets.",
          today,
          today,
          null,
          "high",
          JSON.stringify(["Design"]),
          "none",
          "projects",
          JSON.stringify([
            { id: "sub-1", title: "Verify acrylic blur contrast", completed: true },
            { id: "sub-2", title: "Sign off final mockups", completed: false },
          ]),
          null,
        ],
        [
          "task-seed-2",
          "Team sync",
          "Weekly sprint alignment with engineering and product.",
          today,
          today,
          "11:30",
          "medium",
          JSON.stringify(["Work", "Meeting"]),
          "weekly",
          "work",
          "[]",
          null,
        ],
        [
          "task-seed-3",
          "Complete electronics assignment",
          "Solve nodal analysis problems 1-8 and attach lab PDF.",
          today,
          tomorrow,
          "17:00",
          "high",
          JSON.stringify(["College", "Electronics"]),
          "none",
          "college",
          "[]",
          null,
        ],
        [
          "task-seed-4",
          "Python modules & functions practice",
          "Complete Coursera week 3 exercises.",
          today,
          today,
          null,
          "medium",
          JSON.stringify(["Python"]),
          "daily",
          "projects",
          "[]",
          "plan-python",
        ],
      ];

      for (const [id, title, notes, start, due, rem, prio, tags, rec, listId, subs, planId] of seedTasks) {
        this.db.run(
          `INSERT INTO tasks (id, title, notes, completed, start_date, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, attachments, plan_id, notified, created_at, updated_at)
           VALUES (?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, 0, ?, ?)`,
          [id, title, notes, start, due, rem, prio, tags, rec, listId, subs, planId, nowIso, nowIso]
        );
      }
    }

    if (this.count("events") === 0) {
      this.db.run(
        `INSERT INTO events (id, title, date, start_time, end_time, color, location, notes, attachments, task_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, ?)`,
        ["evt-seed-1", "Team sync", today, "11:30", "12:30", "#F97316", "Zoom Room A", "Weekly sprint alignment", "task-seed-2", nowIso]
      );
      this.db.run(
        `INSERT INTO events (id, title, date, start_time, end_time, color, location, notes, attachments, task_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, ?)`,
        ["evt-seed-2", "Project Presentation Prep", tomorrow, "14:00", "15:30", "#D4A359", "Seminar Hall 2", "Bring slides PDF", null, nowIso]
      );
    }

    if (this.count("reminders") === 0) {
      this.db.run(
        `INSERT INTO reminders (id, title, date, time, repeat_rule, custom_days, priority, completed, snoozed_until, notified, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, NULL, 0, ?)`,
        ["rem-1", "Drink morning water & vitamins", today, "08:00", "daily", "[]", "medium", nowIso]
      );
      this.db.run(
        `INSERT INTO reminders (id, title, date, time, repeat_rule, custom_days, priority, completed, snoozed_until, notified, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, NULL, 0, ?)`,
        ["rem-2", "Study Python for 45 mins", tomorrow, "06:00", "weekly", JSON.stringify(["Mon", "Tue", "Wed", "Thu", "Fri"]), "high", nowIso]
      );
    }

    if (this.count("notes") === 0) {
      this.db.run(
        `INSERT INTO notes (id, title, category, pinned, favorite, archived, blocks, created_at, updated_at)
         VALUES (?, ?, ?, 1, 1, 0, ?, ?, ?)`,
        [
          "note-eagle",
          "Eagle — Biology & Field Study",
          "Study Notes",
          JSON.stringify([
            { id: "b1", type: "heading", content: "Golden Eagle Overview" },
            {
              id: "b2",
              type: "text",
              content:
                "Eagles are large birds of prey in the family Accipitridae. Their keen eyesight enables spotting prey from over 3 km away.",
            },
            { id: "b3", type: "checklist", content: "Collect wing span reference measurements", checked: true },
            { id: "b4", type: "checklist", content: "Record acoustic call notes from sanctuary", checked: false },
            {
              id: "b5",
              type: "link",
              content: "Cornell Lab of Ornithology — Eagle Guide",
              meta: { url: "https://www.allaboutbirds.org" },
            },
          ]),
          nowIso,
          nowIso,
        ]
      );
      this.db.run(
        `INSERT INTO notes (id, title, category, pinned, favorite, archived, blocks, created_at, updated_at)
         VALUES (?, ?, ?, 0, 0, 0, ?, ?, ?)`,
        [
          "note-electronics",
          "Electronics Lecture 04 — Op-Amps",
          "College",
          JSON.stringify([
            { id: "b10", type: "heading", content: "Inverting vs Non-Inverting Amplifier" },
            { id: "b11", type: "text", content: "Gain for non-inverting stage: Av = 1 + (Rf / Rin). Remember virtual short assumption." },
          ]),
          nowIso,
          nowIso,
        ]
      );
    }

    if (this.count("modes") === 0) {
      const modes = [
        ["mode-study", "Study", "book-open", "#F97316", 1, 1, JSON.stringify(["VS Code", "Coursera", "PDF Reader"]), 0],
        ["mode-work", "Work", "briefcase", "#D4A359", 1, 0, JSON.stringify(["Slack", "Terminal", "Browser"]), 0],
        ["mode-sleep", "Sleep", "moon", "#818CF8", 1, 1, JSON.stringify(["Alarm"]), 0],
        ["mode-personal", "Personal", "home", "#34D399", 0, 0, JSON.stringify(["All Apps"]), 1],
        ["mode-exercise", "Exercise", "dumbbell", "#FB7185", 0, 0, JSON.stringify(["Spotify", "Timer"]), 0],
      ] as const;
      for (const [id, name, icon, color, dnd, mute, apps, active] of modes) {
        this.db.run(
          "INSERT INTO modes (id, name, icon, color, dnd, mute_notifications, allowed_apps, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
          [id, name, icon, color, dnd, mute, apps, active]
        );
      }
    }

    if (this.count("routines") === 0) {
      this.db.run(
        "INSERT INTO routines (id, name, mode_id, days, start_time, end_time, schedule_type, enabled) VALUES (?, ?, ?, ?, ?, ?, ?, 1)",
        ["rtn-1", "Morning Study Routine", "mode-study", JSON.stringify(["Mon", "Tue", "Wed", "Thu", "Fri"]), "07:00", "10:00", "weekly"]
      );
      this.db.run(
        "INSERT INTO routines (id, name, mode_id, days, start_time, end_time, schedule_type, enabled) VALUES (?, ?, ?, ?, ?, ?, ?, 1)",
        ["rtn-2", "Night Wind-Down", "mode-sleep", JSON.stringify(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]), "22:30", "06:30", "daily"]
      );
    }

    if (this.count("courses") === 0) {
      this.db.run(
        "INSERT INTO courses (id, title, platform, url, color) VALUES (?, ?, ?, ?, ?)",
        ["crs-1", "Python for Everybody", "Coursera", "https://www.coursera.org", "#F97316"]
      );
      this.db.run(
        "INSERT INTO courses (id, title, platform, url, color) VALUES (?, ?, ?, ?, ?)",
        ["crs-2", "Electronics Foundations", "LinkedIn Learning", "https://www.linkedin.com/learning", "#60A5FA"]
      );
    }

    if (this.count("plans") === 0) {
      this.db.run(
        `INSERT INTO plans (id, name, objective, strategy, timeline, resources, investment, milestones, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          "plan-python",
          "Learn Python",
          "Master Python programming for automation and backend engineering.",
          "Complete online Coursera specialization + build 3 real-world desktop scripts.",
          "3 months",
          "Laptop, internet, Coursera subscription, VS Code",
          "₹3,999 course fee",
          JSON.stringify([
            { id: "m1", title: "Basics & Control Flow", completed: true },
            { id: "m2", title: "Functions, Modules & OOP", completed: false },
            { id: "m3", title: "Capstone Automation Projects", completed: false },
          ]),
          nowIso,
        ]
      );
    }

    if (this.count("trackers") === 0) {
      this.db.run(
        "INSERT INTO trackers (id, name, unit, daily_target, color, icon, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["trk-water", "Water Intake", "ml", 2000, "#38BDF8", "droplets", nowIso]
      );
      this.db.run(
        "INSERT INTO trackers (id, name, unit, daily_target, color, icon, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["trk-study", "Study Hours", "hrs", 4, "#F97316", "book", nowIso]
      );
      this.db.run(
        "INSERT INTO trackers (id, name, unit, daily_target, color, icon, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["trk-sleep", "Sleep", "hrs", 8, "#A78BFA", "moon", nowIso]
      );

      this.db.run(
        "INSERT INTO tracker_logs (id, tracker_id, date, value, note, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        ["tlog-1", "trk-water", today, 1250, "Morning + afternoon hydration", nowIso]
      );
      this.db.run(
        "INSERT INTO tracker_logs (id, tracker_id, date, value, note, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        ["tlog-2", "trk-water", yesterday, 2000, "Target met", nowIso]
      );
      this.db.run(
        "INSERT INTO tracker_logs (id, tracker_id, date, value, note, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        ["tlog-3", "trk-study", today, 2.5, "Electronics + Python", nowIso]
      );
    }

    if (this.count("transactions") === 0) {
      this.db.run(
        "INSERT INTO transactions (id, kind, amount, category, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["txn-1", "income", 15000, "Allowance & Stipend", today, "Monthly student stipend", nowIso]
      );
      this.db.run(
        "INSERT INTO transactions (id, kind, amount, category, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["txn-2", "expense", 150, "Travel", today, "Metro & bus commute", nowIso]
      );
      this.db.run(
        "INSERT INTO transactions (id, kind, amount, category, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["txn-3", "expense", 420, "Food", yesterday, "Lunch with study group", nowIso]
      );
      this.db.run(
        "INSERT INTO transactions (id, kind, amount, category, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["txn-4", "expense", 899, "Education", yesterday, "Technical reference ebook", nowIso]
      );
    }

    if (this.count("health_measurements") === 0) {
      this.db.run(
        "INSERT INTO health_measurements (id, date, weight_kg, height_cm, note) VALUES (?, ?, ?, ?, ?)",
        ["hm-1", yesterday, 68.4, 175, "Morning weigh-in"]
      );
      this.db.run(
        "INSERT INTO health_measurements (id, date, weight_kg, height_cm, note) VALUES (?, ?, ?, ?, ?)",
        ["hm-2", today, 68.1, 175, "Post-run check"]
      );
    }

    if (this.count("workouts") === 0) {
      this.db.run(
        "INSERT INTO workouts (id, title, duration_min, calories, date, completed, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["wk-1", "Morning 5K Run", 32, 340, today, 1, "Good pace around park"]
      );
      this.db.run(
        "INSERT INTO workouts (id, title, duration_min, calories, date, completed, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ["wk-2", "Core & Mobility Flow", 20, 140, today, 0, "Evening recovery session"]
      );
    }

    if (this.count("radial_shortcuts") === 0) {
      const slots = [
        [0, "note", "Important Note", "#F97316"],
        [1, "event", "Event", "#FB923C"],
        [2, "reminder", "Reminder", "#FBBF24"],
        [3, "health", "Health Report", "#34D399"],
        [4, "modes", "Modes", "#A78BFA"],
        [5, "tasks", "Tasks", "#F97316"],
        [6, "trackers", "Tracker", "#38BDF8"],
        [7, "routines", "Routine", "#818CF8"],
        [8, "calendar", "Calendar", "#D4A359"],
        [9, "money", "Money", "#10B981"],
        [10, "ai", "AI Assistant", "#F472B6"],
        [11, "quick-add", "+ Add", "#F97316"],
      ] as const;
      for (const [pos, actionId, label, color] of slots) {
        this.db.run(
          "INSERT INTO radial_shortcuts (position, action_id, label, color) VALUES (?, ?, ?, ?)",
          [pos, actionId, label, color]
        );
      }
    }

    const defaults = [
      ["widgets_visible", "true"],
      ["widgets_locked", "false"],
      ["autostart", "false"],
      ["profile_name", "Saran"],
      ["profile_subtitle", "Personal Life OS"],
      ["theme_mode", "dark"],
      ["accent_color", "#F97316"],
      ["neumorphic_ui", "true"],
      ["currency_symbol", "₹"],
      ["app_pin", ""],
      ["notify_tasks", "true"],
      ["notify_events", "true"],
      ["notify_reminders", "true"],
      ["ai_auto_confirm", "true"],
      ["ai_tts", "false"],
    ];
    for (const [k, v] of defaults) {
      this.db.run("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)", [k, v]);
    }
  }

  private mapTaskRow(row: Record<string, unknown>) {
    return {
      id: String(row.id),
      title: String(row.title),
      notes: String(row.notes ?? ""),
      completed: Number(row.completed) !== 0,
      startDate: row.start_date ? String(row.start_date) : null,
      dueDate: row.due_date ? String(row.due_date) : null,
      reminderTime: row.reminder_time ? String(row.reminder_time) : null,
      priority: String(row.priority || "none"),
      tags: JSON.parse(String(row.tags || "[]")),
      recurrence: String(row.recurrence || "none"),
      listId: String(row.list_id || "inbox"),
      subtasks: JSON.parse(String(row.subtasks || "[]")),
      attachments: JSON.parse(String(row.attachments || "[]")),
      planId: row.plan_id ? String(row.plan_id) : null,
      notified: Number(row.notified) !== 0,
      createdAt: String(row.created_at),
      updatedAt: String(row.updated_at),
    };
  }

  getAllData() {
    const taskRows = this.queryAll(
      `SELECT * FROM tasks
       ORDER BY completed ASC,
                CASE WHEN due_date IS NULL THEN 1 ELSE 0 END,
                due_date ASC,
                CASE WHEN reminder_time IS NULL THEN 1 ELSE 0 END,
                reminder_time ASC,
                created_at DESC`
    );
    const eventRows = this.queryAll("SELECT * FROM events ORDER BY date ASC, start_time ASC");
    const listRows = this.queryAll("SELECT * FROM lists ORDER BY sort_order ASC, created_at ASC");
    const reminderRows = this.queryAll("SELECT * FROM reminders ORDER BY completed ASC, date ASC, time ASC");
    const noteRows = this.queryAll("SELECT * FROM notes ORDER BY pinned DESC, updated_at DESC");
    const modeRows = this.queryAll("SELECT * FROM modes");
    const routineRows = this.queryAll("SELECT * FROM routines");
    const courseRows = this.queryAll("SELECT * FROM courses");
    const planRows = this.queryAll("SELECT * FROM plans ORDER BY created_at DESC");
    const trackerRows = this.queryAll("SELECT * FROM trackers ORDER BY created_at ASC");
    const trackerLogRows = this.queryAll("SELECT * FROM tracker_logs ORDER BY date DESC, created_at DESC");
    const txnRows = this.queryAll("SELECT * FROM transactions ORDER BY date DESC, created_at DESC");
    const hmRows = this.queryAll("SELECT * FROM health_measurements ORDER BY date ASC");
    const workoutRows = this.queryAll("SELECT * FROM workouts ORDER BY date DESC");
    const radialRows = this.queryAll("SELECT * FROM radial_shortcuts ORDER BY position ASC");
    const yogaRows = this.queryAll("SELECT * FROM yoga_sessions ORDER BY started_at DESC");
    const settingRows = this.queryAll<{ key: string; value: string }>("SELECT key, value FROM settings");

    const settings: Record<string, string> = {};
    for (const s of settingRows) {
      settings[s.key] = s.value;
    }

    return {
      tasks: taskRows.map((r) => this.mapTaskRow(r)),
      events: eventRows.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        date: String(r.date),
        startTime: String(r.start_time),
        endTime: String(r.end_time),
        color: String(r.color || "#F97316"),
        location: String(r.location || ""),
        notes: String(r.notes || ""),
        attachments: JSON.parse(String(r.attachments || "[]")),
        taskId: r.task_id ? String(r.task_id) : null,
        createdAt: String(r.created_at),
      })),
      lists: listRows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        color: String(r.color || "#F97316"),
        icon: String(r.icon || "folder"),
        sortOrder: Number(r.sort_order ?? 0),
        createdAt: String(r.created_at),
      })),
      reminders: reminderRows.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        date: String(r.date),
        time: String(r.time),
        repeatRule: String(r.repeat_rule || "once"),
        customDays: JSON.parse(String(r.custom_days || "[]")),
        priority: String(r.priority || "medium"),
        completed: Number(r.completed) !== 0,
        snoozedUntil: r.snoozed_until ? String(r.snoozed_until) : null,
        notified: Number(r.notified) !== 0,
        createdAt: String(r.created_at),
      })),
      notes: noteRows.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        category: String(r.category || "General"),
        pinned: Number(r.pinned) !== 0,
        favorite: Number(r.favorite) !== 0,
        archived: Number(r.archived) !== 0,
        blocks: JSON.parse(String(r.blocks || "[]")),
        createdAt: String(r.created_at),
        updatedAt: String(r.updated_at),
      })),
      modes: modeRows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        icon: String(r.icon || "sparkles"),
        color: String(r.color || "#F97316"),
        dnd: Number(r.dnd) !== 0,
        muteNotifications: Number(r.mute_notifications) !== 0,
        allowedApps: JSON.parse(String(r.allowed_apps || "[]")),
        active: Number(r.active) !== 0,
      })),
      routines: routineRows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        modeId: String(r.mode_id),
        days: JSON.parse(String(r.days || "[]")),
        startTime: String(r.start_time),
        endTime: String(r.end_time),
        scheduleType: String(r.schedule_type || "weekly"),
        enabled: Number(r.enabled) !== 0,
      })),
      courses: courseRows.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        platform: String(r.platform),
        url: String(r.url),
        color: String(r.color || "#F97316"),
      })),
      plans: planRows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        objective: String(r.objective || ""),
        strategy: String(r.strategy || ""),
        timeline: String(r.timeline || ""),
        resources: String(r.resources || ""),
        investment: String(r.investment || ""),
        milestones: JSON.parse(String(r.milestones || "[]")),
        createdAt: String(r.created_at),
      })),
      trackers: trackerRows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        unit: String(r.unit || "units"),
        dailyTarget: Number(r.daily_target ?? 1),
        color: String(r.color || "#F97316"),
        icon: String(r.icon || "activity"),
        createdAt: String(r.created_at),
      })),
      trackerLogs: trackerLogRows.map((r) => ({
        id: String(r.id),
        trackerId: String(r.tracker_id),
        date: String(r.date),
        value: Number(r.value ?? 0),
        note: String(r.note || ""),
        createdAt: String(r.created_at),
      })),
      transactions: txnRows.map((r) => ({
        id: String(r.id),
        kind: String(r.kind) as "income" | "expense",
        amount: Number(r.amount),
        category: String(r.category),
        date: String(r.date),
        description: String(r.description || ""),
        createdAt: String(r.created_at),
      })),
      healthMeasurements: hmRows.map((r) => ({
        id: String(r.id),
        date: String(r.date),
        weightKg: Number(r.weight_kg),
        heightCm: Number(r.height_cm),
        note: String(r.note || ""),
      })),
      workouts: workoutRows.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        durationMin: Number(r.duration_min),
        calories: Number(r.calories),
        date: String(r.date),
        completed: Number(r.completed) !== 0,
        notes: String(r.notes || ""),
      })),
      radialShortcuts: radialRows.map((r) => ({
        position: Number(r.position),
        actionId: String(r.action_id),
        label: String(r.label),
        color: String(r.color || "#F97316"),
      })),
      yogaSessions: yogaRows.map((r) => ({
        id: String(r.id),
        poseId: String(r.pose_id),
        poseName: String(r.pose_name),
        category: String(r.category || "yoga"),
        asanasPracticed: JSON.parse(String(r.asanas_practiced || "[]")),
        plannedHoldTimeSeconds: Number(r.planned_hold_time_seconds ?? 30),
        actualHoldTimeSeconds: Number(r.actual_hold_time_seconds ?? 0),
        repsCompleted: Number(r.reps_completed ?? 0),
        cyclesCompleted: Number(r.cycles_completed ?? 0),
        caloriesEstimate: Number(r.calories_estimate ?? 0),
        accuracyPercentage: Number(r.accuracy_percentage ?? 0),
        startedAt: String(r.started_at),
        endedAt: String(r.ended_at),
        completed: Number(r.completed) !== 0,
      })),
      settings,
    };
  }

  createTask(input: Record<string, unknown>) {
    const id = genId("task");
    const nowIso = new Date().toISOString();
    const title = String(input.title || "Untitled Task");
    const notes = String(input.notes || "");
    const startDate = input.startDate ? String(input.startDate) : null;
    const dueDate = input.dueDate ? String(input.dueDate) : null;
    const reminderTime = input.reminderTime ? String(input.reminderTime) : null;
    const priority = String(input.priority || "none");
    const tags = Array.isArray(input.tags) ? input.tags : [];
    const recurrence = String(input.recurrence || "none");
    const listId = String(input.listId || "inbox");
    const subtasks = Array.isArray(input.subtasks) ? input.subtasks : [];
    const attachments = Array.isArray(input.attachments) ? input.attachments : [];
    const planId = input.planId ? String(input.planId) : null;

    this.db.run(
      `INSERT INTO tasks (id, title, notes, completed, start_date, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, attachments, plan_id, notified, created_at, updated_at)
       VALUES (?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
      [
        id,
        title,
        notes,
        startDate,
        dueDate,
        reminderTime,
        priority,
        JSON.stringify(tags),
        recurrence,
        listId,
        JSON.stringify(subtasks),
        JSON.stringify(attachments),
        planId,
        nowIso,
        nowIso,
      ]
    );
    this.save();
    return this.mapTaskRow(this.queryOne("SELECT * FROM tasks WHERE id = ?", [id])!);
  }

  updateTask(input: Record<string, unknown>): void {
    const row = this.queryOne("SELECT * FROM tasks WHERE id = ?", [input.id]);
    if (!row) return;
    const cur = this.mapTaskRow(row);
    const nowIso = new Date().toISOString();
    const nextDue = input.dueDate !== undefined ? input.dueDate : cur.dueDate;
    const nextRem = input.reminderTime !== undefined ? input.reminderTime : cur.reminderTime;
    const resetNotified = input.dueDate !== undefined || input.reminderTime !== undefined ? false : cur.notified;

    this.db.run(
      `UPDATE tasks
       SET title=?, notes=?, completed=?, start_date=?, due_date=?, reminder_time=?, priority=?, tags=?, recurrence=?, list_id=?, subtasks=?, attachments=?, plan_id=?, notified=?, updated_at=?
       WHERE id=?`,
      [
        input.title ?? cur.title,
        input.notes ?? cur.notes,
        (input.completed ?? cur.completed) ? 1 : 0,
        input.startDate !== undefined ? input.startDate : cur.startDate,
        nextDue,
        nextRem,
        input.priority ?? cur.priority,
        JSON.stringify(input.tags ?? cur.tags),
        input.recurrence ?? cur.recurrence,
        input.listId ?? cur.listId,
        JSON.stringify(input.subtasks ?? cur.subtasks),
        JSON.stringify(input.attachments ?? cur.attachments),
        input.planId !== undefined ? input.planId : cur.planId,
        resetNotified ? 1 : 0,
        nowIso,
        input.id,
      ]
    );
    this.save();
  }

  toggleTask(id: string): void {
    const nowIso = new Date().toISOString();
    this.db.run(
      "UPDATE tasks SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END, updated_at = ? WHERE id = ?",
      [nowIso, id]
    );
    this.save();
  }

  deleteTask(id: string): void {
    this.db.run("DELETE FROM tasks WHERE id = ?", [id]);
    this.save();
  }

  createEvent(input: Record<string, unknown>) {
    const id = genId("evt");
    const nowIso = new Date().toISOString();
    this.db.run(
      `INSERT INTO events (id, title, date, start_time, end_time, color, location, notes, attachments, task_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        String(input.title || "Event"),
        String(input.date || formatLocalISODate(new Date())),
        String(input.startTime || "09:00"),
        String(input.endTime || "10:00"),
        String(input.color || "#F97316"),
        String(input.location || ""),
        String(input.notes || ""),
        JSON.stringify(Array.isArray(input.attachments) ? input.attachments : []),
        input.taskId ? String(input.taskId) : null,
        nowIso,
      ]
    );
    this.save();
    return this.queryOne("SELECT * FROM events WHERE id = ?", [id]);
  }

  deleteEvent(id: string): void {
    this.db.run("DELETE FROM events WHERE id = ?", [id]);
    this.save();
  }

  scheduleTaskOnCalendar(taskId: string, date: string, startTime: string, endTime: string): void {
    const row = this.queryOne<{ title: string }>("SELECT title FROM tasks WHERE id = ?", [taskId]);
    if (!row) return;
    const nowIso = new Date().toISOString();
    this.db.run(
      "UPDATE tasks SET due_date = ?, reminder_time = ?, notified = 0, updated_at = ? WHERE id = ?",
      [date, startTime, nowIso, taskId]
    );
    this.db.run(
      `INSERT INTO events (id, title, date, start_time, end_time, color, location, notes, attachments, task_id, created_at)
       VALUES (?, ?, ?, ?, ?, '#F97316', '', '', '[]', ?, ?)`,
      [genId("evt"), row.title, date, startTime, endTime, taskId, nowIso]
    );
    this.save();
  }

  createList(name: string, color: string, icon = "folder") {
    const id = genId("list");
    const nowIso = new Date().toISOString();
    const maxRow = this.queryOne<{ m: number }>("SELECT COALESCE(MAX(sort_order), 0) AS m FROM lists");
    const sortOrder = (maxRow?.m ?? 0) + 1;
    this.db.run(
      "INSERT INTO lists (id, name, color, icon, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      [id, name, color, icon, sortOrder, nowIso]
    );
    this.save();
    return { id, name, color, icon, sortOrder, createdAt: nowIso };
  }

  deleteList(id: string): void {
    this.db.run("UPDATE tasks SET list_id = 'inbox' WHERE list_id = ?", [id]);
    this.db.run("DELETE FROM lists WHERE id = ?", [id]);
    this.save();
  }

  getSetting(key: string, fallback = ""): string {
    const row = this.queryOne<{ value: string }>("SELECT value FROM settings WHERE key = ?", [key]);
    return row ? row.value : fallback;
  }

  setSetting(key: string, value: string): void {
    this.db.run(
      "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
      [key, value]
    );
    this.save();
  }

  mutate(action: string, p: Record<string, unknown> = {}): unknown {
    const nowIso = new Date().toISOString();
    const today = formatLocalISODate(new Date());

    switch (action) {
      // Reminders
      case "createReminder": {
        const id = genId("rem");
        this.db.run(
          `INSERT INTO reminders (id, title, date, time, repeat_rule, custom_days, priority, completed, snoozed_until, notified, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 0, NULL, 0, ?)`,
          [
            id,
            String(p.title || "Reminder"),
            String(p.date || today),
            String(p.time || "09:00"),
            String(p.repeatRule || "once"),
            JSON.stringify(p.customDays ?? []),
            String(p.priority || "medium"),
            nowIso,
          ]
        );
        this.save();
        return id;
      }
      case "toggleReminder": {
        this.db.run("UPDATE reminders SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END WHERE id = ?", [p.id]);
        this.save();
        return true;
      }
      case "snoozeReminder": {
        this.db.run("UPDATE reminders SET date = ?, time = ?, notified = 0 WHERE id = ?", [p.date, p.time, p.id]);
        this.save();
        return true;
      }
      case "deleteReminder": {
        this.db.run("DELETE FROM reminders WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Notes
      case "createNote": {
        const id = genId("note");
        this.db.run(
          "INSERT INTO notes (id, title, category, pinned, favorite, archived, blocks, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)",
          [
            id,
            String(p.title || "Untitled Note"),
            String(p.category || "General"),
            p.pinned ? 1 : 0,
            p.favorite ? 1 : 0,
            JSON.stringify(p.blocks ?? [{ id: genId("blk"), type: "text", content: "" }]),
            nowIso,
            nowIso,
          ]
        );
        this.save();
        return id;
      }
      case "updateNote": {
        this.db.run(
          "UPDATE notes SET title=?, category=?, pinned=?, favorite=?, archived=?, blocks=?, updated_at=? WHERE id=?",
          [
            String(p.title || "Untitled Note"),
            String(p.category || "General"),
            p.pinned ? 1 : 0,
            p.favorite ? 1 : 0,
            p.archived ? 1 : 0,
            JSON.stringify(p.blocks ?? []),
            nowIso,
            p.id,
          ]
        );
        this.save();
        return true;
      }
      case "deleteNote": {
        this.db.run("DELETE FROM notes WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Modes & Routines & Courses
      case "activateMode": {
        this.db.run("UPDATE modes SET active = 0");
        this.db.run("UPDATE modes SET active = 1 WHERE id = ?", [p.id]);
        this.save();
        return true;
      }
      case "createMode": {
        const id = genId("mode");
        this.db.run(
          "INSERT INTO modes (id, name, icon, color, dnd, mute_notifications, allowed_apps, active) VALUES (?, ?, ?, ?, ?, ?, ?, 0)",
          [id, String(p.name || "Custom Mode"), "sparkles", String(p.color || "#F97316"), p.dnd ? 1 : 0, p.muteNotifications ? 1 : 0, JSON.stringify(p.allowedApps ?? []), ]
        );
        this.save();
        return id;
      }
      case "createRoutine": {
        const id = genId("rtn");
        this.db.run(
          "INSERT INTO routines (id, name, mode_id, days, start_time, end_time, schedule_type, enabled) VALUES (?, ?, ?, ?, ?, ?, ?, 1)",
          [id, String(p.name || "Routine"), String(p.modeId || "mode-study"), JSON.stringify(p.days ?? ["Mon", "Tue", "Wed", "Thu", "Fri"]), String(p.startTime || "08:00"), String(p.endTime || "10:00"), String(p.scheduleType || "weekly")]
        );
        this.save();
        return id;
      }
      case "toggleRoutine": {
        this.db.run("UPDATE routines SET enabled = CASE WHEN enabled = 0 THEN 1 ELSE 0 END WHERE id = ?", [p.id]);
        this.save();
        return true;
      }
      case "deleteRoutine": {
        this.db.run("DELETE FROM routines WHERE id = ?", [p.id]);
        this.save();
        return true;
      }
      case "createCourse": {
        const id = genId("crs");
        this.db.run("INSERT INTO courses (id, title, platform, url, color) VALUES (?, ?, ?, ?, ?)", [
          id,
          String(p.title || "Course"),
          String(p.platform || "Web"),
          String(p.url || "https://coursera.org"),
          String(p.color || "#F97316"),
        ]);
        this.save();
        return id;
      }
      case "deleteCourse": {
        this.db.run("DELETE FROM courses WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Plans
      case "createPlan": {
        const id = genId("plan");
        this.db.run(
          "INSERT INTO plans (id, name, objective, strategy, timeline, resources, investment, milestones, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
          [
            id,
            String(p.name || "New Plan"),
            String(p.objective || ""),
            String(p.strategy || ""),
            String(p.timeline || ""),
            String(p.resources || ""),
            String(p.investment || ""),
            JSON.stringify(p.milestones ?? []),
            nowIso,
          ]
        );
        this.save();
        return id;
      }
      case "updatePlan": {
        this.db.run(
          "UPDATE plans SET name=?, objective=?, strategy=?, timeline=?, resources=?, investment=?, milestones=? WHERE id=?",
          [
            String(p.name || "Plan"),
            String(p.objective || ""),
            String(p.strategy || ""),
            String(p.timeline || ""),
            String(p.resources || ""),
            String(p.investment || ""),
            JSON.stringify(p.milestones ?? []),
            p.id,
          ]
        );
        this.save();
        return true;
      }
      case "deletePlan": {
        this.db.run("DELETE FROM plans WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Trackers
      case "createTracker": {
        const id = genId("trk");
        this.db.run(
          "INSERT INTO trackers (id, name, unit, daily_target, color, icon, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [id, String(p.name || "Habit"), String(p.unit || "units"), Number(p.dailyTarget ?? 1), String(p.color || "#F97316"), String(p.icon || "activity"), nowIso]
        );
        this.save();
        return id;
      }
      case "logTracker": {
        const id = genId("tlog");
        this.db.run(
          "INSERT INTO tracker_logs (id, tracker_id, date, value, note, created_at) VALUES (?, ?, ?, ?, ?, ?)",
          [id, String(p.trackerId), String(p.date || today), Number(p.value ?? 0), String(p.note || ""), nowIso]
        );
        this.save();
        return id;
      }
      case "deleteTracker": {
        this.db.run("DELETE FROM tracker_logs WHERE tracker_id = ?", [p.id]);
        this.db.run("DELETE FROM trackers WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Money
      case "createTransaction": {
        const id = genId("txn");
        this.db.run(
          "INSERT INTO transactions (id, kind, amount, category, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [id, String(p.kind || "expense"), Number(p.amount ?? 0), String(p.category || "Personal"), String(p.date || today), String(p.description || ""), nowIso]
        );
        this.save();
        return id;
      }
      case "deleteTransaction": {
        this.db.run("DELETE FROM transactions WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Health
      case "addHealthMeasurement": {
        const id = genId("hm");
        this.db.run(
          "INSERT INTO health_measurements (id, date, weight_kg, height_cm, note) VALUES (?, ?, ?, ?, ?)",
          [id, String(p.date || today), Number(p.weightKg ?? 70), Number(p.heightCm ?? 175), String(p.note || "")]
        );
        this.save();
        return id;
      }
      case "createWorkout": {
        const id = genId("wk");
        this.db.run(
          "INSERT INTO workouts (id, title, duration_min, calories, date, completed, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [id, String(p.title || "Workout"), Number(p.durationMin ?? 30), Number(p.calories ?? 200), String(p.date || today), p.completed ? 1 : 0, String(p.notes || "")]
        );
        this.save();
        return id;
      }
      case "toggleWorkout": {
        this.db.run("UPDATE workouts SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END WHERE id = ?", [p.id]);
        this.save();
        return true;
      }
      case "deleteWorkout": {
        this.db.run("DELETE FROM workouts WHERE id = ?", [p.id]);
        this.save();
        return true;
      }

      // Radial Shortcuts
      case "updateRadialShortcut": {
        this.db.run(
          "INSERT INTO radial_shortcuts (position, action_id, label, color) VALUES (?, ?, ?, ?) ON CONFLICT(position) DO UPDATE SET action_id=excluded.action_id, label=excluded.label, color=excluded.color",
          [Number(p.position), String(p.actionId), String(p.label), String(p.color || "#F97316")]
        );
        this.save();
        return true;
      }

      // Settings batch
      case "setSetting": {
        this.setSetting(String(p.key), String(p.value));
        return true;
      }

      // Update Event
      case "updateEvent": {
        this.db.run(
          "UPDATE events SET title=?, date=?, start_time=?, end_time=?, color=?, location=?, notes=? WHERE id=?",
          [String(p.title), String(p.date), String(p.startTime), String(p.endTime), String(p.color || "#F97316"), String(p.location || ""), String(p.notes || ""), p.id]
        );
        this.save();
        return true;
      }

      // Yoga AI Sessions
      case "saveYogaSession": {
        const id = p.id ? String(p.id) : genId("yoga");
        const actualSec = Number(p.actualHoldTimeSeconds ?? 0);
        const cal = Number(p.caloriesEstimate ?? 0);
        const poseName = String(p.poseName || "Yoga Practice");
        this.db.run(
          `INSERT INTO yoga_sessions (id, pose_id, pose_name, category, asanas_practiced, planned_hold_time_seconds, actual_hold_time_seconds, reps_completed, cycles_completed, calories_estimate, accuracy_percentage, started_at, ended_at, completed)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            id,
            String(p.poseId || ""),
            poseName,
            String(p.category || "yoga"),
            JSON.stringify(p.asanasPracticed ?? []),
            Number(p.plannedHoldTimeSeconds ?? 30),
            actualSec,
            Number(p.repsCompleted ?? 0),
            Number(p.cyclesCompleted ?? 0),
            cal,
            Number(p.accuracyPercentage ?? 0),
            String(p.startedAt || nowIso),
            String(p.endedAt || nowIso),
            p.completed === false ? 0 : 1,
          ]
        );
        // Also record in TaskOra Health workouts for unified wellness tracking
        const mins = Math.max(1, Math.round(actualSec / 60));
        this.db.run(
          "INSERT INTO workouts (id, title, duration_min, calories, date, completed, notes) VALUES (?, ?, ?, ?, ?, 1, ?)",
          [genId("wk"), `Yoga AI: ${poseName}`, mins, Math.round(cal), today, `Accuracy: ${Number(p.accuracyPercentage ?? 0)}%`]
        );
        this.save();
        return id;
      }
      case "clearYogaSessions": {
        this.db.run("DELETE FROM yoga_sessions");
        this.save();
        return true;
      }

      default:
        throw new Error(`Unknown db action: ${action}`);
    }
  }

  exportJson(): string {
    return JSON.stringify(this.getAllData(), null, 2);
  }

  importJson(rawJson: string): void {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid backup file");

    // Restore settings and primary tables safely
    if (Array.isArray(parsed.lists)) {
      this.db.run("DELETE FROM lists");
      for (const l of parsed.lists) {
        this.db.run("INSERT INTO lists (id, name, color, icon, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)", [l.id, l.name, l.color, l.icon, l.sortOrder ?? 0, l.createdAt ?? new Date().toISOString()]);
      }
    }
    if (Array.isArray(parsed.tasks)) {
      this.db.run("DELETE FROM tasks");
      for (const t of parsed.tasks) {
        this.db.run(
          "INSERT INTO tasks (id, title, notes, completed, start_date, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, attachments, plan_id, notified, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
          [t.id, t.title, t.notes ?? "", t.completed ? 1 : 0, t.startDate ?? null, t.dueDate ?? null, t.reminderTime ?? null, t.priority ?? "none", JSON.stringify(t.tags ?? []), t.recurrence ?? "none", t.listId ?? "inbox", JSON.stringify(t.subtasks ?? []), JSON.stringify(t.attachments ?? []), t.planId ?? null, t.notified ? 1 : 0, t.createdAt ?? new Date().toISOString(), t.updatedAt ?? new Date().toISOString()]
        );
      }
    }
    if (Array.isArray(parsed.notes)) {
      this.db.run("DELETE FROM notes");
      for (const n of parsed.notes) {
        this.db.run("INSERT INTO notes (id, title, category, pinned, favorite, archived, blocks, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", [n.id, n.title, n.category, n.pinned ? 1 : 0, n.favorite ? 1 : 0, n.archived ? 1 : 0, JSON.stringify(n.blocks ?? []), n.createdAt, n.updatedAt]);
      }
    }
    if (Array.isArray(parsed.transactions)) {
      this.db.run("DELETE FROM transactions");
      for (const x of parsed.transactions) {
        this.db.run("INSERT INTO transactions (id, kind, amount, category, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)", [x.id, x.kind, x.amount, x.category, x.date, x.description ?? "", x.createdAt]);
      }
    }
    if (parsed.settings && typeof parsed.settings === "object") {
      for (const [k, v] of Object.entries(parsed.settings)) {
        this.setSetting(k, String(v));
      }
    }
    this.save();
  }

  popDueReminders(dateStr: string, timeStr: string): Array<{ id: string; title: string; kind: string }> {
    const dueTasks = this.queryAll<{ id: string; title: string }>(
      "SELECT id, title FROM tasks WHERE completed = 0 AND notified = 0 AND due_date = ? AND reminder_time = ?",
      [dateStr, timeStr]
    );
    const dueReminders = this.queryAll<{ id: string; title: string }>(
      "SELECT id, title FROM reminders WHERE completed = 0 AND notified = 0 AND date = ? AND time = ?",
      [dateStr, timeStr]
    );

    const out: Array<{ id: string; title: string; kind: string }> = [];
    for (const item of dueTasks) {
      this.db.run("UPDATE tasks SET notified = 1 WHERE id = ?", [item.id]);
      out.push({ ...item, kind: "Task" });
    }
    for (const item of dueReminders) {
      this.db.run("UPDATE reminders SET notified = 1 WHERE id = ?", [item.id]);
      out.push({ ...item, kind: "Reminder" });
    }
    if (out.length > 0) this.save();
    return out;
  }
}
