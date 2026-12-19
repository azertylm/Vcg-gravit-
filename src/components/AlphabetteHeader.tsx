import React, { useEffect, useRef, useState } from "react";
import {
  BarChart2,
  Check,
  Crown,
  ExternalLink,
  Heart,
  LayoutGrid,
  Moon,
  MoreHorizontal,
  Star,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface AlphabetteApp {
  id: string;
  name: string;
  desc: string;
  url: string;
  isNew?: boolean;
}

const SUITE_APPS: AlphabetteApp[] = [
  {
    id: "vcg",
    name: "VCG — Vide à Cohérence Gravitationnelle",
    desc: "Programme de recherche exploratoire sur le khronon, SPARC et bibliothèque intégrale (119 PDF).",
    url: "https://github.com/azertylm/vcg-theory",
    isNew: true,
  },
  {
    id: "info-perso",
    name: "Info Perso",
    desc: "Carnet d’informations essentielles, contacts d’urgence et repères du quotidien.",
    url: "https://alphabette.fr",
  },
  {
    id: "mon-budget",
    name: "Mon Budget Clair",
    desc: "Suivi simplifié des dépenses mensuelles et de l’épargne sans jargon bancaire.",
    url: "https://alphabette.fr",
    isNew: true,
  },
  {
    id: "sante-rappel",
    name: "Mémo Santé & Ordonnances",
    desc: "Rappels de prises, rendez-vous médicaux et fiches pratiques accessibles.",
    url: "https://alphabette.fr",
  },
  {
    id: "courrier-facile",
    name: "Courrier Facile",
    desc: "Modèles de lettres administratives prêtes à imprimer et à envoyer.",
    url: "https://alphabette.fr",
    isNew: true,
  },
  {
    id: "labo-eu",
    name: "Laboratoire alphabette.eu",
    desc: "Prototypes expérimentaux, outils scientifiques et essais ouverts de l’écosystème.",
    url: "https://alphabette.eu",
  },
];

type ActiveModal =
  | null
  | "apps"
  | "new"
  | "subscription"
  | "donate"
  | "install"
  | "feedback"
  | "language";

interface AlphabetteHeaderProps {
  isDark: boolean;
  onToggleDark: () => void;
  isBigMode: boolean;
  onToggleBigMode: () => void;
  isSimpleMode: boolean;
  onToggleSimpleMode: () => void;
  onToast: (msg: string) => void;
}

export const AlphabetteHeader: React.FC<AlphabetteHeaderProps> = ({
  isDark,
  onToggleDark,
  isBigMode,
  onToggleBigMode,
  isSimpleMode,
  onToggleSimpleMode,
  onToast,
}) => {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lang, setLang] = useState<"FR" | "EN">("FR");
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("alphabette_favorites");
      return saved ? JSON.parse(saved) : ["vcg"];
    } catch {
      return ["vcg"];
    }
  });

  const [isPinned, setIsPinned] = useState<boolean>(() => {
    try {
      return localStorage.getItem("alphabette_pinned_vcg") === "true";
    } catch {
      return false;
    }
  });

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem("alphabette_favorites", JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setActiveModal(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePin = () => {
    const next = !isPinned;
    setIsPinned(next);
    try {
      localStorage.setItem("alphabette_pinned_vcg", String(next));
    } catch {
      // ignore
    }
    setMenuOpen(false);
    onToast(next ? "VCG épinglée dans vos raccourcis." : "Épinglage retiré.");
  };

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onToast("La lecture vocale n’est pas disponible sur ce navigateur.");
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const mainEl = document.querySelector("main");
    const rawText = mainEl?.innerText || document.body.innerText;
    const cleaned = rawText.replace(/\s+/g, " ").trim().slice(0, 6000);
    if (!cleaned) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = lang === "FR" ? "fr-FR" : "en-US";
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handlePrint = () => {
    setMenuOpen(false);
    setTimeout(() => window.print(), 100);
  };

  const handleSimpleMode = () => {
    onToggleSimpleMode();
    setMenuOpen(false);
    onToast(
      !isSimpleMode
        ? "Mode simple activé : lecture agrandie et mise en page épurée."
        : "Mode standard rétabli."
    );
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackSent(true);
    setFeedbackText("");
    setTimeout(() => {
      setFeedbackSent(false);
      setActiveModal(null);
      onToast("Merci pour votre retour sur VCG.");
    }, 1100);
  };

  const newApps = SUITE_APPS.filter((a) => a.isNew);

  return (
    <>
      <header className="no-print sticky top-0 z-40 w-full select-none">
        {/* 1. BARRE SUPÉRIEURE — Top Bar Écosystème Alphabette (fixed px dimensions) */}
        <div className="w-full h-[46px] sm:h-[50px] px-[10px] sm:px-[16px] bg-[#182334] dark:bg-[#0b1220] text-white flex items-center justify-between gap-[6px] flex-nowrap border-b border-white/10">
          <div className="flex items-center gap-[6px] sm:gap-[10px] min-w-0 flex-nowrap">
            {/* 1. Logo + Nom */}
            <a
              href="https://alphabette.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-[7px] shrink-0 text-white hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded-[6px]"
              aria-label="Accueil alphabette.fr"
            >
              <span className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] rounded-full bg-[#3355d1] flex items-center justify-center text-[15px] sm:text-[16px] font-extrabold leading-none text-white shrink-0">
                a
              </span>
              <span className="text-[15px] sm:text-[17px] font-bold tracking-tight lowercase leading-none whitespace-nowrap">
                alphabette
              </span>
            </a>

            {/* 2. Bouton .eu */}
            <a
              href="https://alphabette.eu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Laboratoire alphabette.eu"
              className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[12px] sm:text-[13px] font-semibold text-white shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              .eu
            </a>

            {/* 3. Bouton Toutes les applis */}
            <button
              type="button"
              onClick={() => setActiveModal("apps")}
              aria-label="Toutes les applis de la suite Alphabette"
              className="w-[34px] h-[34px] sm:w-auto sm:h-[36px] sm:px-[10px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center gap-[6px] text-white shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <LayoutGrid className="w-[17px] h-[17px] shrink-0" />
              <span className="hidden sm:inline text-[12.5px] font-semibold whitespace-nowrap">
                Toutes les applis
              </span>
            </button>

            {/* 4. Bouton NEW */}
            <button
              type="button"
              onClick={() => setActiveModal("new")}
              aria-label="Nouveautés de la suite Alphabette"
              className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <span className="rounded-[4px] bg-gradient-to-br from-sky-200 to-sky-400 text-[#0f172a] text-[9px] font-extrabold uppercase tracking-[0.03em] px-[4px] py-[2px] leading-none">
                NEW
              </span>
            </button>
          </div>

          {/* 5. Bouton Abonnement */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveModal("subscription")}
              aria-label="Abonnement Alphabette"
              className="h-[34px] sm:h-[36px] px-[10px] sm:px-[14px] rounded-full bg-white/10 hover:bg-white/15 border-[1.5px] border-[#f59e0b] flex items-center gap-[5px] sm:gap-[6px] text-[#fbbf24] text-[12.5px] sm:text-[13.5px] font-bold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <Crown className="w-[14px] h-[14px] text-[#f59e0b] shrink-0" />
              <span>Abonnement</span>
            </button>
          </div>
        </div>

        {/* 2. BARRE INFÉRIEURE — Application active & Accessibilité (fixed px dimensions) */}
        <div className="w-full h-[54px] sm:h-[58px] px-[10px] sm:px-[16px] bg-white dark:bg-[#0f172a] border-b border-[#e2e8f0] dark:border-[#334155] flex items-center justify-between gap-[6px] flex-nowrap">
          {/* Bloc gauche : Titre & sous-titre */}
          <div className="min-w-0 flex-1 flex flex-col justify-center">
            <a
              href="#accueil"
              className="inline-flex items-center gap-[5px] min-w-0 max-w-full group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 rounded-[4px]"
            >
              <span className="text-[14.5px] sm:text-[20px] font-bold tracking-tight text-[#3f51b5] dark:text-white truncate leading-tight">
                VCG — Gravité
              </span>
              {isPinned && (
                <Star
                  className="w-[13px] h-[13px] text-amber-500 fill-amber-400 shrink-0"
                  aria-label="Application épinglée"
                />
              )}
            </a>
            <span className="text-[9px] sm:text-[10.5px] uppercase tracking-[0.04em] text-[#64748b] dark:text-slate-400 truncate leading-tight mt-[1px]">
              VIDE À COHÉRENCE GRAV.
            </span>
          </div>

          {/* Bloc droit : exactement 5 contrôles d’accessibilité */}
          <div className="flex items-center gap-[4px] sm:gap-[7px] shrink-0">
            {/* 1. Bouton Don */}
            <button
              type="button"
              onClick={() => setActiveModal("donate")}
              aria-label="Soutenir le projet par un don"
              className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-[10px] sm:rounded-[11px] bg-[#db2777] hover:bg-[#be185d] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
            >
              <Heart className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] fill-white text-white" />
            </button>

            {/* 2. Bouton BIG */}
            <button
              type="button"
              onClick={onToggleBigMode}
              aria-pressed={isBigMode}
              aria-label={
                isBigMode
                  ? "Désactiver le mode grand texte BIG"
                  : "Activer le mode grand texte BIG"
              }
              className={`h-[34px] sm:h-[38px] px-[8px] sm:px-[11px] rounded-[10px] sm:rounded-[11px] flex items-center gap-[4px] text-white font-bold shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                isBigMode
                  ? "bg-[#312e81] ring-2 ring-amber-400"
                  : "bg-[#4338ca] hover:bg-[#3730a3]"
              }`}
            >
              <span className="text-[12px] sm:text-[14px] leading-none tracking-tight">
                BIG
              </span>
              <BarChart2 className="w-[14px] h-[14px] sm:w-[15px] sm:h-[15px] shrink-0" />
            </button>

            {/* 3. Bouton Mode Nuit / Jour */}
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={
                isDark ? "Passer en mode jour clair" : "Passer en mode nuit sombre"
              }
              className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border border-[#e2e8f0] dark:border-[#334155] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
            >
              {isDark ? (
                <Sun className="w-[17px] h-[17px] text-[#fbbf24]" />
              ) : (
                <Moon className="w-[17px] h-[17px] text-[#334155]" />
              )}
            </button>

            {/* 4. Bouton Lecture à haute voix */}
            <button
              type="button"
              onClick={toggleSpeech}
              aria-pressed={isSpeaking}
              aria-label={
                isSpeaking
                  ? "Arrêter la lecture à haute voix"
                  : "Lire le contenu de la page à haute voix"
              }
              className={`w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                isSpeaking
                  ? "bg-[#047857] border-[#047857] text-white"
                  : "bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border-[#e2e8f0] dark:border-[#334155] text-[#334155] dark:text-slate-200"
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="w-[17px] h-[17px]" />
              ) : (
                <Volume2 className="w-[17px] h-[17px]" />
              )}
            </button>

            {/* 5. Bouton Plus d'options (...) */}
            <div className="relative shrink-0" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Plus d’options"
                className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border border-[#e2e8f0] dark:border-[#334155] text-[#334155] dark:text-slate-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
              >
                <MoreHorizontal className="w-[18px] h-[18px]" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Menu d’options Alphabette"
                  className="absolute right-0 mt-[8px] w-[260px] rounded-[12px] bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 shadow-xl py-[6px] z-50 text-[14px] text-slate-800 dark:text-slate-100"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={togglePin}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>⭐ Épingler cette appli</span>
                    {isPinned && (
                      <Check className="w-[15px] h-[15px] text-amber-500 shrink-0" />
                    )}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal("subscription");
                    }}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>👤 Mon inscription</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSimpleMode}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>🧘 Mode simple</span>
                    {isSimpleMode && (
                      <Check className="w-[15px] h-[15px] text-emerald-500 shrink-0" />
                    )}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal("install");
                    }}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>📱 Installer sur mon téléphone</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal("feedback");
                    }}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>💬 Donner mon avis</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handlePrint}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>🖨️ Imprimer</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal("language");
                    }}
                    className="w-full px-[14px] py-[10px] text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>🌐 Langue</span>
                    <span className="text-[12px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                      {lang}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* MODALES AUTONOMES DE LA DOUBLE BARRE */}
      {activeModal && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="alphabette-modal-title"
            className="w-full max-w-lg rounded-xl bg-white dark:bg-[#0d1b2b] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <h2
                id="alphabette-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                {activeModal === "apps" && "Toutes les applis Alphabette"}
                {activeModal === "new" && "Nouveautés de la suite"}
                {activeModal === "subscription" && "Abonnement Alphabette"}
                {activeModal === "donate" && "Soutenir l’écosystème Alphabette"}
                {activeModal === "install" && "Installer sur mon téléphone"}
                {activeModal === "feedback" && "Donner mon avis"}
                {activeModal === "language" && "Langue de l’interface"}
              </h2>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Fermer la fenêtre"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 max-h-[70vh] overflow-y-auto">
              {(activeModal === "apps" || activeModal === "new") && (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {(activeModal === "apps" ? SUITE_APPS : newApps).map((app) => {
                    const isFav = favorites.includes(app.id);
                    return (
                      <div
                        key={app.id}
                        className="py-3.5 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <a
                            href={app.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 inline-flex items-center gap-1.5"
                          >
                            <span>{app.name}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                          </a>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                            {app.desc}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(app.id)}
                          aria-label={
                            isFav
                              ? `Retirer ${app.name} des favoris`
                              : `Ajouter ${app.name} aux favoris`
                          }
                          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-xl"
                        >
                          {isFav ? "⭐" : "☆"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeModal === "subscription" && (
                <div className="space-y-4">
                  <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    Lancement de l’abonnement payant le{" "}
                    <strong className="text-slate-950 dark:text-amber-300">
                      7 mai
                    </strong>{" "}
                    pour financer l’hébergement souverain, le développement continu
                    et la recherche ouverte de la suite Alphabette.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091524]">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Formule Solo
                      </div>
                      <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        15 €{" "}
                        <span className="text-xs font-sans font-normal text-slate-500 dark:text-slate-400">
                          / an
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                        Accès complet pour une application au choix de la suite.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg border border-amber-500/60 bg-amber-50/60 dark:bg-amber-950/20">
                      <div className="text-xs font-medium text-amber-800 dark:text-amber-300">
                        Formule Intégrale
                      </div>
                      <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        40 €{" "}
                        <span className="text-xs font-sans font-normal text-slate-500 dark:text-slate-400">
                          / an
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                        Accès illimité à toutes les applications Alphabette (.fr et .eu).
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Les archives scientifiques VCG sur GitHub restent librement
                    consultables et reproductibles.
                  </p>
                </div>
              )}

              {activeModal === "donate" && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    Alphabette est un projet indépendant conçu sans publicité ni
                    revente de données. Votre soutien aide à maintenir les serveurs
                    et la publication ouverte des travaux de recherche.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://alphabette.fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-lg bg-[#db2777] hover:bg-[#be185d] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Contribuer sur alphabette.fr</span>
                    </a>
                    <a
                      href="mailto:contact@alphabette.fr"
                      className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
                    >
                      Contacter l’auteur
                    </a>
                  </div>
                </div>
              )}

              {activeModal === "install" && (
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                  <p>
                    Vous pouvez ajouter ce portail VCG directement sur l’écran
                    d’accueil de votre téléphone :
                  </p>
                  <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091524]">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Sur Android (Chrome)
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      Touchez le menu ⋮ en haut à droite puis sélectionnez « Ajouter à
                      l’écran d’accueil » ou « Installer l’application ».
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091524]">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Sur iPhone / iPad (Safari)
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      Touchez l’icône Partager en bas de l’écran puis choisissez « Sur
                      l’écran d’accueil ».
                    </p>
                  </div>
                </div>
              )}

              {activeModal === "feedback" && (
                <form onSubmit={handleSubmitFeedback} className="space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Une remarque scientifique, une erreur repérée ou une suggestion
                    d’amélioration pour le portail VCG ?
                  </p>
                  <textarea
                    rows={4}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Écrivez votre message ici..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#07111f] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href="mailto:contact@alphabette.fr?subject=Retour%20VCG"
                      className="text-xs text-cyan-700 dark:text-cyan-400 hover:underline"
                    >
                      Ou écrire directement à contact@alphabette.fr
                    </a>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer transition-colors"
                    >
                      {feedbackSent ? "Envoyé !" : "Envoyer"}
                    </button>
                  </div>
                </form>
              )}

              {activeModal === "language" && (
                <div className="space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Choisissez la langue pour la lecture vocale et les repères
                    d’interface (les documents sources sont disponibles en français
                    et en anglais dans le dépôt).
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setLang("FR");
                        setActiveModal(null);
                        onToast("Langue réglée sur Français (FR).");
                      }}
                      className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                        lang === "FR"
                          ? "border-cyan-600 dark:border-cyan-400 bg-cyan-50 dark:bg-cyan-950/30"
                          : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <div className="font-semibold">Français</div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        FR · Principal
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLang("EN");
                        setActiveModal(null);
                        onToast("Lecture vocale réglée sur English (EN).");
                      }}
                      className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                        lang === "EN"
                          ? "border-cyan-600 dark:border-cyan-400 bg-cyan-50 dark:bg-cyan-950/30"
                          : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <div className="font-semibold">English</div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        EN · Synthèse vocale
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-end bg-slate-50 dark:bg-[#091524]">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
