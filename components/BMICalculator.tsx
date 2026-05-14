"use client";

import { useState } from "react";

type Unit = "metric" | "imperial";

interface BMIResult {
  value: number;
  category: string;
  color: string;
  description: string;
}

function calcBMI(unit: Unit, weight: number, heightCm: number, heightFt: number, heightIn: number): BMIResult | null {
  let bmi: number;

  if (unit === "metric") {
    if (!weight || !heightCm) return null;
    const hm = heightCm / 100;
    bmi = weight / (hm * hm);
  } else {
    if (!weight || (!heightFt && !heightIn)) return null;
    const totalIn = heightFt * 12 + heightIn;
    bmi = (703 * weight) / (totalIn * totalIn);
  }

  if (!isFinite(bmi) || bmi <= 0) return null;

  if (bmi < 18.5) return { value: bmi, category: "Underweight", color: "#60A5FA", description: "BMI below 18.5" };
  if (bmi < 25)   return { value: bmi, category: "Normal weight", color: "#34D399", description: "BMI 18.5 – 24.9" };
  if (bmi < 30)   return { value: bmi, category: "Overweight", color: "#FBBF24", description: "BMI 25 – 29.9" };
  return           { value: bmi, category: "Obese", color: "#F87171", description: "BMI 30 or above" };
}

const SCALE_STOPS = [
  { label: "Under", range: "< 18.5", color: "#60A5FA", pct: 0 },
  { label: "Normal", range: "18.5–25", color: "#34D399", pct: 25 },
  { label: "Over", range: "25–30", color: "#FBBF24", pct: 62.5 },
  { label: "Obese", range: "≥ 30", color: "#F87171", pct: 78 },
];

function bmiToPercent(bmi: number) {
  // Map BMI 10–45 to 0–100% for the scale bar
  return Math.min(100, Math.max(0, ((bmi - 10) / 35) * 100));
}

export function BMICalculator() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [weight, setWeight] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [result, setResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState("");

  function handleCalculate() {
    setError("");
    const w = parseFloat(weight);
    const hcm = parseFloat(heightCm);
    const hft = parseFloat(heightFt) || 0;
    const hin = parseFloat(heightIn) || 0;

    if (isNaN(w) || w <= 0) { setError("Enter a valid weight."); return; }
    if (unit === "metric" && (isNaN(hcm) || hcm <= 0)) { setError("Enter a valid height."); return; }
    if (unit === "imperial" && hft <= 0 && hin <= 0) { setError("Enter a valid height."); return; }

    const r = calcBMI(unit, w, hcm, hft, hin);
    if (!r) { setError("Could not calculate. Check your inputs."); return; }
    setResult(r);
  }

  function handleReset() {
    setWeight(""); setHeightCm(""); setHeightFt(""); setHeightIn("");
    setResult(null); setError("");
  }

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold text-dk-body mb-1">BMI Calculator</h1>
        <p className="text-dk-muted text-sm">Body Mass Index</p>
      </div>

      {/* Card */}
      <div className="bg-dk-surface-raised rounded-lg shadow-dk-lg border border-dk-border p-6 space-y-5">

        {/* Unit toggle */}
        <div className="flex rounded-md overflow-hidden border border-dk-border text-sm font-medium">
          {(["metric", "imperial"] as Unit[]).map((u) => (
            <button
              key={u}
              onClick={() => { setUnit(u); handleReset(); }}
              className={`flex-1 py-2 transition-colors ${
                unit === u
                  ? "bg-dk-purple text-white"
                  : "text-dk-muted hover:text-dk-body hover:bg-dk-surface-elevated"
              }`}
            >
              {u === "metric" ? "Metric (kg / cm)" : "Imperial (lb / ft)"}
            </button>
          ))}
        </div>

        {/* Height */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-dk-muted uppercase tracking-wide">Height</label>
          {unit === "metric" ? (
            <input
              type="number"
              min="1"
              placeholder="cm"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="w-full bg-dk-surface-elevated border border-dk-border rounded-md px-3 py-2 text-dk-body placeholder-dk-muted-darker text-sm focus:outline-none focus:border-dk-purple-light transition-colors"
            />
          ) : (
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                placeholder="ft"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                className="w-1/2 bg-dk-surface-elevated border border-dk-border rounded-md px-3 py-2 text-dk-body placeholder-dk-muted-darker text-sm focus:outline-none focus:border-dk-purple-light transition-colors"
              />
              <input
                type="number"
                min="0"
                max="11"
                placeholder="in"
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
                className="w-1/2 bg-dk-surface-elevated border border-dk-border rounded-md px-3 py-2 text-dk-body placeholder-dk-muted-darker text-sm focus:outline-none focus:border-dk-purple-light transition-colors"
              />
            </div>
          )}
        </div>

        {/* Weight */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-dk-muted uppercase tracking-wide">
            Weight ({unit === "metric" ? "kg" : "lb"})
          </label>
          <input
            type="number"
            min="1"
            placeholder={unit === "metric" ? "kg" : "lb"}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-dk-surface-elevated border border-dk-border rounded-md px-3 py-2 text-dk-body placeholder-dk-muted-darker text-sm focus:outline-none focus:border-dk-purple-light transition-colors"
          />
        </div>

        {/* Error */}
        {error && <p className="text-red-400 text-sm">{error}</p>}

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <button
            onClick={handleCalculate}
            className="flex-1 bg-dk-purple hover:bg-dk-purple-light text-white font-semibold py-2.5 rounded-md text-sm transition-colors"
          >
            Calculate
          </button>
          <button
            onClick={handleReset}
            className="px-4 bg-dk-surface-elevated hover:bg-dk-surface-elevated/80 text-dk-muted hover:text-dk-body border border-dk-border rounded-md text-sm transition-colors"
          >
            Reset
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-2 pt-5 border-t border-dk-border space-y-4">
            {/* BMI value + category */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-dk-muted uppercase tracking-wide mb-1">Your BMI</p>
                <p className="text-5xl font-display font-bold" style={{ color: result.color }}>
                  {result.value.toFixed(1)}
                </p>
              </div>
              <div className="text-right">
                <span
                  className="inline-block px-3 py-1 rounded-full text-sm font-semibold text-dk-surface"
                  style={{ backgroundColor: result.color }}
                >
                  {result.category}
                </span>
                <p className="text-xs text-dk-muted mt-1">{result.description}</p>
              </div>
            </div>

            {/* Scale bar */}
            <div>
              <div className="relative h-2 rounded-full overflow-hidden" style={{
                background: "linear-gradient(to right, #60A5FA 0%, #34D399 25%, #FBBF24 62.5%, #F87171 100%)"
              }}>
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-dk-surface bg-white shadow"
                  style={{ left: `calc(${bmiToPercent(result.value)}% - 6px)` }}
                />
              </div>
              <div className="flex justify-between mt-1.5 text-xs text-dk-muted-darker">
                {SCALE_STOPS.map((s) => (
                  <span key={s.label} style={{ color: s.color }}>{s.label}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="text-center text-xs text-dk-muted-darker mt-4">
        BMI is a screening tool, not a diagnostic measure.
      </p>
    </div>
  );
}
