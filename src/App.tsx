import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUp,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FlaskConical,
  Music,
  Terminal,
} from "lucide-react";
import { AlphabetteHeader } from "./components/AlphabetteHeader";
import { PhysicsLab } from "./components/PhysicsLab";
import { AnalysisSection } from "./components/AnalysisSection";
import { DocumentLibrary } from "./components/DocumentLibrary";
import { StellarCanvas } from "./components/StellarCanvas";
import { StellarAudioDock } from "./components/StellarAudioDock";
import { FanfareNote, stellarAudio } from "./audio/stellarAudio";

const HERO_IMG = "/src/assets/images/vcg_hero_khronon_1797712468916.jpg";
const SADDLE0_IMG = "/src/assets/images/vcg_saddle0_dust_1797712471042.jpg";
const SADDLE1_IMG = "/src/assets/images/vcg_saddle1_polarized_1797712472244.jpg";

const REPRO_CMD = `git clone https://github.com/azertylm/vcg-theory.git
cd vcg-theory
pip install -r requirements.txt
python run_all.py`;

const SECTION_LINKS = [
  { href: "#idee", label: "L’idée" },
  { href: "#modele", label: "Deux selles" },
  { href: "#laboratoire", label: "Simulateur μ₂D" },
  { href: "#resultats", label: "Résultats V40–V44" },
  { href: "#limites", label: "Limites & Erreurs" },
  { href: "#bibliotheque", label: "Bibliothèque (119 PDF)" },
];

const OPEN_PROBLEMS = [
  {
    title: "Transition entre les phases (φ : 0 → 1)",
    text: "L’action actuelle ne décrit pas encore complètement le basculement dynamique ni l’expulsion de la composante de type poussière (temps caractéristique estimé ~2 Gyr).",
  },
  {
    title: "Amas en collision (Amas du Boulet)",
    text: "Une poussière à flux unique ne traverse pas sa propre matière. Une régularisation par champ scalaire complexe est proposée (Note V41 n° 2), mais non encore simulée.",
  },
  {
    title: "Lentillage faible à grand rayon",
    text: "La VCG prédit un déclin d’environ 18 % des vitesses de lentillage entre 250 et 800 kpc, en tension avec les mesures KiDS décrites comme approximativement plates jusqu’à 1 Mpc.",
  },
  {
    title: "Stabilité de la branche μ₂D (Note V42)",
    text: "Dans le plongement khronométrique étudié, une instabilité apparaît au-delà de (2 + √3) a₀ (17 % des points SPARC). Une loi stable indépendamment testée reste à établir.",
  },
  {
    title: "Ondes gravitationnelles (GW170817)",
    text: "Le maintien d’une vitesse des ondes gravitationnelles égale à celle de la lumière implique, dans la construction discutée, un réglage fin d’environ 10⁻¹².",
  },
  {
    title: "Énergie noire et constante Λ",
    text: "La constante cosmologique Λ est introduite à la main (w = −1) : le modèle ne fournit pas d’explication dynamique de l’accélération cosmique.",
  },
];

