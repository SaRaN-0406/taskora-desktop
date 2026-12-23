import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calculator,
  Download,
  Droplets,
  Dumbbell,
  Heart,
  Lock,
  Plus,
  Scale,
  Trash2,
  Upload,
  Wallet,
} from "lucide-react";
import { AppData } from "../types";
import { getTodayISO } from "../utils/nlp";

interface MoneyProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
}

const EXPENSE_CATEGORIES = ["Food", "Travel", "Education", "Shopping", "Bills", "Personal"];
const INCOME_CATEGORIES = ["Salary", "Allowance & Stipend", "Freelance", "Other"];

export function MoneyWorkspace({ data, onMutate }: MoneyProps) {
  const currency = data.settings.currency_symbol || "₹";
  const [kind, setKind] = useState<"expense" | "income">("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(getTodayISO());
  const [description, setDescription] = useState("");

  // Calculators state
  const [calcTab, setCalcTab] = useState<"split" | "percent" | "interest" | "general">("split");
  const [splitTotal, setSplitTotal] = useState("1200");
  const [splitPeople, setSplitPeople] = useState("4");
  const [pctVal, setPctVal] = useState("15");
  const [pctOf, setPctOf] = useState("2000");
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("2");
  const [compound, setCompound] = useState(false);
  const [genExpr, setGenExpr] = useState("150 + 420");

  const totals = useMemo(() => {
    const income = data.transactions
      .filter((t) => t.kind === "income")
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = data.transactions
      .filter((t) => t.kind === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [data.transactions]);

  const byCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const t of data.transactions) {
      if (t.kind === "expense") {
        map[t.category] = (map[t.category] ?? 0) + t.amount;
      }
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [data.transactions]);

  const handleAddTxn = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!num || num <= 0) return;
    await onMutate("createTransaction", {
      kind,
      amount: num,
      category,
      date,
      description: description.trim(),
    });
    setAmount("");
    setDescription("");
  };

  const evalGeneral = () => {
    try {
      const sanitized = genExpr.replace(/[^0-9+\-*/().\s]/g, "");
      if (!sanitized) return "0";
      const val = Function(`"use strict"; return (${sanitized})`)();
      return Number.isFinite(val) ? String(val) : "Error";
    } catch {
      return "Error";
    }
  };

  const splitResult =
    (parseFloat(splitTotal) || 0) / Math.max(1, parseFloat(splitPeople) || 1);
  const pctResult = ((parseFloat(pctVal) || 0) / 100) * (parseFloat(pctOf) || 0);
  const p = parseFloat(principal) || 0;
  const r = (parseFloat(rate) || 0) / 100;
  const t = parseFloat(years) || 0;
  const interestTotal = compound ? p * Math.pow(1 + r, t) : p * (1 + r * t);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Money &amp; Finance</h1>
        <p className="text-[12.5px] text-zinc-400">
          Track income, expenses, category analytics, and financial calculators
        </p>
      </div>

      {/* A. Financial Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="neu-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>Available Balance</span>
            <Wallet className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-[26px] font-bold mt-2 text-orange-400">
            {currency}
            {totals.balance.toLocaleString()}
          </div>
        </div>
        <div className="neu-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>Total Income</span>
            <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-[26px] font-bold mt-2 text-emerald-400">
            {currency}
            {totals.income.toLocaleString()}
          </div>
        </div>
        <div className="neu-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>Total Expenses</span>
            <ArrowUpRight className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-[26px] font-bold mt-2 text-rose-400">
            {currency}
            {totals.expense.toLocaleString()}
          </div>
        </div>
      </div>

      {/* B & C. Add Income / Expense */}
      <form onSubmit={handleAddTxn} className="neu-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-6 gap-3">
        <div className="flex rounded-xl neu-inset p-1">
          <button
            type="button"
            onClick={() => {
              setKind("expense");
              setCategory(EXPENSE_CATEGORIES[0]);
            }}
            className={`flex-1 rounded-lg py-1.5 text-[12px] cursor-pointer ${
              kind === "expense" ? "bg-rose-500 text-white font-medium" : "text-zinc-400"
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => {
              setKind("income");
              setCategory(INCOME_CATEGORIES[0]);
            }}
            className={`flex-1 rounded-lg py-1.5 text-[12px] cursor-pointer ${
              kind === "income" ? "bg-emerald-500 text-white font-medium" : "text-zinc-400"
            }`}
          >
            Income
          </button>
        </div>

        <input
          type="number"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={`Amount (${currency})`}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        >
          {(kind === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description..."
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-medium text-[13px] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Save
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* D. Category Analysis & History */}
        <div className="neu-card rounded-2xl p-5 space-y-4">
          <h2 className="text-[15px] font-semibold">Category Spending</h2>
          <div className="space-y-3">
            {byCategory.map(([cat, val]) => {
              const pct = totals.expense > 0 ? Math.round((val / totals.expense) * 100) : 0;
              return (
                <div key={cat} className="space-y-1 text-[12px]">
                  <div className="flex justify-between">
                    <span>{cat}</span>
                    <span className="font-medium text-orange-400">
                      {currency}
                      {val.toLocaleString()} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full neu-inset overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="neu-card rounded-2xl p-5 space-y-3">
          <h2 className="text-[15px] font-semibold">Recent Transactions</h2>
          <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
            {data.transactions.map((txn) => (
              <div key={txn.id} className="neu-inset rounded-xl p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium truncate">
                    {txn.category}
                    {txn.description ? ` • ${txn.description}` : ""}
                  </div>
                  <div className="text-[11px] text-zinc-400">{txn.date}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-[13px] font-semibold ${
                      txn.kind === "income" ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {txn.kind === "income" ? "+" : "-"}
                    {currency}
                    {txn.amount.toLocaleString()}
                  </span>
                  <button
                    onClick={() => onMutate("deleteTransaction", { id: txn.id })}
                    className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* E. Money Calculators */}
        <div className="neu-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-orange-400" />
            <h2 className="text-[15px] font-semibold">Money Calculators</h2>
          </div>

          <div className="grid grid-cols-4 gap-1 text-[11px]">
            {(
              [
                ["split", "Split"],
                ["percent", "%"],
                ["interest", "Interest"],
                ["general", "General"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setCalcTab(k)}
                className={`py-1.5 rounded-lg cursor-pointer ${
                  calcTab === k ? "bg-orange-500 text-white font-medium" : "neu-inset text-zinc-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {calcTab === "split" && (
            <div className="space-y-3 text-[12.5px]">
              <input
                type="number"
                value={splitTotal}
                onChange={(e) => setSplitTotal(e.target.value)}
                placeholder="Total bill"
                className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <input
                type="number"
                value={splitPeople}
                onChange={(e) => setSplitPeople(e.target.value)}
                placeholder="People count"
                className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <div className="neu-inset rounded-xl p-3 text-center">
                <div className="text-zinc-400 text-[11px]">Per Person</div>
                <div className="text-[20px] font-bold text-orange-400">
                  {currency}
                  {splitResult.toFixed(2)}
                </div>
              </div>
            </div>
          )}

          {calcTab === "percent" && (
            <div className="space-y-3 text-[12.5px]">
              <input
                type="number"
                value={pctVal}
                onChange={(e) => setPctVal(e.target.value)}
                placeholder="Percentage (%)"
                className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <input
                type="number"
                value={pctOf}
                onChange={(e) => setPctOf(e.target.value)}
                placeholder="Of amount"
                className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <div className="neu-inset rounded-xl p-3 text-center">
                <div className="text-zinc-400 text-[11px]">Result</div>
                <div className="text-[20px] font-bold text-orange-400">
                  {currency}
                  {pctResult.toFixed(2)}
                </div>
              </div>
            </div>
          )}

          {calcTab === "interest" && (
            <div className="space-y-2.5 text-[12.5px]">
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                placeholder="Principal"
                className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  placeholder="Rate %"
                  className="neu-inset rounded-xl px-3 py-2 outline-none"
                />
                <input
                  type="number"
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  placeholder="Years"
                  className="neu-inset rounded-xl px-3 py-2 outline-none"
                />
              </div>
              <label className="flex items-center gap-2 text-[12px] text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={compound}
                  onChange={(e) => setCompound(e.target.checked)}
                  className="accent-orange-500"
                />
                Compound Interest
              </label>
              <div className="neu-inset rounded-xl p-3 text-center">
                <div className="text-zinc-400 text-[11px]">Final Amount</div>
                <div className="text-[20px] font-bold text-orange-400">
                  {currency}
                  {interestTotal.toFixed(2)}
                </div>
              </div>
            </div>
          )}

          {calcTab === "general" && (
            <div className="space-y-3 text-[12.5px]">
              <input
                type="text"
                value={genExpr}
                onChange={(e) => setGenExpr(e.target.value)}
                placeholder="e.g., (450 * 2) - 120"
                className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <div className="neu-inset rounded-xl p-3 text-center">
                <div className="text-zinc-400 text-[11px]">Result</div>
                <div className="text-[20px] font-bold text-orange-400">{evalGeneral()}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface HealthProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
  onOpenYoga?: () => void;
}

export function HealthWorkspace({ data, onMutate, onOpenYoga }: HealthProps) {
  const todayISO = getTodayISO();
  const latest = data.healthMeasurements[data.healthMeasurements.length - 1];
  const [weight, setWeight] = useState(String(latest?.weightKg ?? 68));
  const [height, setHeight] = useState(String(latest?.heightCm ?? 175));
  const [workoutTitle, setWorkoutTitle] = useState("");
  const [workoutMin, setWorkoutMin] = useState("30");
  const [workoutCal, setWorkoutCal] = useState("250");

  const bmi = useMemo(() => {
    const w = latest?.weightKg ?? 68;
    const hM = (latest?.heightCm ?? 175) / 100;
    return hM > 0 ? (w / (hM * hM)).toFixed(1) : "—";
  }, [latest]);

  const waterTracker = data.trackers.find((t) => t.id === "trk-water");
  const todayWater = data.trackerLogs
    .filter((l) => l.trackerId === "trk-water" && l.date === todayISO)
    .reduce((acc, l) => acc + l.value, 0);
  const waterTarget = waterTracker?.dailyTarget ?? 2000;
  const waterPct = Math.min(100, Math.round((todayWater / waterTarget) * 100));

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Health &amp; Wellness Report</h1>
        <p className="text-[12.5px] text-zinc-400">
          Body measurements, BMI, hydration tracking, and daily workouts
        </p>
      </div>

      {/* D. Health Report Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="neu-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>Weight &amp; BMI</span>
            <Scale className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-[24px] font-bold mt-2">
            {latest?.weightKg ?? 68} kg <span className="text-[14px] text-orange-400">• BMI {bmi}</span>
          </div>
        </div>

        <div className="neu-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>Water Today</span>
            <Droplets className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-[24px] font-bold mt-2 text-sky-400">
            {todayWater} / {waterTarget} ml ({waterPct}%)
          </div>
        </div>

        <div className="neu-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>Workouts Completed</span>
            <Heart className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-[24px] font-bold mt-2 text-emerald-400">
            {data.workouts.filter((w) => w.completed).length} / {data.workouts.length}
          </div>
        </div>

        <div className="neu-card rounded-2xl p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-zinc-400 text-[12px]">
            <span>AI Exercise Coach</span>
            <Dumbbell className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-end justify-between gap-2 mt-1">
            <div>
              <div className="text-[22px] font-bold text-orange-400">
                {(data.yogaSessions ?? []).length}{" "}
                <span className="text-[12px] font-normal text-zinc-400">sessions</span>
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">
                Yoga • Workouts • Breathing
              </div>
            </div>
            {onOpenYoga && (
              <button
                onClick={onOpenYoga}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white text-[11.5px] font-medium cursor-pointer shrink-0"
              >
                Launch Studio
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* A. Body Measurements */}
        <div className="neu-card rounded-2xl p-5 space-y-4">
          <h2 className="text-[15px] font-semibold">Body Measurements</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onMutate("addHealthMeasurement", {
                date: todayISO,
                weightKg: parseFloat(weight) || 68,
                heightCm: parseFloat(height) || 175,
                note: "Updated measurement",
              });
            }}
            className="space-y-3 text-[12.5px]"
          >
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Weight (kg)"
                className="neu-inset rounded-xl px-3 py-2 outline-none"
              />
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Height (cm)"
                className="neu-inset rounded-xl px-3 py-2 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-orange-500 text-white font-medium cursor-pointer"
            >
              Record Measurement
            </button>
          </form>

          <div className="space-y-1.5 max-h-40 overflow-y-auto text-[12px]">
            {data.healthMeasurements.map((m) => (
              <div key={m.id} className="neu-inset rounded-xl px-3 py-2 flex justify-between">
                <span className="text-zinc-400">{m.date}</span>
                <span>
                  {m.weightKg} kg • {m.heightCm} cm
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* B. Water Management */}
        <div className="neu-card rounded-2xl p-5 space-y-4">
          <h2 className="text-[15px] font-semibold">Water Management</h2>
          <div className="h-3 rounded-full neu-inset overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all"
              style={{ width: `${waterPct}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[250, 500, 750].map((ml) => (
              <button
                key={ml}
                onClick={() =>
                  onMutate("logTracker", {
                    trackerId: "trk-water",
                    date: todayISO,
                    value: ml,
                    note: "Quick hydration",
                  })
                }
                className="neu-btn py-2.5 rounded-xl text-[12.5px] font-medium text-sky-400 cursor-pointer"
              >
                +{ml} ml
              </button>
            ))}
          </div>
          <div className="text-[12px] text-zinc-400">
            Synced directly with your Trackers module and TaskOra AI Assistant.
          </div>
        </div>

        {/* C. Workout Management */}
        <div className="neu-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-orange-400" />
            <h2 className="text-[15px] font-semibold">Workout Management</h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!workoutTitle.trim()) return;
              onMutate("createWorkout", {
                title: workoutTitle.trim(),
                durationMin: parseInt(workoutMin, 10) || 30,
                calories: parseInt(workoutCal, 10) || 200,
                date: todayISO,
              });
              setWorkoutTitle("");
            }}
            className="space-y-2 text-[12.5px]"
          >
            <input
              type="text"
              value={workoutTitle}
              onChange={(e) => setWorkoutTitle(e.target.value)}
              placeholder="Workout activity..."
              className="w-full neu-inset rounded-xl px-3 py-2 outline-none"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                value={workoutMin}
                onChange={(e) => setWorkoutMin(e.target.value)}
                placeholder="Min"
                className="neu-inset rounded-xl px-3 py-1.5 outline-none"
              />
              <input
                type="number"
                value={workoutCal}
                onChange={(e) => setWorkoutCal(e.target.value)}
                placeholder="kcal"
                className="neu-inset rounded-xl px-3 py-1.5 outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-orange-500 text-white font-medium cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {data.workouts.map((wk) => (
              <div
                key={wk.id}
                onClick={() => onMutate("toggleWorkout", { id: wk.id })}
                className="neu-inset rounded-xl px-3 py-2 flex items-center justify-between text-[12px] cursor-pointer"
              >
                <span className={wk.completed ? "line-through text-zinc-500" : ""}>
                  {wk.title} ({wk.durationMin}m • {wk.calories} kcal)
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMutate("deleteWorkout", { id: wk.id });
                  }}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SettingsProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
  onToggleWidgets: () => Promise<unknown>;
  onToggleLock: () => Promise<unknown>;
  onToggleAutostart: (enabled: boolean) => Promise<unknown>;
  onExportBackup: () => Promise<boolean>;
  onImportBackup: () => Promise<boolean>;
}

export function SettingsWorkspace({
  data,
  onMutate,
  onToggleWidgets,
  onToggleLock,
  onToggleAutostart,
  onExportBackup,
  onImportBackup,
}: SettingsProps) {
  const s = data.settings;
  const set = (key: string, value: string) => onMutate("setSetting", { key, value });
  const [statusMsg, setStatusMsg] = useState("");

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Settings &amp; Configuration</h1>
        <p className="text-[12.5px] text-zinc-400">
          Profile, Appearance, Notifications, Security PIN, Storage Backup, AI, and Desktop Widgets
        </p>
      </div>

      {statusMsg && (
        <div className="rounded-xl bg-orange-500/15 border border-orange-500/40 px-4 py-2 text-[12.5px] text-orange-300">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* A. Profile */}
        <div className="neu-card rounded-2xl p-5 space-y-3">
          <h2 className="text-[15px] font-semibold">A. Profile</h2>
          <input
            type="text"
            defaultValue={s.profile_name || "Saran"}
            onBlur={(e) => set("profile_name", e.target.value)}
            placeholder="Display Name"
            className="w-full neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <input
            type="text"
            defaultValue={s.profile_subtitle || "Personal Life OS"}
            onBlur={(e) => set("profile_subtitle", e.target.value)}
            placeholder="Tagline"
            className="w-full neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
        </div>

        {/* B. Appearance */}
        <div className="neu-card rounded-2xl p-5 space-y-3">
          <h2 className="text-[15px] font-semibold">B. Appearance &amp; Widgets</h2>
          <div className="flex items-center justify-between text-[13px]">
            <span>Theme Mode</span>
            <div className="flex gap-2">
              {(["dark", "light"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => set("theme_mode", m)}
                  className={`px-3 py-1 rounded-lg capitalize cursor-pointer ${
                    (s.theme_mode || "dark") === m ? "bg-orange-500 text-white" : "neu-inset"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span>Desktop Widgets</span>
            <button onClick={onToggleWidgets} className="neu-btn px-3 py-1 rounded-lg text-orange-400 cursor-pointer">
              {s.widgets_visible !== "false" ? "Visible" : "Hidden"}
            </button>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span>Widget Position Lock</span>
            <button onClick={onToggleLock} className="neu-btn px-3 py-1 rounded-lg text-orange-400 cursor-pointer">
              {s.widgets_locked === "true" ? "Locked" : "Unlocked"}
            </button>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span>Start with Windows</span>
            <button
              onClick={() => onToggleAutostart(s.autostart !== "true")}
              className="neu-btn px-3 py-1 rounded-lg text-orange-400 cursor-pointer"
            >
              {s.autostart === "true" ? "Enabled" : "Disabled"}
            </button>
          </div>
        </div>

        {/* C & D. Notifications & Security */}
        <div className="neu-card rounded-2xl p-5 space-y-3">
          <h2 className="text-[15px] font-semibold">C. Notifications &amp; D. Security</h2>
          {[
            ["notify_tasks", "Task Reminder Notifications"],
            ["notify_events", "Event Notifications"],
            ["notify_reminders", "Recurring Reminders"],
          ].map(([key, label]) => (
            <label key={key} className="flex items-center justify-between text-[13px] cursor-pointer">
              <span>{label}</span>
              <input
                type="checkbox"
                checked={s[key] !== "false"}
                onChange={(e) => set(key, e.target.checked ? "true" : "false")}
                className="accent-orange-500 w-4 h-4"
              />
            </label>
          ))}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-3">
            <span className="text-[13px] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-orange-400" />
              App Lock PIN (blank = off)
            </span>
            <input
              type="password"
              defaultValue={s.app_pin || ""}
              onBlur={(e) => set("app_pin", e.target.value)}
              placeholder="4-digit PIN"
              className="w-28 neu-inset rounded-xl px-3 py-1 text-[12.5px] outline-none"
            />
          </div>
        </div>

        {/* E, F, G. Storage, AI & About */}
        <div className="neu-card rounded-2xl p-5 space-y-3">
          <h2 className="text-[15px] font-semibold">E. Storage, F. AI &amp; G. About</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={async () => {
                const ok = await onExportBackup();
                if (ok) setStatusMsg("Backup exported successfully.");
              }}
              className="neu-btn px-3.5 py-2 rounded-xl text-[12.5px] flex items-center gap-1.5 text-orange-400 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export SQLite JSON Backup
            </button>
            <button
              onClick={async () => {
                const ok = await onImportBackup();
                if (ok) setStatusMsg("Backup restored successfully.");
              }}
              className="neu-btn px-3.5 py-2 rounded-xl text-[12.5px] flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-4 h-4 text-orange-400" />
              Import Backup
            </button>
          </div>
          <label className="flex items-center justify-between text-[13px] cursor-pointer pt-1">
            <span>AI Voice Readout (TTS)</span>
            <input
              type="checkbox"
              checked={s.ai_tts === "true"}
              onChange={(e) => set("ai_tts", e.target.checked ? "true" : "false")}
              className="accent-orange-500 w-4 h-4"
            />
          </label>
          <div className="pt-2 border-t border-white/[0.06] text-[12px] text-zinc-400">
            <div className="font-medium text-zinc-200">TaskOra Desktop v2.0.0</div>
            <div>Offline-first Personal Life OS • SQLite + Electron + Floating Desktop Widgets</div>
          </div>
        </div>
      </div>
    </div>
  );
}
