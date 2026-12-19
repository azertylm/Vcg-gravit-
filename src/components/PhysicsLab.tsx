import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

/**
 * Exact solver for μ₂D(x) = 1 - (1 + sqrt(2x)) * exp(-sqrt(2x)),
 * where x = g_obs / a0 and g_bar = g_obs * μ₂D(g_obs / a0).
 * Given g_bar and a0 (in 10^-10 m/s^2), solves for g_obs via bisection.
 */
function solveMu2D(gBar: number, a0: number): number {
  if (gBar <= 0) return 0;
  let lo = gBar;
  let hi = Math.max(gBar * 2, Math.sqrt(gBar * a0) * 6 + a0);
  const f = (gObs: number) => {
    const x = gObs / a0;
    const s = Math.sqrt(2 * x);
    const mu = 1 - (1 + s) * Math.exp(-s);
    return gObs * mu - gBar;
  };
  while (f(hi) < 0) hi *= 2;
  for (let i = 0; i < 48; i++) {
    const mid = 0.5 * (lo + hi);
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function solveMcGaugh(gBar: number, gDagger = 1.062): number {
  const denom = 1 - Math.exp(-Math.sqrt(gBar / gDagger));
  return denom > 1e-12 ? gBar / denom : gBar;
}

function solveMondSimple(gBar: number, a0 = 1.2): number {
  return 0.5 * (gBar + Math.sqrt(gBar * gBar + 4 * gBar * a0));
}

const A0_PRESETS = [
  { label: "VCG SPARC", value: 0.7675, note: "Ajustement libre μ₂D (145 galaxies)" },
  { label: "Tour 4 sans EFE", value: 0.89, note: "Note V44 avec nuisances complètes" },
  { label: "McGaugh g†", value: 1.062, note: "Convention SPARC comparatif" },
  { label: "MOND / Tour 4 EFE", value: 1.22, note: "V44 avec effet de champ externe" },
];

const XI_PRESETS = [
  { label: "Branche B (rétractée)", logXi: Math.log10(3.5) },
  { label: "Borne Cassini (5,2 kau)", logXi: Math.log10(5.2) },
  { label: "Saturne (8,3 kau)", logXi: Math.log10(8.3) },
  { label: "Branche A (40 pc)", logXi: Math.log10(8250) },
];

export const PhysicsLab: React.FC = () => {
  const [labMode, setLabMode] = useState<"rar" | "xi">("rar");
  const [a0, setA0] = useState<number>(0.7675);
  const [showMcGaugh, setShowMcGaugh] = useState(true);
  const [showMond, setShowMond] = useState(true);
  const [showInstability, setShowInstability] = useState(true);
  const [probeLogGbar, setProbeLogGbar] = useState<number>(-11.0);

  // Coherence length ξ in kau (log10 scale from 0 -> 1 kau to 4.2 -> 15849 kau ≈ 77 pc)
  const [logXiKau, setLogXiKau] = useState<number>(Math.log10(8.3));

  // Chart coordinate space: log10(g_bar) in [-12.5, -8.5], log10(g_obs) in [-12.0, -8.5]
  const minX = -12.5;
  const maxX = -8.5;
  const minY = -12.0;
  const maxY = -8.5;
  const W = 680;
  const H = 380;
  const pad = { top: 24, right: 24, bottom: 48, left: 62 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const toSvgX = (logG: number) =>
    pad.left + ((logG - minX) / (maxX - minX)) * plotW;
  const toSvgY = (logG: number) =>
    pad.top + ((maxY - logG) / (maxY - minY)) * plotH;

  // Compute curve paths
  const curves = useMemo(() => {
    const steps = 90;
    const ptsMu: string[] = [];
    const ptsMc: string[] = [];
    const ptsMond: string[] = [];
    const ptsNewt: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const logGbar = minX + (i / steps) * (maxX - minX);
      // Convert m/s^2 to units of 10^-10 m/s^2
      const gBar10 = Math.pow(10, logGbar + 10);

      const gObsMu = solveMu2D(gBar10, a0);
      const gObsMc = solveMcGaugh(gBar10, 1.062);
      const gObsMond = solveMondSimple(gBar10, 1.2);

      const logMu = Math.log10(gObsMu) - 10;
      const logMc = Math.log10(gObsMc) - 10;
      const logMond = Math.log10(gObsMond) - 10;

      const sx = toSvgX(logGbar).toFixed(1);
      ptsMu.push(`${sx},${toSvgY(Math.max(minY, Math.min(maxY, logMu))).toFixed(1)}`);
      ptsMc.push(`${sx},${toSvgY(Math.max(minY, Math.min(maxY, logMc))).toFixed(1)}`);
      ptsMond.push(`${sx},${toSvgY(Math.max(minY, Math.min(maxY, logMond))).toFixed(1)}`);
      if (logGbar >= minY) {
        ptsNewt.push(`${sx},${toSvgY(logGbar).toFixed(1)}`);
      }
    }

    // Instability threshold from Note V42: g_obs > (2 + sqrt(3)) * a0 => compute corresponding g_bar
    const xCrit = 2 + Math.sqrt(3); // ~3.732
    const sCrit = Math.sqrt(2 * xCrit);
    const muCrit = 1 - (1 + sCrit) * Math.exp(-sCrit);
    const gBarCrit10 = xCrit * a0 * muCrit;
    const logGbarCrit = Math.log10(gBarCrit10) - 10;

    return {
      mu: ptsMu.join(" "),
      mc: ptsMc.join(" "),
      mond: ptsMond.join(" "),
      newt: ptsNewt.join(" "),
      logGbarCrit,
    };
  }, [a0]);

  // Probe readout at probeLogGbar
  const probe = useMemo(() => {
    const gBar10 = Math.pow(10, probeLogGbar + 10);
    const gMu = solveMu2D(gBar10, a0);
    const gMc = solveMcGaugh(gBar10, 1.062);
    const gMond = solveMondSimple(gBar10, 1.2);
    const logMu = Math.log10(gMu) - 10;
    const logMc = Math.log10(gMc) - 10;
    const xVal = gMu / a0;
    const isUnstable = xVal > 2 + Math.sqrt(3);
    return {
      gBar10,
      gMu,
      gMc,
      gMond,
      logMu,
      logMc,
      ratioMu: gMu / gBar10,
      deltaDex: logMu - logMc,
      xVal,
      isUnstable,
    };
  }, [probeLogGbar, a0]);

  const handleSvgPointer = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const frac = Math.max(0, Math.min(1, (relX - pad.left) / plotW));
    const lg = minX + frac * (maxX - minX);
    setProbeLogGbar(Number(lg.toFixed(2)));
  };

  // Coherence length metrics
  const xiKau = Math.pow(10, logXiKau);
  const xiPc = xiKau / 206.265;
  // Q2 scales as xi^-3, calibrated to Cassini 2σ bound = 3.0e-27 s^-2 at xi = 5.2 kau
  const q2Val = 3.0 * Math.pow(5.2 / xiKau, 3); // in 10^-27 s^-2
  const passesCassini = xiKau >= 5.2;
  const passesSaturn = xiKau >= 8.3;
  const inPalomarTension = xiKau >= 8.0 && xiKau <= 16.0;
  const inBranchA = xiKau >= 2000;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] overflow-hidden">
      {/* Segmented Console Header */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-[#24384d] bg-slate-50 dark:bg-[#091320] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#102238]">
          <button
            type="button"
            onClick={() => setLabMode("rar")}
            className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              labMode === "rar"
                ? "bg-white dark:bg-[#19324f] text-slate-900 dark:text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Courbe RAR &amp; loi μ₂D
          </button>
          <button
            type="button"
            onClick={() => setLabMode("xi")}
            className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              labMode === "xi"
                ? "bg-white dark:bg-[#19324f] text-slate-900 dark:text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Fenêtre ξ · Système solaire &amp; Gaia
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setA0(0.7675);
            setProbeLogGbar(-11.0);
            setLogXiKau(Math.log10(8.3));
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#24384d] text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#102238] cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser</span>
        </button>
      </div>

      {labMode === "rar" ? (
        <div className="grid lg:grid-cols-[320px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#24384d]">
          {/* Left Control Column */}
          <div className="p-5 space-y-5 bg-slate-50/60 dark:bg-[#091422]">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="a0-slider"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Échelle d’accélération a₀
                </label>
                <span className="font-mono tabular-nums text-base font-semibold text-cyan-700 dark:text-[#78d8df]">
                  {a0.toFixed(4)}
                  <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400 ml-1">
                    ×10⁻¹⁰ m/s²
                  </span>
                </span>
              </div>
              <input
                id="a0-slider"
                type="range"
                min={0.5}
                max={1.45}
                step={0.0025}
                value={a0}
                onChange={(e) => setA0(parseFloat(e.target.value))}
                className="w-full mt-2 accent-cyan-600 dark:accent-[#78d8df] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                <span>0,50</span>
                <span>0,77 (SPARC)</span>
                <span>1,45</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Valeurs de référence du dépôt
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {A0_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setA0(p.value)}
                    title={p.note}
                    className={`px-2.5 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                      Math.abs(a0 - p.value) < 0.005
                        ? "border-cyan-600 dark:border-[#78d8df] bg-cyan-50 dark:bg-cyan-950/30 text-slate-900 dark:text-white font-semibold"
                        : "border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0d1b2b] text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500"
                    }`}
                  >
                    <div className="truncate">{p.label}</div>
                    <div className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                      {p.value}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Layer Visibility Toggles */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#24384d]">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Courbes comparées
              </div>
              <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMcGaugh}
                  onChange={(e) => setShowMcGaugh(e.target.checked)}
                  className="accent-amber-500"
                />
                <span className="w-3 h-0.5 bg-amber-500 inline-block" />
                <span>McGaugh RAR (g† = 1,062)</span>
              </label>
              <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMond}
                  onChange={(e) => setShowMond(e.target.checked)}
                  className="accent-indigo-500"
                />
                <span className="w-3 h-0.5 bg-indigo-400 inline-block" />
                <span>MOND simple (a₀ = 1,20)</span>
              </label>
              <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showInstability}
                  onChange={(e) => setShowInstability(e.target.checked)}
                  className="accent-rose-500"
                />
                <span className="w-3 h-2 bg-rose-500/25 border border-rose-500/60 inline-block" />
                <span>Zone instable Note V42 (&gt; (2+√3)a₀)</span>
              </label>
            </div>

            {/* Live Probe Readout */}
            <div className="p-3.5 rounded-lg border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0d1b2b] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">
                  Sonde radiale (glisser sur le graphe)
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                  log₁₀ g_bar = {probeLogGbar.toFixed(2)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-mono tabular-nums">
                <div>
                  <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                    g_obs (μ₂D)
                  </div>
                  <div className="text-sm font-semibold text-cyan-700 dark:text-[#78d8df]">
                    {probe.gMu.toFixed(3)} ×10⁻¹⁰
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                    Boost g_obs / g_bar
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    ×{probe.ratioMu.toFixed(2)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                    Écart vs McGaugh
                  </div>
                  <div className="text-sm font-semibold text-amber-700 dark:text-[#e4bd7a]">
                    {probe.deltaDex >= 0 ? "+" : ""}
                    {probe.deltaDex.toFixed(3)} dex
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                    Régime V42
                  </div>
                  <div
                    className={`text-xs font-sans font-semibold ${
                      probe.isUnstable
                        ? "text-rose-600 dark:text-rose-400"
                        : "text-emerald-700 dark:text-emerald-400"
                    }`}
                  >
                    {probe.isUnstable ? "▲ Instable (>3,73 a₀)" : "● Branche stable"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right SVG Plot Stage */}
          <div className="p-4 sm:p-6 flex flex-col justify-between bg-white dark:bg-[#07111f]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Relation d’accélération radiale (RAR) — log₁₀ g_obs en fonction de
                  log₁₀ g_bar
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Survolez ou cliquez sur le graphique pour déplacer la sonde de mesure.
                </p>
              </div>
              <div className="text-xs font-serif text-cyan-800 dark:text-[#78d8df]">
                μ₂D(x) = 1 − (1 + √(2x)) e<sup>−√(2x)</sup>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full h-auto min-w-[460px] cursor-crosshair select-none"
                onMouseMove={handleSvgPointer}
                onClick={handleSvgPointer}
                role="img"
                aria-label="Graphique interactif comparant la loi μ₂D, la loi de McGaugh, MOND simple et Newton"
              >
                {/* Grid lines */}
                {[-12, -11, -10, -9].map((v) => (
                  <g key={`gx-${v}`}>
                    <line
                      x1={toSvgX(v)}
                      x2={toSvgX(v)}
                      y1={pad.top}
                      y2={pad.top + plotH}
                      className="stroke-slate-200 dark:stroke-[#1b2e43]"
                      strokeWidth="1"
                    />
                    <text
                      x={toSvgX(v)}
                      y={H - 22}
                      textAnchor="middle"
                      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                    >
                      {v}
                    </text>
                  </g>
                ))}
                {[-12, -11, -10, -9].map((v) => (
                  <g key={`gy-${v}`}>
                    <line
                      x1={pad.left}
                      x2={pad.left + plotW}
                      y1={toSvgY(v)}
                      y2={toSvgY(v)}
                      className="stroke-slate-200 dark:stroke-[#1b2e43]"
                      strokeWidth="1"
                    />
                    <text
                      x={pad.left - 10}
                      y={toSvgY(v) + 4}
                      textAnchor="end"
                      className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                    >
                      {v}
                    </text>
                  </g>
                ))}

                {/* Note V42 Instability Shading */}
                {showInstability && curves.logGbarCrit < maxX && (
                  <g>
                    <rect
                      x={toSvgX(Math.max(minX, curves.logGbarCrit))}
                      y={pad.top}
                      width={Math.max(
                        0,
                        pad.left + plotW - toSvgX(Math.max(minX, curves.logGbarCrit))
                      )}
                      height={plotH}
                      className="fill-rose-500/10 dark:fill-rose-500/15"
                    />
                    <line
                      x1={toSvgX(curves.logGbarCrit)}
                      x2={toSvgX(curves.logGbarCrit)}
                      y1={pad.top}
                      y2={pad.top + plotH}
                      className="stroke-rose-500/70"
                      strokeDasharray="4 4"
                      strokeWidth="1.2"
                    />
                    <text
                      x={Math.min(W - 30, toSvgX(curves.logGbarCrit) + 6)}
                      y={pad.top + 16}
                      className="fill-rose-600 dark:fill-rose-300 text-[10px] font-mono"
                    >
                      Seuil V42 : (2+√3)a₀
                    </text>
                  </g>
                )}

                {/* Axes Frame */}
                <rect
                  x={pad.left}
                  y={pad.top}
                  width={plotW}
                  height={plotH}
                  fill="none"
                  className="stroke-slate-300 dark:stroke-[#2b425c]"
                  strokeWidth="1"
                />

                {/* Newton 1:1 line */}
                <polyline
                  points={curves.newt}
                  fill="none"
                  className="stroke-slate-400 dark:stroke-slate-600"
                  strokeDasharray="5 5"
                  strokeWidth="1.3"
                />

                {/* MOND simple */}
                {showMond && (
                  <polyline
                    points={curves.mond}
                    fill="none"
                    className="stroke-indigo-500 dark:stroke-indigo-400"
                    strokeDasharray="2 3"
                    strokeWidth="1.8"
                  />
                )}

                {/* McGaugh */}
                {showMcGaugh && (
                  <polyline
                    points={curves.mc}
                    fill="none"
                    className="stroke-amber-600 dark:stroke-[#e4bd7a]"
                    strokeDasharray="7 4"
                    strokeWidth="2"
                  />
                )}

                {/* VCG μ₂D primary curve */}
                <polyline
                  points={curves.mu}
                  fill="none"
                  className="stroke-cyan-600 dark:stroke-[#78d8df]"
                  strokeWidth="2.6"
                />

                {/* Crosshair Probe */}
                <line
                  x1={toSvgX(probeLogGbar)}
                  x2={toSvgX(probeLogGbar)}
                  y1={pad.top}
                  y2={pad.top + plotH}
                  className="stroke-slate-400 dark:stroke-slate-500"
                  strokeDasharray="2 2"
                  strokeWidth="1"
                />
                <circle
                  cx={toSvgX(probeLogGbar)}
                  cy={toSvgY(Math.max(minY, Math.min(maxY, probe.logMu)))}
                  r="5"
                  className="fill-cyan-600 dark:fill-[#78d8df] stroke-white dark:stroke-[#07111f]"
                  strokeWidth="2"
                />
                {showMcGaugh && (
                  <circle
                    cx={toSvgX(probeLogGbar)}
                    cy={toSvgY(Math.max(minY, Math.min(maxY, probe.logMc)))}
                    r="3.5"
                    className="fill-amber-600 dark:fill-[#e4bd7a]"
                  />
                )}

                {/* Axis Titles */}
                <text
                  x={pad.left + plotW / 2}
                  y={H - 4}
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono"
                >
                  log₁₀ g_bar (m·s⁻²)
                </text>
                <text
                  x={16}
                  y={pad.top + plotH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
                  className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono"
                >
                  log₁₀ g_obs (m·s⁻²)
                </text>
              </svg>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-[#1b2e43] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>
                Ligne continue : <strong className="text-cyan-700 dark:text-[#78d8df]">VCG μ₂D</strong> ·
                Tirets longs : <strong className="text-amber-700 dark:text-[#e4bd7a]">McGaugh</strong> ·
                Pointillés gris : Newton (1:1)
              </span>
              <span className="font-mono">
                SPARC V40.2 : 145 galaxies · 2 696 pts
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Mode B: Coherence Length ξ & Local Constraints */
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="xi-slider"
                  className="text-sm font-semibold text-slate-900 dark:text-white"
                >
                  Longueur de cohérence ξ (échelle logarithmique)
                </label>
                <div className="font-mono tabular-nums text-lg font-bold text-cyan-700 dark:text-[#78d8df]">
                  {xiKau >= 1000
                    ? `${xiPc.toFixed(1)} pc`
                    : `${xiKau.toFixed(1)} kau`}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-2">
                    ({Math.round(xiKau).toLocaleString("fr-FR")} kau)
                  </span>
                </div>
              </div>

              <input
                id="xi-slider"
                type="range"
                min={0.3}
                max={4.1}
                step={0.01}
                value={logXiKau}
                onChange={(e) => setLogXiKau(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 dark:accent-[#78d8df] cursor-pointer"
              />

              {/* Visual scale bar with real repository bounds */}
              <div className="relative pt-6 pb-2">
                <div className="h-3 rounded-full overflow-hidden flex border border-slate-200 dark:border-[#24384d]">
                  <div
                    className="bg-rose-500/45"
                    style={{ width: "16%" }}
                    title="Exclu par Cassini (< 5,2 kau)"
                  />
                  <div
                    className="bg-amber-500/45"
                    style={{ width: "8%" }}
                    title="Exclu par Saturne (5,2–8,3 kau)"
                  />
                  <div
                    className="bg-cyan-500/40"
                    style={{ width: "14%" }}
                    title="Fenêtre Gaia / tension Palomar 14 (8,3–14 kau)"
                  />
                  <div
                    className="bg-emerald-500/35 flex-1"
                    title="Branche A — newtonien aux échelles binaires larges"
                  />
                </div>
                <div
                  className="absolute top-3 w-0.5 h-8 bg-slate-900 dark:bg-white transition-transform"
                  style={{
                    left: `${Math.max(
                      0,
                      Math.min(100, ((logXiKau - 0.3) / (4.1 - 0.3)) * 100)
                    )}%`,
                  }}
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-2">
                  <span>2 kau</span>
                  <span>5,2 kau (Cassini)</span>
                  <span>8,3 kau (Saturne)</span>
                  <span>40 pc (Branche A)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {XI_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setLogXiKau(p.logXi)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#24384d] bg-slate-50 dark:bg-[#0d1b2b] hover:border-cyan-500 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Diagnostic Panel */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-[#24384d] bg-slate-50 dark:bg-[#091422] space-y-3 text-sm">
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Diagnostic local (Q₂ ∝ ξ⁻³, préfacteur 1/15)
              </div>

              <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1e3247] pb-2">
                <span className="text-slate-600 dark:text-slate-300">
                  Quadrupôle Q₂ estimé
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                  {q2Val < 0.001
                    ? "< 10⁻³⁰ s⁻²"
                    : `${q2Val.toFixed(2)} ×10⁻²⁷ s⁻²`}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1e3247] pb-2">
                <span className="text-slate-600 dark:text-slate-300">
                  Cassini 2026 (2σ)
                </span>
                <span
                  className={`font-semibold text-xs ${
                    passesCassini
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {passesCassini ? "● Compatible (≥ 5,2 kau)" : "✖ Exclu (< 5,2 kau)"}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1e3247] pb-2">
                <span className="text-slate-600 dark:text-slate-300">
                  Densité sombre Saturne
                </span>
                <span
                  className={`font-semibold text-xs ${
                    passesSaturn
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {passesSaturn ? "● Compatible (≥ 8,3 kau)" : "✖ Exclu (< 8,3 kau)"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">
                  Binaires larges / Palomar 14
                </span>
                <span
                  className={`font-semibold text-xs ${
                    inPalomarTension
                      ? "text-amber-700 dark:text-[#e4bd7a]"
                      : inBranchA
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {inPalomarTension
                    ? "▲ Tension Palomar 14 (>4σ)"
                    : inBranchA
                    ? "● Newtonien (Branche A)"
                    : "Test ouvert Gaia DR4"}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            La loi corrigée Q₂ ∝ ξ⁻³ (avec préfacteur 1/15 vérifié par{" "}
            <code className="font-mono">scripts/vcg_checks.py</code>) a entraîné la
            rétractation de l’ancienne loi en ξ⁻⁷ et de la « Branche B » (3,1–4,1 kau).
            À ξ = 8,3 kau, la prédiction pour les binaires larges est de +3 % à 10 kau
            et +10 à +13 % à 20 kau, en conflit à plus de 4σ avec l’amas globulaire
            Palomar 14.
          </p>
        </div>
      )}
    </div>
  );
};