const RETRACTED_CLAIMS = [
  {
    claim: "Loi en ξ⁻⁷ et « Branche B » (ξ = 3,1–4,1 kau)",
    detail:
      "Corrigée en Q₂ ∝ ξ⁻³ (préfacteur 1/15) ; la Branche B est exclue par la sonde Cassini.",
  },
  {
    claim: "a₀ = 0,875 × 10⁻¹⁰ m/s² et accord à 1,4 % avec l’horizon de Sitter",
    detail:
      "Valeur retirée ; l’ajustement libre sur SPARC est a₀ = 0,7675 × 10⁻¹⁰ m/s² (écart de 11 % avec cH_Λ/2π, traité comme coïncidence).",
  },
  {
    claim: "Bascule de phase achevée en 9 Myr",
    detail:
      "Retirée ; l’expulsion de la poussière requiert plutôt de l’ordre de 2 Gyr.",
  },
  {
    claim: "Facteurs de Bayes V35.2 face à ΛCDM et MOND",
    detail:
      "Retirés faute de vraisemblance explicite ; remplacés par les audits V44 sur les 62 galaxies de contrôle (où DC14 devance μ₂D).",
  },
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("alphabette_theme");
      if (saved === "light") return false;
      if (saved === "dark") return true;
    } catch {
      // default to dark space aesthetic
    }
    return true;
  });

  const [isBigMode, setIsBigMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("alphabette_big_mode") === "true";
    } catch {
      return false;
    }
  });

  const [isSimpleMode, setIsSimpleMode] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [showBackTop, setShowBackTop] = useState(false);
  const [pulseWaveKey, setPulseWaveKey] = useState<{ id: number; note: FanfareNote } | null>(null);

  useEffect(() => {
    const unsub = stellarAudio.onNotePulse((note) => {
      setPulseWaveKey({ id: Date.now(), note });
    });
    return unsub;
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".vcg-reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("alphabette_theme", isDark ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem("alphabette_big_mode", String(isBigMode));
    } catch {
      // ignore
    }
  }, [isBigMode]);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleCopyRepro = () => {
    navigator.clipboard?.writeText(REPRO_CMD).catch(() => {});
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  const handleToggleSimple = () => {
    setIsSimpleMode((prev) => {
      const next = !prev;
      if (next) setIsBigMode(true);
      return next;
    });
  };

  return (
    <div
      className={`relative min-h-screen bg-slate-50 dark:bg-[#07111f] text-slate-900 dark:text-[#edf4fa] transition-colors ${
        isBigMode ? "vcg-big-mode" : ""
      } ${isSimpleMode ? "vcg-simple-mode" : ""}`}
    >
      {/* AUDIO-REACTIVE COSMIC STARFIELD & KHRONON GEODESICS */}
      <StellarCanvas isDark={isDark} disabled={isSimpleMode} />

      {/* MANDATORY ALPHABETTE DOUBLE NAVIGATION BAR */}
      <AlphabetteHeader
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        isBigMode={isBigMode}
        onToggleBigMode={() => setIsBigMode((b) => !b)}
        isSimpleMode={isSimpleMode}
        onToggleSimpleMode={handleToggleSimple}
        onToast={showToast}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs sm:text-sm font-medium shadow-lg"
        >
          {toast}
        </div>
      )}

      <main id="accueil" className="relative z-10">
        {/* Sub-navigation bar inside content (non-sticky so sticky cap is respected) */}
        <div className="no-print border-b border-slate-200 dark:border-[#1a2c40] bg-white/70 dark:bg-[#081526]/80">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 overflow-x-auto">
            <nav
              aria-label="Sections du portail VCG"
              className="flex items-center gap-5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              {SECTION_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-cyan-700 dark:hover:text-[#78d8df] transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="https://github.com/azertylm/vcg-theory"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-cyan-700 dark:text-[#78d8df] hover:underline whitespace-nowrap shrink-0"
            >
              <span>azertylm/vcg-theory</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* HERO SECTION */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Hero Editorial Copy */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="text-cyan-700 dark:text-[#78d8df] font-semibold">
                      Programme de recherche exploratoire
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Valentin Richaud</span>
                    <span aria-hidden="true">·</span>
                    <span>Cycles V1 → V44</span>
                    <span aria-hidden="true">·</span>
                    <span>Décembre 2026</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-slate-950 dark:text-white [text-wrap:balance]">
                    Repenser la gravité à partir du{" "}
                    <span className="text-cyan-700 dark:text-[#78d8df]">temps.</span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-[#b9cada] leading-relaxed max-w-2xl">
                    Le programme{" "}
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      VCG (Vide à Cohérence Gravitationnelle)
                    </strong>{" "}
                    étudie l’hypothèse d’un champ temporel — le{" "}
                    <em>khronon</em> — capable de se comporter comme une poussière
                    cosmologique dans une phase (φ = 0) et de modifier la dynamique
                    galactique dans une phase polarisée (φ = 1).
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#bibliotheque"
                      className="px-5 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-[#78d8df] dark:hover:bg-[#93e2e8] text-white dark:text-[#06121e] text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Bibliothèque intégrale (119 PDF)</span>
                    </a>
                    <a
                      href="#laboratoire"
                      className="px-4 py-3 rounded-lg border border-slate-300 dark:border-[#24384d] bg-white dark:bg-[#0d1b2b] hover:border-cyan-600 dark:hover:border-[#78d8df] text-slate-900 dark:text-slate-100 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <FlaskConical className="w-4 h-4 text-cyan-700 dark:text-[#78d8df]" />
                      <span>Simulateur μ₂D &amp; ξ</span>
                    </a>
                    <a
                      href="https://github.com/azertylm/vcg-theory"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-lg border border-slate-300 dark:border-[#24384d] text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>Dépôt GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Honest Scientific Framing Box (hairline all-around border, no thick left bar) */}
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-[#e4bd7a] font-semibold">
                      Statut méthodologique :
                    </strong>{" "}
                    travail théorique et numérique exploratoire, assisté par des outils
                    d’IA et non évalué par les pairs. Les ajustements favorables, les
                    tests défavorables (notamment la comparaison DC14 en V44), les
                    rétractations et les impasses ouvertes sont tous documentés
                    ouvertement.
                  </div>
                </div>
              </div>

              {/* Hero Visual Monograph Panel with Live Orbital Animation & Note Pulse */}
              <div className="lg:col-span-5 vcg-non-essential flex">
                <figure className="w-full rounded-xl border border-slate-200 dark:border-[#24384d] bg-[#07111f] overflow-hidden flex flex-col">
                  <div className="relative flex-1 min-h-[250px] lg:min-h-0 overflow-hidden">
                    {!imgErrors.hero ? (
                      <img
                        src={HERO_IMG}
                        alt="Illustration scientifique d’un feuilletage spatio-temporel du champ khronon autour d’une galaxie spirale"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, hero: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#0b1d33] via-[#07111f] to-[#0f243d] flex items-center justify-center p-6 text-center">
                        <span className="font-serif italic text-[#78d8df] text-lg">
                          Feuilletage khronométrique · φ ∈ {"{0, 1}"}
                        </span>
                      </div>
                    )}

                    {/* Delicate rotating khronon orbital telemetry rings */}
                    <svg
                      viewBox="0 0 320 320"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
                    >
                      <g className="origin-center vcg-orbit-cw">
                        <circle
                          cx="160"
                          cy="160"
                          r="112"
                          fill="none"
                          stroke="#78d8df"
                          strokeWidth="0.7"
                          strokeDasharray="4 7"
                        />
                        <circle cx="272" cy="160" r="2.6" fill="#78d8df" />
                      </g>
                      <g className="origin-center vcg-orbit-ccw">
                        <circle
                          cx="160"
                          cy="160"
                          r="80"
                          fill="none"
                          stroke="#e4bd7a"
                          strokeWidth="0.7"
                          strokeDasharray="2 8"
                        />
                        <circle cx="80" cy="160" r="2.2" fill="#e4bd7a" />
                      </g>
                    </svg>

                    {/* Expanding gravitational wave ring synchronized with Do - Sol - Do */}
                    {pulseWaveKey && (
                      <div
                        key={pulseWaveKey.id}
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 m-auto w-44 h-44 rounded-full border-2 vcg-wave-ring ${
                          pulseWaveKey.note === "sol" || pulseWaveKey.note === "chord"
                            ? "border-[#e4bd7a]"
                            : "border-[#78d8df]"
                        }`}
                      />
                    )}

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07111f]/95 via-[#07111f]/55 to-transparent p-4 flex items-end justify-between gap-3">
                      <figcaption className="text-xs text-slate-200 leading-snug">
                        Schéma conceptuel : feuilletage temporel du khronon et contours
                        d’accélération gravitationnelle effective.
                      </figcaption>
                      <button
                        type="button"
                        onClick={() => stellarAudio.playOpeningFanfare(true)}
                        title="Jouer l’ouverture stellaire Do – Sol – Do"
                        aria-label="Jouer l’ouverture stellaire Do – Sol – Do"
                        className="shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#e4bd7a] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Music className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="px-4 py-3 bg-[#091524] border-t border-[#1c2f44] flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>a₀ = 0,7675 × 10⁻¹⁰ m/s²</span>
                    <span>μ₂D(x) = 1 − (1 + √2x)e⁻√2x</span>
                  </div>
                </figure>
              </div>
            </div>

            {/* Full-Width 4-Column Calibrated Metric Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  label: "Échantillon SPARC retenu",
                  value: "145",
                  unit: "galaxies",
                  sub: "2 696 points (sur 175 galaxies brutes)",
                },
                {
                  label: "Échelle a₀ (loi μ₂D)",
                  value: "0,7675",
                  unit: "×10⁻¹⁰ m/s²",
                  sub: "Dispersion hiérarchique 0,057 dex",
                },
                {
                  label: "Comparatif V44 (62 gal.)",
                  value: "−331",
                  unit: "Δ(−2 ln Z)",
                  sub: "DC14 devance μ₂D (46/62 galaxies)",
                },
                {
                  label: "Corpus archivé",
                  value: "119",
                  unit: "PDF + 37 MD",
                  sub: "8 notes V41 · 111 archives V1–V40.2",
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726]"
                >
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-950 dark:text-white">
                      {kpi.value}
                    </span>
                    <span className="text-xs font-mono text-cyan-700 dark:text-[#78d8df]">
                      {kpi.unit}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {kpi.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01 — L'INTUITION */}
        <section
          id="idee"
          className="vcg-reveal py-16 sm:py-20 border-t border-slate-200 dark:border-[#1a2c40]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                  01. L’intuition physique
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                  Une seule structure, deux régimes gravitationnels.
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                La VCG cherche à déterminer si un champ temporel — le khronon — peut
                manifester deux comportements distincts selon l’état d’un champ d’ordre
                φ, puis soumet cette proposition aux données astronomiques réelles et
                aux bornes expérimentales locales.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  num: "01",
                  title: "Un champ temporel privilégié",
                  body: "Le khronon définit un feuilletage temps/espace (architecture de type AeST). La question centrale est de savoir si sa dynamique produit des effets gravitationnels mesurables sans fantômes.",
                },
                {
                  num: "02",
                  title: "Un champ d’ordre biphasique φ",
                  body: "Le champ φ sépare deux selles : une branche cosmologique de type poussière (φ = 0) et une branche galactique polarisée (φ = 1). Le mécanisme complet de transition reste ouvert.",
                },
                {
                  num: "03",
                  title: "Une confrontation réfutable",
                  body: "Chaque version du modèle est testée par scripts reproductibles contre SPARC, Cassini, Saturne, Gaia DR4, Palomar 14, le lentillage KiDS/Euclid et les contraintes DESI / GW170817.",
                },
              ].map((item) => (
                <article
                  key={item.num}
                  className="p-6 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] space-y-2.5"
                >
                  <div className="font-serif text-2xl text-cyan-700 dark:text-[#78d8df]">
                    {item.num}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 02 — ARCHITECTURE CONCEPTUELLE (DEUX SELLES) */}
        <section
          id="modele"
          className="vcg-reveal py-16 sm:py-20 border-t border-slate-200 dark:border-[#1a2c40]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                  02. Architecture biphasique
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                  Deux selles, deux comportements.
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Cette architecture résume le cadre étudié dans le dépôt. Elle ne
                constitue pas une preuve que ces deux phases existent dans la nature :
                le passage φ : 0 → 1 et une action stable globale restent à établir.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 items-stretch">
              {/* Saddle 0 */}
              <article className="rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] overflow-hidden flex flex-col">
                <div className="h-48 sm:h-56 bg-[#0b1626] overflow-hidden relative vcg-non-essential">
                  {!imgErrors.s0 ? (
                    <img
                      src={SADDLE0_IMG}
                      alt="Visualisation cosmologique de filaments de poussière froide correspondant à la Selle 0"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, s0: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#132030] to-[#08111c] flex items-center justify-center font-mono text-xs text-[#e4bd7a]">
                      Selle 0 · φ = 0
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                      Selle 0 · φ = 0 · Échelle cosmologique
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Phase de type poussière
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      À grande échelle, cette branche est étudiée comme une composante
                      de type poussière froide sans pression, susceptible de contribuer
                      au fond cosmologique et à la croissance des structures (avec Λ
                      ajoutée manuellement pour l’énergie noire).
                    </p>
                  </div>
                  <div className="px-4 py-3.5 rounded-lg bg-slate-100 dark:bg-[#07111f] border border-slate-200 dark:border-[#20384e] font-serif text-base sm:text-lg text-amber-800 dark:text-[#e4bd7a]">
                    φ = 0 &nbsp;→&nbsp; composante poussière froide + Λ (w = −1)
                  </div>
                </div>
              </article>

              {/* Saddle 1 */}
              <article className="rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] overflow-hidden flex flex-col">
                <div className="h-48 sm:h-56 bg-[#0b1626] overflow-hidden relative vcg-non-essential">
                  {!imgErrors.s1 ? (
                    <img
                      src={SADDLE1_IMG}
                      alt="Visualisation d’une galaxie spirale entourée de contours radiaux polarisés correspondant à la Selle 1"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, s1: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0e2436] to-[#08111c] flex items-center justify-center font-mono text-xs text-[#78d8df]">
                      Selle 1 · φ = 1
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono text-cyan-700 dark:text-[#78d8df]">
                      Selle 1 · φ = 1 · Échelle galactique
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Phase polarisée (loi μ₂D)
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Dans les galaxies à disque calmes, le dépôt étudie une phase
                      polarisée filtrée sur une longueur de cohérence ξ. La loi μ₂D est
                      explicitement une interpolation empirique ajustée aux données
                      SPARC, et non une dérivation fondamentale.
                    </p>
                  </div>
                  <div className="px-4 py-3.5 rounded-lg bg-slate-100 dark:bg-[#07111f] border border-slate-200 dark:border-[#20384e] font-serif text-base sm:text-lg text-cyan-800 dark:text-[#78d8df]">
                    μ₂D(x) = 1 − (1 + √(2x)) e<sup>−√(2x)</sup>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 03 — LABORATOIRE INTERACTIF */}
        <section
          id="laboratoire"
          className="vcg-reveal py-16 sm:py-20 border-t border-slate-200 dark:border-[#1a2c40]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                  03. Laboratoire interactif
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                  Explorer la loi μ₂D et les bornes sur ξ.
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Manipulez directement l’échelle d’accélération a₀ pour comparer μ₂D à
                McGaugh, MOND simple et au seuil d’instabilité V42, ou faites varier la
                longueur de cohérence ξ face aux contraintes Cassini, Saturne et Gaia.
              </p>
            </div>

            <PhysicsLab />
          </div>
        </section>

        {/* SECTION 04 — ÉTAT DES ANALYSES V40–V44 */}
        <section
          id="resultats"
          className="vcg-reveal py-16 sm:py-20 border-t border-slate-200 dark:border-[#1a2c40]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                  04. État des analyses (V40.2 → V44)
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                  Les chiffres reproduits, avec leur contexte.
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Toutes les valeurs ci-dessous proviennent des scripts Python et audits
                JSON consignés dans le dépôt. Elles décrivent des ajustements et
                comparaisons statistiques, y compris lorsque ceux-ci fragilisent μ₂D.
              </p>
            </div>

            <AnalysisSection />
          </div>
        </section>

        {/* SECTION 05 — LIMITES OUVERTES & RÉTRACTATIONS */}
        <section
          id="limites"
          className="vcg-reveal py-16 sm:py-20 border-t border-slate-200 dark:border-[#1a2c40]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                  05. Questions ouvertes &amp; autocritique
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                  Ce qui reste à résoudre et ce qui a été retiré.
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Un programme scientifique exploratoire se juge aussi à sa capacité à
                exposer ses points de rupture et à documenter explicitement ses
                erreurs corrigées.
              </p>
            </div>

            {/* 6 Open Problems */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {OPEN_PROBLEMS.map((prob) => (
                <article
                  key={prob.title}
                  className="p-5 rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] space-y-2"
                >
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {prob.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {prob.text}
                  </p>
                </article>
              ))}
            </div>

            {/* Retracted Claims Register */}
            <div className="rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Registre des affirmations rétractées (cycles V30–V37)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Erreurs détectées dans les notes antérieures et consignées dans{" "}
                    <code className="font-mono">
                      docs/REGISTRE_CORRECTIONS_V30_V38.3.md
                    </code>
                    .
                  </p>
                </div>
                <a
                  href="#bibliotheque"
                  className="text-xs font-semibold text-cyan-700 dark:text-[#78d8df] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire le registre complet</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid md:grid-cols-2 gap-3 pt-1">
                {RETRACTED_CLAIMS.map((item) => (
                  <div
                    key={item.claim}
                    className="p-4 rounded-lg bg-slate-50 dark:bg-[#081321] border border-slate-200 dark:border-[#1c2f44] space-y-1"
                  >
                    <div className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                      ✖ {item.claim}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06 — BIBLIOTHÈQUE COMPLÈTE (119 PDF + 37 MD) & REPRODUCTIBILITÉ */}
        <section
          id="bibliotheque"
          className="vcg-reveal py-16 sm:py-20 border-t border-slate-200 dark:border-[#1a2c40]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs font-mono text-amber-700 dark:text-[#e4bd7a]">
                  06. Bibliothèque intégrale &amp; PDF
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]">
                  Les 119 notes PDF et 37 documents du dépôt.
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Consultez directement chaque PDF (8 notes exploratoires Réflexions V41
                + 111 archives historiques V1–V40.2) ou chaque synthèse Markdown grâce
                au lecteur intégré, ou téléchargez les fichiers originaux depuis GitHub.
              </p>
            </div>

            <DocumentLibrary />

            {/* Reproducibility Box */}
            <div className="rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-xl">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Terminal className="w-4 h-4 text-cyan-700 dark:text-[#78d8df]" />
                  <span>Reproduire les calculs localement (~3 min)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Le script <code className="font-mono">run_all.py</code> vérifie la
                  copie locale SPARC (175 fichiers{" "}
                  <code className="font-mono">*_rotmod.dat</code>), génère les résumés
                  JSON dans <code className="font-mono">results/</code> et lance la
                  suite <code className="font-mono">pytest</code>. Les tests vérifient
                  l’exactitude numérique des calculs, pas la validité physique de la
                  théorie.
                </p>
              </div>

              <div className="w-full lg:w-[440px] shrink-0 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden">
                <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>bash · azertylm/vcg-theory</span>
                  <button
                    type="button"
                    onClick={handleCopyRepro}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
                  <code>{REPRO_CMD}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-[#1a2c40] py-12 pb-24 sm:pb-14 bg-white/95 dark:bg-[#060f1c]/95 text-slate-600 dark:text-slate-400 text-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <div className="font-bold text-slate-900 dark:text-white">
              VCG — Vide à Cohérence Gravitationnelle
            </div>
            <div>Un programme de recherche exploratoire initié par Valentin Richaud.</div>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pt-1">
              Présentation indépendante du dépôt GitHub{" "}
              <code className="font-mono">azertylm/vcg-theory</code>. Les calculs et
              analyses ont été assistés par des outils d’intelligence artificielle.
              Aucun résultat ne doit être présenté comme validé par les pairs ou
              confirmé expérimentalement sans publication et vérification
              indépendantes.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm shrink-0">
            <a
              href="mailto:contact@alphabette.fr"
              className="text-cyan-700 dark:text-[#78d8df] hover:underline font-medium"
            >
              Contacter l’auteur (contact@alphabette.fr)
            </a>
            <a
              href="https://github.com/azertylm/vcg-theory"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-700 dark:text-[#78d8df] hover:underline font-medium inline-flex items-center gap-1"
            >
              <span>Code source sur GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <div className="text-xs text-slate-500 dark:text-slate-500 pt-2">
              © 2026 · Valentin Richaud · Écosystème Alphabette
            </div>
          </div>
        </div>
      </footer>

      {/* CONSOLE AUDIO STELLAIRE & OUVERTURE 2001 (DO - SOL - DO) */}
      <StellarAudioDock />

      {/* Back to top button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Retour en haut de la page"
          className="no-print fixed right-4 bottom-4 z-30 w-11 h-11 rounded-full bg-white dark:bg-[#10263a] border border-slate-300 dark:border-[#24384d] text-cyan-700 dark:text-[#78d8df] shadow-lg flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
