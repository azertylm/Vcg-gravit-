import React, { useState } from "react";

type AnalysisTab = "sparc" | "v44" | "dark_sector" | "roadmap";

export const AnalysisSection: React.FC = () => {
  const [tab, setTab] = useState<AnalysisTab>("sparc");

  return (
    <div className="space-y-6">
      {/* Segmented Analysis Selector */}
      <div
        role="tablist"
        aria-label="Axes d’analyse VCG"
        className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0d1b2b] border border-slate-200 dark:border-[#24384d]"
      >
        {[
          { id: "sparc" as const, label: "SPARC V40.2 – V40.3" },
          { id: "v44" as const, label: "Confrontation Halos V44" },
          { id: "dark_sector" as const, label: "Selle 1 V42 & Secteur sombre V43" },
          { id: "roadmap" as const, label: "Tests 2027–2029" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id
                ? "bg-white dark:bg-[#17304d] text-slate-950 dark:text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "sparc" && (
        <div className="space-y-5">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-[#091320] border-b border-slate-200 dark:border-[#24384d] text-slate-600 dark:text-slate-300">
                  <th className="px-4 py-3 font-semibold">
                    Pente Σ₀ (dex/dex) · a₀ = 0,77
                  </th>
                  <th className="px-4 py-3 font-semibold text-right">N</th>
                  <th className="px-4 py-3 font-semibold text-right">
                    Pente ± boot
                  </th>
                  <th className="px-4 py-3 font-semibold text-right">
                    σ vs μ₂D
                  </th>
                  <th className="px-4 py-3 font-semibold text-right">
                    σ vs ΛCDM AC+FB
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#1b2e43] font-mono tabular-nums text-xs sm:text-sm">
                <tr>
                  <td className="px-4 py-3 font-sans font-medium text-slate-900 dark:text-slate-100">
                    Toutes galaxies, tous points
                  </td>
                  <td className="px-4 py-3 text-right">145</td>
                  <td className="px-4 py-3 text-right">+0,031 ± 0,026</td>
                  <td className="px-4 py-3 text-right text-cyan-700 dark:text-[#78d8df]">
                    +1,1
                  </td>
                  <td className="px-4 py-3 text-right text-amber-700 dark:text-[#e4bd7a]">
                    +4,2
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-sans font-medium text-slate-900 dark:text-slate-100">
                    Régime profond (g_bar &lt; 3×10⁻¹¹)
                  </td>
                  <td className="px-4 py-3 text-right">125</td>
                  <td className="px-4 py-3 text-right">+0,026 ± 0,028</td>
                  <td className="px-4 py-3 text-right text-cyan-700 dark:text-[#78d8df]">
                    +0,8
                  </td>
                  <td className="px-4 py-3 text-right text-amber-700 dark:text-[#e4bd7a]">
                    +3,7
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-sans font-medium text-slate-900 dark:text-slate-100">
                    Dominées par le gaz (f_gas &gt; 0,70)
                  </td>
                  <td className="px-4 py-3 text-right">30</td>
                  <td className="px-4 py-3 text-right">+0,103 ± 0,062</td>
                  <td className="px-4 py-3 text-right text-cyan-700 dark:text-[#78d8df]">
                    +1,6
                  </td>
                  <td className="px-4 py-3 text-right text-amber-700 dark:text-[#e4bd7a]">
                    +3,7
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-sans font-medium text-slate-900 dark:text-slate-100">
                    Distances TRGB / Céphéides (tous points)
                  </td>
                  <td className="px-4 py-3 text-right">37</td>
                  <td className="px-4 py-3 text-right">+0,109 ± 0,042</td>
                  <td className="px-4 py-3 text-right text-rose-600 dark:text-rose-400">
                    +2,5
                  </td>
                  <td className="px-4 py-3 text-right text-amber-700 dark:text-[#e4bd7a]">
                    +4,4
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726]">
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">
                Test du gradient M/L (V40.3)
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Sur les 37 galaxies à distances TRGB/Céphéides, l’excès par rapport à
                μ₂D redescend sous 2σ avec les modèles à gradient M/L M2a (+1,2σ) et
                M2b (+1,6σ), mais persiste à +2,7σ en M1 (fixe) et +3,3σ en M3
                (ajusté par galaxie). Le test ne tranche donc pas sans ajustement
                complet des nuisances.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726]">
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">
                Ajustement hiérarchique &amp; dispersion
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Sur les 145 galaxies retenues (2 696 points), μ₂D donne a₀ = 0,7675 ×
                10⁻¹⁰ m/s², une dispersion annoncée de 0,057 dex et Δ(−2 ln L) = +4,2
                face à McGaugh : proche, mais non supérieure. La dispersion brute de
                S_io (0,135–0,215 dex) reste au-delà des 0,047 dex attendus.
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "v44" && (
        <div className="space-y-4">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] divide-y divide-slate-200 dark:divide-[#1b2e43]">
            {[
              {
                round: "Tour 2 · DC14 & nuisances complètes",
                metric: "Δ(−2 ln Z) : 330 à 1 000",
                status: "Défavorable à μ₂D",
                desc: "Sur les 62 galaxies de contrôle avec distance, inclinaison et M/L ajustés pour chaque modèle et évidence de Laplace, les halos ΛCDM avec rétroaction baryonique (DC14) surclassent nettement μ₂D.",
              },
              {
                round: "Tour 3 · Audit Nested Sampling & résidus corrélés",
                metric: "−331 (IC 95% : −579 à −97)",
                status: "46 / 62 galaxies préfèrent DC14",
                desc: "L’échantillonnage emboîté (nested sampling) confirme l’évidence de Laplace à 0,6 % près. Même en tenant compte de résidus radiaux corrélés, l’écart reste défavorable à μ₂D.",
              },
              {
                round: "Tour 4 · M/L bulbe séparé, a₀ libre & EFE",
                metric: "DC14 : −319 · NFW/coreNFW ≈ 0",
                status: "Nuance importante",
                desc: "En ajoutant un M/L séparé pour le bulbe et l’effet de champ externe (EFE), DC14 devance encore μ₂D de 319 (IC −592 à −72), tandis que NFW et coreNFW se retrouvent à égalité avec les lois MOND. L’a₀ ajusté de μ₂D monte à 0,89 (sans EFE) et 1,22 (avec EFE).",
              },
            ].map((row) => (
              <div
                key={row.round}
                className="py-4 first:pt-0 last:pb-0 grid md:grid-cols-[1.1fr_1.5fr_0.9fr] gap-3 items-start"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">
                    {row.round}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-cyan-700 dark:text-[#78d8df] mt-1">
                    {row.metric}
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {row.desc}
                </p>
                <div className="text-xs font-semibold text-amber-700 dark:text-[#e4bd7a] md:text-right">
                  {row.status}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Source : <code className="font-mono">docs/NOTE_V44_PARIS_CHIFFRES.md</code> et
            scripts <code className="font-mono">16_lcdm_halos_sparc_v44.py</code> à{" "}
            <code className="font-mono">22_tour4_efe_corenfw_v44.py</code>.
          </p>
        </div>
      )}

      {tab === "dark_sector" && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] space-y-3">
            <div className="text-xs font-mono text-cyan-700 dark:text-[#78d8df]">
              Note V42 · Action de la Selle 1
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Instabilité de μ₂D et loi stable gelée H_B
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Dans le plongement khronométrique étudié, la loi μ₂D devient instable
              au-dessus du seuil d’accélération filtrée{" "}
              <span className="font-mono text-slate-900 dark:text-slate-200">
                (2 + √3) a₀ ≈ 3,732 a₀
              </span>
              , ce qui touche 17 % des points SPARC.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Une loi stable de type McGaugh (gelée dans l’Amendement B V41b) atteint
              Δ(−2 ln L) = +0,16 face à McGaugh avec ξ ≥ 5,1 kau (Cassini) et ξ ≥ 8,2
              kau (Saturne), mais ayant été choisie sur SPARC elle ne constitue pas
              encore un test indépendant.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] space-y-3">
            <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
              Note V43 · Matière &amp; Énergie Noires 2026
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Corridor c₂ et statut face à DESI
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Le fond cosmologique combine la poussière de la Selle 0 et une constante
              cosmologique Λ ajoutée à la main (w = −1, même statut que ΛCDM face à
              DESI). L’énergie de polarisation moyenne ne dépasse pas{" "}
              <span className="font-mono text-slate-900 dark:text-slate-200">
                4,4 × 10⁻⁶ ρ_Λ c²
              </span>
              .
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Les bornes publiées transposées limitent{" "}
              <span className="font-mono text-slate-900 dark:text-slate-200">
                c₂ ≲ 6,3×10⁻⁴ à 2,9×10⁻³
              </span>{" "}
              (la valeur canonique 2×10⁻³ est exclue par les 7 combinaisons incluant
              les supernovæ). Un recalcul par solveur de Boltzmann reste requis.
            </p>
          </div>
        </div>
      )}

      {tab === "roadmap" && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-[#091320] border-b border-slate-200 dark:border-[#24384d] text-slate-600 dark:text-slate-300">
                <th className="px-4 py-3 font-semibold">Test observationnel</th>
                <th className="px-4 py-3 font-semibold">Ce qu’il discrimine</th>
                <th className="px-4 py-3 font-semibold">État dans le dépôt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1b2e43]">
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                  Pentes immunisées Σ₀ et S_io (SPARC, WALLABY / SKA)
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  Loi μ₂D contre halos ΛCDM avec rétroaction
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                  SPARC mesuré (estimateurs grossiers) ; WALLABY / SKA en attente
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                  Lentillage faible à grand rayon (Euclid, KiDS)
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  Déclin attendu (−18 %) ou maintien plat entre 250 et 800 kpc
                </td>
                <td className="px-4 py-3 text-amber-700 dark:text-[#e4bd7a]">
                  Tension avec KiDS (~plat jusqu’à 1 Mpc) à chiffrer
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                  Binaires larges Gaia DR4 (<code className="font-mono">nss_acceleration</code>)
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  Branche A newtonienne (40 pc) contre fenêtre 8,3–14 kau
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                  Données DR4 purgé requises (conflit Palomar 14 &gt; 4σ sur la fenêtre)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                  Évolution de a₀(z) à z ≈ 1–2 (JWST, ERIS)
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  a₀ fondamental constant contre a₀ couplé à H(z)
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                  Hors dépôt — discuté dans Réflexions V41 (Note 3 PDF)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
