// Auto-indexed from https://github.com/azertylm/vcg-theory (main branch)
// Total: 119 PDFs + 37 Markdown documents

export type DocumentCategory =
  | "recommended"
  | "reflexions_v41"
  | "v38_v40"
  | "v30_v37"
  | "v12_v29"
  | "v01_v11"
  | "autres"
  | "markdown";

export interface VcgDocument {
  id: string;
  type: "pdf" | "md";
  path: string;
  title: string;
  version: string;
  category: DocumentCategory;
  sizeBytes: number;
  isHistorical: boolean;
  summary?: string;
  sha256?: string;
  auditNote?: string;
}

export const REPO_OWNER = "azertylm";
export const REPO_NAME = "vcg-theory";
export const REPO_BRANCH = "main";

export function encodeRepoPath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}

export function getGithubBlobUrl(path: string): string {
  return `https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/${REPO_BRANCH}/${encodeRepoPath(path)}`;
}

export function getGithubRawUrl(path: string): string {
  return `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/${encodeRepoPath(path)}`;
}

export function getGooglePdfViewerUrl(path: string): string {
  const raw = getGithubRawUrl(path);
  return `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(raw)}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
}

export const VCG_PDF_DOCUMENTS: VcgDocument[] = [
  {
    "id": "pdf-115",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_07_audit_interne_action_sigma_mu.pdf",
    "title": "Audit interne : signe de σ, statut de μ(x), cohérence de a₀ et de SPARC",
    "version": "V41 · Note 7",
    "category": "reflexions_v41",
    "sizeBytes": 250474,
    "isHistorical": false,
    "summary": "Audit critique interne du signe de σ et du statut empirique de la loi d’interpolation μ₂D sur SPARC.",
    "sha256": "b4fb7ab06b67dc6ec045f2aaf04ef31f650029aa50bf6d92e875ae2dee2a799c",
    "auditNote": "μ₂D confirmée comme loi empirique dans le README."
  },
  {
    "id": "pdf-112",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_04_lentillage_faible.pdf",
    "title": "Le lentillage faible comme juge de paix (KiDS-1000, Mistele et al. 2024, Euclid) : CDM, condensat, MOND",
    "version": "V41 · Note 4",
    "category": "reflexions_v41",
    "sizeBytes": 52900,
    "isHistorical": false,
    "summary": "Matrice de falsification comparant CDM, condensat et MOND face au lentillage faible à grand rayon (250–1000 kpc).",
    "sha256": "79f1f5b19fac4045ec0568e0153fba21a4d4315c1dece8a17625b299ce608dd0",
    "auditNote": "Matrice qualitative — aucun calcul interne."
  },
  {
    "id": "pdf-117",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_caustiques_pression_quantique.pdf",
    "title": "Mur n° 1 : caustiques dans les amas (Amas du Boulet) et régularisation par condensat quantique",
    "version": "V41 · Note 2",
    "category": "reflexions_v41",
    "sizeBytes": 117161,
    "isHistorical": false,
    "summary": "Propose un champ complexe quasi libre contre les caustiques dans les amas en collision. Non encore simulé.",
    "sha256": "34f14f6f289211aec59aa66e9ecd98d06272b94b3b20412aafaf64579d4783d4",
    "auditNote": "Piste ouverte — aucune simulation numérique."
  },
  {
    "id": "pdf-119",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_origine_a0_horizon.pdf",
    "title": "Mur n° 2 : origine de l’échelle a₀ ≈ cH₀/(2π), horizon de Sitter et test décisif a₀(z)",
    "version": "V41 · Note 3",
    "category": "reflexions_v41",
    "sizeBytes": 135426,
    "isHistorical": false,
    "summary": "Compare trois explications de a₀ et propose a₀(z) comme discriminant observationnel. Le dépôt traite le voisinage avec cH_Λ/(2π) comme une coïncidence d’ordre de grandeur (11 %).",
    "sha256": "ee010795e20afa2459b59caa0fd467c0dea23bd50507ffbe839c845ca9a97306",
    "auditNote": "Coïncidence d’ordre de grandeur (11 %)."
  },
  {
    "id": "pdf-113",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_05_stabilite_trous_noirs.pdf",
    "title": "Mur n° 3 : stabilité non linéaire, fantômes, BBN/Tcherenkov, vides cosmiques et trous noirs",
    "version": "V41 · Note 5",
    "category": "reflexions_v41",
    "sizeBytes": 357026,
    "isHistorical": false,
    "summary": "Étude de la stabilité non linéaire, contraintes BBN/Tcherenkov et trous noirs. 33 chiffres vérifiables recalculés par verify_notes_v41.py.",
    "sha256": "4c827a13d22ee04f2d52c7f66f1afc940a62ac7b2df15346648aff8c529b5abb",
    "auditNote": "Chiffres vérifiables recalculés (notes_v41_checks.json)."
  },
  {
    "id": "pdf-114",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_06_contraintes_locales_ppn.pdf",
    "title": "Mur n° 4 : contraintes locales (Cassini, quadrupole Q₂, pulsars α₁ et α₂) et bilan des branches",
    "version": "V41 · Note 6",
    "category": "reflexions_v41",
    "sizeBytes": 345502,
    "isHistorical": false,
    "summary": "Analyse PPN, sonde Cassini, densité sombre à Saturne et contraintes sur les pulsars binaires. Chiffres recalculés par verify_notes_v41.py.",
    "sha256": "f31524bb741cbe75ed1f6df496a629c0b07ea1f9c866834dbbbd9a1fa049d1dd",
    "auditNote": "Chiffres vérifiables recalculés (notes_v41_checks.json)."
  },
  {
    "id": "pdf-116",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_08_preprint_unique_nettoyage.pdf",
    "title": "Plan du préprint unique, cahier de nettoyage du dépôt et organisation éditoriale",
    "version": "V41 · Note 8",
    "category": "reflexions_v41",
    "sizeBytes": 17262,
    "isHistorical": false,
    "summary": "Fixe le plan du préprint de synthèse en six sections (docs/PREPRINT_VCG_SYNTHESIS.md) et la structuration du dépôt.",
    "sha256": "766bcf0f995b38f2755f4d53ed4c6719b34bd59f6f13b1fa1a398c91dca61fa8",
    "auditNote": "Plan éditorial du préprint."
  },
  {
    "id": "pdf-118",
    "type": "pdf",
    "path": "notes/reflexions_v41/note_vcg_khronon_mecanisme.pdf",
    "title": "Séparation temps/espace par le khronon, poussière CMB, loi galactique et quatre murs ouverts",
    "version": "V41 · Note 1",
    "category": "reflexions_v41",
    "sizeBytes": 143415,
    "isHistorical": false,
    "summary": "Sépare le temps et l’espace avec un vecteur unitaire de type temps (architecture AeST) et liste quatre murs : caustiques, origine de a₀, stabilité non linéaire, contraintes PPN.",
    "sha256": "2fcc07388b4d7a0ca06ba8748269c9406b2103e497afbc103c71985a844f5ab1",
    "auditNote": "Note exploratoire (18 déc. 2026) — chiffres non recalculés."
  },
  {
    "id": "pdf-98",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V38.0_FR.pdf",
    "title": "VCG Note V38.0 FR",
    "version": "V38.0",
    "category": "v38_v40",
    "sizeBytes": 69539,
    "isHistorical": true
  },
  {
    "id": "pdf-99",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V38.2_FR.pdf",
    "title": "VCG Note V38.2 FR",
    "version": "V38.2",
    "category": "v38_v40",
    "sizeBytes": 74151,
    "isHistorical": true
  },
  {
    "id": "pdf-100",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V38.5_FR.pdf",
    "title": "VCG Note V38.5 FR",
    "version": "V38.5",
    "category": "v38_v40",
    "sizeBytes": 69298,
    "isHistorical": true
  },
  {
    "id": "pdf-101",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V38.7_FR.pdf",
    "title": "VCG Note V38.7 FR",
    "version": "V38.7",
    "category": "v38_v40",
    "sizeBytes": 73089,
    "isHistorical": true
  },
  {
    "id": "pdf-102",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V38.8_FR.pdf",
    "title": "VCG Note V38.8 FR",
    "version": "V38.8",
    "category": "v38_v40",
    "sizeBytes": 81830,
    "isHistorical": true
  },
  {
    "id": "pdf-103",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V39.0_FR.pdf",
    "title": "VCG Note V39.0 FR",
    "version": "V39.0",
    "category": "v38_v40",
    "sizeBytes": 67368,
    "isHistorical": true
  },
  {
    "id": "pdf-104",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V39.1_FR.pdf",
    "title": "VCG Note V39.1 FR",
    "version": "V39.1",
    "category": "v38_v40",
    "sizeBytes": 71285,
    "isHistorical": true
  },
  {
    "id": "pdf-105",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V39.2_FR.pdf",
    "title": "VCG Note V39.2 FR",
    "version": "V39.2",
    "category": "v38_v40",
    "sizeBytes": 60201,
    "isHistorical": true
  },
  {
    "id": "pdf-106",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V39.3_FR.pdf",
    "title": "VCG Note V39.3 FR",
    "version": "V39.3",
    "category": "v38_v40",
    "sizeBytes": 58695,
    "isHistorical": true
  },
  {
    "id": "pdf-107",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V39.4_FR.pdf",
    "title": "VCG Note V39.4 FR",
    "version": "V39.4",
    "category": "v38_v40",
    "sizeBytes": 58146,
    "isHistorical": true
  },
  {
    "id": "pdf-108",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V40.0_FR.pdf",
    "title": "VCG Note V40.0 FR",
    "version": "V40.0",
    "category": "v38_v40",
    "sizeBytes": 65354,
    "isHistorical": true
  },
  {
    "id": "pdf-109",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_Note_V40.1_FR.pdf",
    "title": "VCG Note V40.1 FR",
    "version": "V40.1",
    "category": "v38_v40",
    "sizeBytes": 61826,
    "isHistorical": true
  },
  {
    "id": "pdf-97",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG V38.4 — Pourquoi la phase φ = 1 ne s'ouvre pas dans les galaxies.pdf",
    "title": "VCG V38.4 — Pourquoi la phase φ = 1 ne s'ouvre pas dans les galaxies",
    "version": "V38.4",
    "category": "v38_v40",
    "sizeBytes": 206817,
    "isHistorical": true
  },
  {
    "id": "pdf-111",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/Vide à Cohérence Gravitationnelle (VCG V38.6 — Équilibre Deux-Fluides, Saturation Causale CMB et Cœur des Amas).pdf",
    "title": "VCG V38.6 — Équilibre Deux-Fluides, Saturation Causale CMB et Cœur des Amas",
    "version": "V38.6",
    "category": "v38_v40",
    "sizeBytes": 178542,
    "isHistorical": true
  },
  {
    "id": "pdf-110",
    "type": "pdf",
    "path": "archive/notes_historiques/v38_v40/VCG_V40.2_audit_Sigma0_z2_issues_paradoxe.pdf",
    "title": "VCG V40.2 audit Sigma0 z2 issues paradoxe",
    "version": "V40.2",
    "category": "v38_v40",
    "sizeBytes": 182393,
    "isHistorical": true
  },
  {
    "id": "pdf-81",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_Note_V30.0_FR.pdf",
    "title": "VCG Note V30.0 FR",
    "version": "V30.0",
    "category": "v30_v37",
    "sizeBytes": 384731,
    "isHistorical": true
  },
  {
    "id": "pdf-82",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_Note_V30.1_FR.pdf",
    "title": "VCG Note V30.1 FR",
    "version": "V30.1",
    "category": "v30_v37",
    "sizeBytes": 426600,
    "isHistorical": true
  },
  {
    "id": "pdf-89",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V30.2 — Trous Noirs à Horizon Universel, Thermodynamique Primordiale du Selle 0 et Fermeture Paramétrique).pdf",
    "title": "VCG V30.2 — Trous Noirs à Horizon Universel, Thermodynamique Primordiale du Selle 0 et Fermeture Paramétrique",
    "version": "V30.2",
    "category": "v30_v37",
    "sizeBytes": 212207,
    "isHistorical": true
  },
  {
    "id": "pdf-90",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V30.3 — Quench Collisionnel Dynamique, Triple Paradoxe de la Friction et Bilan Énergétique des Fusions).pdf",
    "title": "VCG V30.3 — Quench Collisionnel Dynamique, Triple Paradoxe de la Friction et Bilan Énergétique des Fusions",
    "version": "V30.3",
    "category": "v30_v37",
    "sizeBytes": 190660,
    "isHistorical": true
  },
  {
    "id": "pdf-91",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V30.4 — Fond Stochastique PTA, Plans de Satellites et Bascule par Dépouillement de Marée).pdf",
    "title": "VCG V30.4 — Fond Stochastique PTA, Plans de Satellites et Bascule par Dépouillement de Marée",
    "version": "V30.4",
    "category": "v30_v37",
    "sizeBytes": 183260,
    "isHistorical": true
  },
  {
    "id": "pdf-92",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V35.0 — Aube Cosmique, Galaxies Précoces JWST, Signal 21 cm et Réionisation).pdf",
    "title": "VCG V35.0 — Aube Cosmique, Galaxies Précoces JWST, Signal 21 cm et Réionisation",
    "version": "V35.0",
    "category": "v30_v37",
    "sizeBytes": 171746,
    "isHistorical": true
  },
  {
    "id": "pdf-93",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V35.1 — Feuille de Route Expérimentale 2026–2035 et Matrice de Falsification).pdf",
    "title": "VCG V35.1 — Feuille de Route Expérimentale 2026–2035 et Matrice de Falsification",
    "version": "V35.1",
    "category": "v30_v37",
    "sizeBytes": 156602,
    "isHistorical": true
  },
  {
    "id": "pdf-94",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V35.2 Révisée — Inférence Bayésienne, Pénalité d'Occam et Matrice de Fisher).pdf",
    "title": "VCG V35.2 Révisée — Inférence Bayésienne, Pénalité d'Occam et Matrice de Fisher",
    "version": "V35.2",
    "category": "v30_v37",
    "sizeBytes": 187973,
    "isHistorical": true
  },
  {
    "id": "pdf-95",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V36.0 — Architecture Numérique AMR, Solveur Multigrille Biphasique et Coût de Calcul).pdf",
    "title": "VCG V36.0 — Architecture Numérique AMR, Solveur Multigrille Biphasique et Coût de Calcul",
    "version": "V36.0",
    "category": "v30_v37",
    "sizeBytes": 176297,
    "isHistorical": true
  },
  {
    "id": "pdf-83",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_V36.1_completion_UV_Horava_Lifshitz.pdf",
    "title": "VCG V36.1 completion UV Horava Lifshitz",
    "version": "V36.1",
    "category": "v30_v37",
    "sizeBytes": 177931,
    "isHistorical": true
  },
  {
    "id": "pdf-84",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_V36.2_horizon_de_Sitter.pdf",
    "title": "VCG V36.2 horizon de Sitter",
    "version": "V36.2",
    "category": "v30_v37",
    "sizeBytes": 182128,
    "isHistorical": true
  },
  {
    "id": "pdf-85",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_V36.3_tensions_H0_S8.pdf",
    "title": "VCG V36.3 tensions H0 S8",
    "version": "V36.3",
    "category": "v30_v37",
    "sizeBytes": 174845,
    "isHistorical": true
  },
  {
    "id": "pdf-80",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG V37.0 — Audit Cassini, SPARC, Gaia DR4 et bilan de la poussière.pdf",
    "title": "VCG V37.0 — Audit Cassini, SPARC, Gaia DR4 et bilan de la poussière",
    "version": "V37.0",
    "category": "v30_v37",
    "sizeBytes": 154366,
    "isHistorical": true
  },
  {
    "id": "pdf-86",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_V37.0_trous_noirs_precoces.pdf",
    "title": "VCG V37.0 trous noirs precoces",
    "version": "V37.0",
    "category": "v30_v37",
    "sizeBytes": 178187,
    "isHistorical": true
  },
  {
    "id": "pdf-87",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_V37.1_manuscrit_maitre_REMPLACE.pdf",
    "title": "VCG V37.1 manuscrit maitre REMPLACE",
    "version": "V37.1",
    "category": "v30_v37",
    "sizeBytes": 196993,
    "isHistorical": true
  },
  {
    "id": "pdf-96",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/Vide à Cohérence Gravitationnelle (VCG V37.2 — Guide de Réponse aux Rapporteurs _ Referee Response Playbook).pdf",
    "title": "VCG V37.2 — Guide de Réponse aux Rapporteurs _ Referee Response Playbook",
    "version": "V37.2",
    "category": "v30_v37",
    "sizeBytes": 158623,
    "isHistorical": true
  },
  {
    "id": "pdf-88",
    "type": "pdf",
    "path": "archive/notes_historiques/v30_v37/VCG_V37.3_benchmarks_et_protocole.pdf",
    "title": "VCG V37.3 benchmarks et protocole",
    "version": "V37.3",
    "category": "v30_v37",
    "sizeBytes": 165066,
    "isHistorical": true
  },
  {
    "id": "pdf-53",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/VCG_Note_Scientifique_V12.0 (1).pdf",
    "title": "VCG Note Scientifique V12.0",
    "version": "V12.0",
    "category": "v12_v29",
    "sizeBytes": 486303,
    "isHistorical": true
  },
  {
    "id": "pdf-54",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/VCG_Note_Scientifique_V13.0 (1).pdf",
    "title": "VCG Note Scientifique V13.0",
    "version": "V13.0",
    "category": "v12_v29",
    "sizeBytes": 495672,
    "isHistorical": true
  },
  {
    "id": "pdf-55",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V13.1 — UFD, Crater II, Amas globulaires et Modèle du Sandwich) (1).pdf",
    "title": "VCG V13.1 — UFD, Crater II, Amas globulaires et Modèle du Sandwich",
    "version": "V13.1",
    "category": "v12_v29",
    "sizeBytes": 195152,
    "isHistorical": true
  },
  {
    "id": "pdf-56",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V14.0 — Gravité à Deux Selles et Dynamique TDGL) (1).pdf",
    "title": "VCG V14.0 — Gravité à Deux Selles et Dynamique TDGL",
    "version": "V14.0",
    "category": "v12_v29",
    "sizeBytes": 203248,
    "isHistorical": true
  },
  {
    "id": "pdf-57",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V15.0 — Géométrie de Cohérence d'Horizon et Validation Hors Échantillon).pdf",
    "title": "VCG V15.0 — Géométrie de Cohérence d'Horizon et Validation Hors Échantillon",
    "version": "V15.0",
    "category": "v12_v29",
    "sizeBytes": 151509,
    "isHistorical": true
  },
  {
    "id": "pdf-58",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V15.1 — Dérivation Dimensionnelle 3+1D et Action de Schwinger-Keldysh).pdf",
    "title": "VCG V15.1 — Dérivation Dimensionnelle 3+1D et Action de Schwinger-Keldysh",
    "version": "V15.1",
    "category": "v12_v29",
    "sizeBytes": 189053,
    "isHistorical": true
  },
  {
    "id": "pdf-59",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V16.0 — Transition de Phase Cosmique, RC100_JWST et Loi de Donato).pdf",
    "title": "VCG V16.0 — Transition de Phase Cosmique, RC100_JWST et Loi de Donato",
    "version": "V16.0",
    "category": "v12_v29",
    "sizeBytes": 210109,
    "isHistorical": true
  },
  {
    "id": "pdf-60",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V17.1 — Excitations Higgs_Goldstone, Effet Pippard et Interrupteur de Friction).pdf",
    "title": "VCG V17.1 — Excitations Higgs_Goldstone, Effet Pippard et Interrupteur de Friction",
    "version": "V17.1",
    "category": "v12_v29",
    "sizeBytes": 183186,
    "isHistorical": true
  },
  {
    "id": "pdf-61",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V18.0 — Double Pincement, Stabilité BCS et Audit Critique de A_s).pdf",
    "title": "VCG V18.0 — Double Pincement, Stabilité BCS et Audit Critique de A_s",
    "version": "V18.0",
    "category": "v12_v29",
    "sizeBytes": 211072,
    "isHistorical": true
  },
  {
    "id": "pdf-62",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V19.0 — Horizon de Higgs à 1 Mpc, Effacement d'Information et Principe de Landauer).pdf",
    "title": "VCG V19.0 — Horizon de Higgs à 1 Mpc, Effacement d'Information et Principe de Landauer",
    "version": "V19.0",
    "category": "v12_v29",
    "sizeBytes": 203861,
    "isHistorical": true
  },
  {
    "id": "pdf-63",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V20.0 — Action Covariante Unifiée du Khronon Mimétique Complexe).pdf",
    "title": "VCG V20.0 — Action Covariante Unifiée du Khronon Mimétique Complexe",
    "version": "V20.0",
    "category": "v12_v29",
    "sizeBytes": 201165,
    "isHistorical": true
  },
  {
    "id": "pdf-64",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V21.0 — Localité de Landau-Lifshitz, Positivité du Vide et Réconciliation Gaia DR3) (1).pdf",
    "title": "VCG V21.0 — Localité de Landau-Lifshitz, Positivité du Vide et Réconciliation Gaia DR3",
    "version": "V21.0",
    "category": "v12_v29",
    "sizeBytes": 216988,
    "isHistorical": true
  },
  {
    "id": "pdf-65",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V22.0 — Action Fermée 2D-Screen, Signature en U et Dérivation Holographique).pdf",
    "title": "VCG V22.0 — Action Fermée 2D-Screen, Signature en U et Dérivation Holographique",
    "version": "V22.0",
    "category": "v12_v29",
    "sizeBytes": 198083,
    "isHistorical": true
  },
  {
    "id": "pdf-66",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V23.0 — Verrou d'Expansion Covariant, Thermodynamique 2D et AGC 114905).pdf",
    "title": "VCG V23.0 — Verrou d'Expansion Covariant, Thermodynamique 2D et AGC 114905",
    "version": "V23.0",
    "category": "v12_v29",
    "sizeBytes": 194392,
    "isHistorical": true
  },
  {
    "id": "pdf-67",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V23.1 — Synthèse Unifiée V20–V23 et État Observationnel Fin 2026).pdf",
    "title": "VCG V23.1 — Synthèse Unifiée V20–V23 et État Observationnel Fin 2026",
    "version": "V23.1",
    "category": "v12_v29",
    "sizeBytes": 197211,
    "isHistorical": true
  },
  {
    "id": "pdf-68",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V24.0 — Identité de Charge de Noether, Autocorrection Hyades et Biais H0).pdf",
    "title": "VCG V24.0 — Identité de Charge de Noether, Autocorrection Hyades et Biais H0",
    "version": "V24.0",
    "category": "v12_v29",
    "sizeBytes": 177217,
    "isHistorical": true
  },
  {
    "id": "pdf-69",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V25.0 — Chocs de Fusion, Trous Noirs Sans Cheveux, BTFR et Clôture Théorique).pdf",
    "title": "VCG V25.0 — Chocs de Fusion, Trous Noirs Sans Cheveux, BTFR et Clôture Théorique",
    "version": "V25.0",
    "category": "v12_v29",
    "sizeBytes": 161835,
    "isHistorical": true
  },
  {
    "id": "pdf-70",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V26.0 — Preuve ADM Sans Fantôme, Tubes de Flux, Audit PPN et Gaia 3D).pdf",
    "title": "VCG V26.0 — Preuve ADM Sans Fantôme, Tubes de Flux, Audit PPN et Gaia 3D",
    "version": "V26.0",
    "category": "v12_v29",
    "sizeBytes": 199605,
    "isHistorical": true
  },
  {
    "id": "pdf-71",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V26.1 Rectifiée — Preuve ADM, Audit Radiatif Pulsars, TOV et Perturbations Linéaires).pdf",
    "title": "VCG V26.1 Rectifiée — Preuve ADM, Audit Radiatif Pulsars, TOV et Perturbations Linéaires",
    "version": "V26.1",
    "category": "v12_v29",
    "sizeBytes": 208825,
    "isHistorical": true
  },
  {
    "id": "pdf-72",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V26.2 — Échelle 40 pc NGC 2419, Horizon Universel et Audit Fornax).pdf",
    "title": "VCG V26.2 — Échelle 40 pc NGC 2419, Horizon Universel et Audit Fornax",
    "version": "V26.2",
    "category": "v12_v29",
    "sizeBytes": 176790,
    "isHistorical": true
  },
  {
    "id": "pdf-73",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V27.0 — Disques et Barres Galactiques, Thermodynamique de l'Horizon Universel et SMBH LISA_PTA).pdf",
    "title": "VCG V27.0 — Disques et Barres Galactiques, Thermodynamique de l'Horizon Universel et SMBH LISA_PTA",
    "version": "V27.0",
    "category": "v12_v29",
    "sizeBytes": 177738,
    "isHistorical": true
  },
  {
    "id": "pdf-74",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V27.1 — Orbite S2, Supervides ISW et EDP 2D AQUAL).pdf",
    "title": "VCG V27.1 — Orbite S2, Supervides ISW et EDP 2D AQUAL",
    "version": "V27.1",
    "category": "v12_v29",
    "sizeBytes": 176582,
    "isHistorical": true
  },
  {
    "id": "pdf-75",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V27.2 — Lentillage Anisotrope Euclid, Genèse Primordiale et Bascule Galactique).pdf",
    "title": "VCG V27.2 — Lentillage Anisotrope Euclid, Genèse Primordiale et Bascule Galactique",
    "version": "V27.2",
    "category": "v12_v29",
    "sizeBytes": 173868,
    "isHistorical": true
  },
  {
    "id": "pdf-76",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V27.3 — Délais Temporels H0, Inversion d'Eddington et Queues de Marée Gaia).pdf",
    "title": "VCG V27.3 — Délais Temporels H0, Inversion d'Eddington et Queues de Marée Gaia",
    "version": "V27.3",
    "category": "v12_v29",
    "sizeBytes": 171507,
    "isHistorical": true
  },
  {
    "id": "pdf-77",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V27.4 — Diagramme de Phase Cosmique, Dynamique de θ et Binaires Larges Gaia).pdf",
    "title": "VCG V27.4 — Diagramme de Phase Cosmique, Dynamique de θ et Binaires Larges Gaia",
    "version": "V27.4",
    "category": "v12_v29",
    "sizeBytes": 196202,
    "isHistorical": true
  },
  {
    "id": "pdf-78",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V28 bis — Audit Croisé 2026 _ SDM, Kerr 500PN, White Paper MOND et Rigidité RG).pdf",
    "title": "VCG V28 bis — Audit Croisé 2026 _ SDM, Kerr 500PN, White Paper MOND et Rigidité RG",
    "version": "V28 bis",
    "category": "v12_v29",
    "sizeBytes": 197144,
    "isHistorical": true
  },
  {
    "id": "pdf-79",
    "type": "pdf",
    "path": "archive/notes_historiques/v12_v29/Vide à Cohérence Gravitationnelle (VCG V28.2 bis — NGC 1052-DF2 et TDGs, Paires de Galaxies AQUAL 2D et Transition Groupes-Amas).pdf",
    "title": "VCG V28.2 bis — NGC 1052-DF2 et TDGs, Paires de Galaxies AQUAL 2D et Transition Groupes-Amas",
    "version": "V28.2 bis",
    "category": "v12_v29",
    "sizeBytes": 172112,
    "isHistorical": true
  },
  {
    "id": "pdf-5",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Note de synthèse (1 page) — VCG-AeST V3.4 (1).pdf",
    "title": "Note de synthèse (1 page) — VCG-AeST V3.4",
    "version": "V3.4",
    "category": "v01_v11",
    "sizeBytes": 352585,
    "isHistorical": true
  },
  {
    "id": "pdf-7",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Note_scientifique_VCG_V1.pdf",
    "title": "Note scientifique VCG V1",
    "version": "V1",
    "category": "v01_v11",
    "sizeBytes": 94016,
    "isHistorical": true
  },
  {
    "id": "pdf-6",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Note scientifique VCG V1.1.pdf",
    "title": "Note scientifique VCG V1.1",
    "version": "V1.1",
    "category": "v01_v11",
    "sizeBytes": 79817,
    "isHistorical": true
  },
  {
    "id": "pdf-10",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Bilan depuis hier et feuille de route (V7.2).pdf",
    "title": "VCG — Bilan depuis hier et feuille de route (V7.2)",
    "version": "V7.2",
    "category": "v01_v11",
    "sizeBytes": 163358,
    "isHistorical": true
  },
  {
    "id": "pdf-9",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Bilan V1 à V10 relu et corrigé.pdf",
    "title": "VCG — Bilan V1 à V10 relu et corrigé",
    "version": "V1",
    "category": "v01_v11",
    "sizeBytes": 96550,
    "isHistorical": true
  },
  {
    "id": "pdf-11",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note de recherche V3.1 (1).pdf",
    "title": "VCG — Note de recherche V3.1",
    "version": "V3.1",
    "category": "v01_v11",
    "sizeBytes": 150526,
    "isHistorical": true
  },
  {
    "id": "pdf-12",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note de recherche V3.1.pdf",
    "title": "VCG — Note de recherche V3.1",
    "version": "V3.1",
    "category": "v01_v11",
    "sizeBytes": 140730,
    "isHistorical": true
  },
  {
    "id": "pdf-13",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note de recherche V4.pdf",
    "title": "VCG — Note de recherche V4",
    "version": "V4",
    "category": "v01_v11",
    "sizeBytes": 247924,
    "isHistorical": true
  },
  {
    "id": "pdf-14",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V5 tout depuis le début (1).pdf",
    "title": "VCG — Note scientifique V5 tout depuis le début",
    "version": "V5",
    "category": "v01_v11",
    "sizeBytes": 374265,
    "isHistorical": true
  },
  {
    "id": "pdf-16",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V5 tout depuis le début.pdf",
    "title": "VCG — Note scientifique V5 tout depuis le début",
    "version": "V5",
    "category": "v01_v11",
    "sizeBytes": 355586,
    "isHistorical": true
  },
  {
    "id": "pdf-15",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V5 tout depuis le début (2).pdf",
    "title": "VCG — Note scientifique V5 tout depuis le début (2)",
    "version": "V5",
    "category": "v01_v11",
    "sizeBytes": 380011,
    "isHistorical": true
  },
  {
    "id": "pdf-17",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V6 ce qui a changé depuis la V5 (1).pdf",
    "title": "VCG — Note scientifique V6 ce qui a changé depuis la V5",
    "version": "V6",
    "category": "v01_v11",
    "sizeBytes": 141878,
    "isHistorical": true
  },
  {
    "id": "pdf-18",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V6 ce qui a changé depuis la V5.pdf",
    "title": "VCG — Note scientifique V6 ce qui a changé depuis la V5",
    "version": "V6",
    "category": "v01_v11",
    "sizeBytes": 139037,
    "isHistorical": true
  },
  {
    "id": "pdf-19",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V6.1 le khronon, c₂ et la poussière cosmique.pdf",
    "title": "VCG — Note scientifique V6.1 le khronon, c₂ et la poussière cosmique",
    "version": "V6.1",
    "category": "v01_v11",
    "sizeBytes": 162796,
    "isHistorical": true
  },
  {
    "id": "pdf-20",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V6.2 croissance des structures et khronon.pdf",
    "title": "VCG — Note scientifique V6.2 croissance des structures et khronon",
    "version": "V6.2",
    "category": "v01_v11",
    "sizeBytes": 249767,
    "isHistorical": true
  },
  {
    "id": "pdf-21",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V7.1.pdf",
    "title": "VCG — Note scientifique V7.1",
    "version": "V7.1",
    "category": "v01_v11",
    "sizeBytes": 83618,
    "isHistorical": true
  },
  {
    "id": "pdf-22",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Note scientifique V8.1.pdf",
    "title": "VCG — Note scientifique V8.1",
    "version": "V8.1",
    "category": "v01_v11",
    "sizeBytes": 61944,
    "isHistorical": true
  },
  {
    "id": "pdf-23",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Synthèse générale de la réflexion (V2.0) (1).pdf",
    "title": "VCG — Synthèse générale de la réflexion (V2.0)",
    "version": "V2.0",
    "category": "v01_v11",
    "sizeBytes": 85955,
    "isHistorical": true
  },
  {
    "id": "pdf-24",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG — Synthèse générale de la réflexion (V2.0).pdf",
    "title": "VCG — Synthèse générale de la réflexion (V2.0)",
    "version": "V2.0",
    "category": "v01_v11",
    "sizeBytes": 74273,
    "isHistorical": true
  },
  {
    "id": "pdf-8",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/VCG Research Note V1.1 EN.pdf",
    "title": "VCG Research Note V1.1 EN",
    "version": "V1.1",
    "category": "v01_v11",
    "sizeBytes": 145241,
    "isHistorical": true
  },
  {
    "id": "pdf-27",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG V7.2).pdf",
    "title": "VCG V7.2",
    "version": "V7.2",
    "category": "v01_v11",
    "sizeBytes": 248028,
    "isHistorical": true
  },
  {
    "id": "pdf-28",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG V8.0 — Gravité non locale).pdf",
    "title": "VCG V8.0 — Gravité non locale",
    "version": "V8.0",
    "category": "v01_v11",
    "sizeBytes": 214787,
    "isHistorical": true
  },
  {
    "id": "pdf-29",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG V8.1).pdf",
    "title": "VCG V8.1",
    "version": "V8.1",
    "category": "v01_v11",
    "sizeBytes": 199949,
    "isHistorical": true
  },
  {
    "id": "pdf-30",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG V9.0 — Secteur Non Métrique & VCG-DDM) (1).pdf",
    "title": "VCG V9.0 — Secteur Non Métrique & VCG-DDM",
    "version": "V9.0",
    "category": "v01_v11",
    "sizeBytes": 177566,
    "isHistorical": true
  },
  {
    "id": "pdf-25",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG V10.0 — Monographie de Synthèse).pdf",
    "title": "VCG V10.0 — Monographie de Synthèse",
    "version": "V10.0",
    "category": "v01_v11",
    "sizeBytes": 237345,
    "isHistorical": true
  },
  {
    "id": "pdf-26",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG V11.0) (1).pdf",
    "title": "VCG V11.0",
    "version": "V11.0",
    "category": "v01_v11",
    "sizeBytes": 188784,
    "isHistorical": true
  },
  {
    "id": "pdf-31",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Bilan Global Consolidé et Corrigé (V1.0 à V11.1) (1).pdf",
    "title": "VCG) — Bilan Global Consolidé et Corrigé (V1.0 à V11.1",
    "version": "V1.0",
    "category": "v01_v11",
    "sizeBytes": 359100,
    "isHistorical": true
  },
  {
    "id": "pdf-32",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Monographie Complète et Corrigée (V1.0 à V10.0) (1).pdf",
    "title": "VCG) — Monographie Complète et Corrigée (V1.0 à V10.0",
    "version": "V1.0",
    "category": "v01_v11",
    "sizeBytes": 384385,
    "isHistorical": true
  },
  {
    "id": "pdf-33",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Monographie Complète et Corrigée (V1.0 à V10.0) (3).pdf",
    "title": "VCG) — Monographie Complète et Corrigée (V1.0 à V10.0) (3",
    "version": "V1.0",
    "category": "v01_v11",
    "sizeBytes": 453021,
    "isHistorical": true
  },
  {
    "id": "pdf-36",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V1.6 (2) (1).pdf",
    "title": "VCG) — Note de recherche V1.6 (2",
    "version": "V1.6",
    "category": "v01_v11",
    "sizeBytes": 400520,
    "isHistorical": true
  },
  {
    "id": "pdf-47",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG-AeST) — Dossier scientifique complet V1.0 à V3.4 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG-AeST) — Dossier scientifique complet V1.0 à V3.4",
    "version": "V1.0",
    "category": "v01_v11",
    "sizeBytes": 657145,
    "isHistorical": true
  },
  {
    "id": "pdf-48",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG-AeST) — Note scientifique V4.0 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG-AeST) — Note scientifique V4.0",
    "version": "V4.0",
    "category": "v01_v11",
    "sizeBytes": 484122,
    "isHistorical": true
  },
  {
    "id": "pdf-49",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG-AeST) — Note scientifique V4.1 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG-AeST) — Note scientifique V4.1",
    "version": "V4.1",
    "category": "v01_v11",
    "sizeBytes": 443419,
    "isHistorical": true
  },
  {
    "id": "pdf-50",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG-AeST) — Réécriture complète expliquée V1.0 à V3.4 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG-AeST) — Réécriture complète expliquée V1.0 à V3.4",
    "version": "V1.0",
    "category": "v01_v11",
    "sizeBytes": 598826,
    "isHistorical": true
  },
  {
    "id": "pdf-34",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V1.4.pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V1.4",
    "version": "V1.4",
    "category": "v01_v11",
    "sizeBytes": 70160,
    "isHistorical": true
  },
  {
    "id": "pdf-35",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V1.6 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V1.6",
    "version": "V1.6",
    "category": "v01_v11",
    "sizeBytes": 392688,
    "isHistorical": true
  },
  {
    "id": "pdf-37",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V2.1 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V2.1",
    "version": "V2.1",
    "category": "v01_v11",
    "sizeBytes": 430181,
    "isHistorical": true
  },
  {
    "id": "pdf-38",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V2.2 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V2.2",
    "version": "V2.2",
    "category": "v01_v11",
    "sizeBytes": 381658,
    "isHistorical": true
  },
  {
    "id": "pdf-39",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V3 (synthèse globale.pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note de recherche V3 (synthèse globale",
    "version": "V3",
    "category": "v01_v11",
    "sizeBytes": 230961,
    "isHistorical": true
  },
  {
    "id": "pdf-40",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note scientifique consolidée V5.2.pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note scientifique consolidée V5.2",
    "version": "V5.2",
    "category": "v01_v11",
    "sizeBytes": 507926,
    "isHistorical": true
  },
  {
    "id": "pdf-41",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note scientifique de référence V6.1 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note scientifique de référence V6.1",
    "version": "V6.1",
    "category": "v01_v11",
    "sizeBytes": 623975,
    "isHistorical": true
  },
  {
    "id": "pdf-42",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note scientifique de référence V6.3 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note scientifique de référence V6.3",
    "version": "V6.3",
    "category": "v01_v11",
    "sizeBytes": 554011,
    "isHistorical": true
  },
  {
    "id": "pdf-43",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Note scientifique finale V5.3 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Note scientifique finale V5.3",
    "version": "V5.3",
    "category": "v01_v11",
    "sizeBytes": 562593,
    "isHistorical": true
  },
  {
    "id": "pdf-44",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Synthèse de référence V3.3 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Synthèse de référence V3.3",
    "version": "V3.3",
    "category": "v01_v11",
    "sizeBytes": 552560,
    "isHistorical": true
  },
  {
    "id": "pdf-45",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Synthèse globale V3.0 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Synthèse globale V3.0",
    "version": "V3.0",
    "category": "v01_v11",
    "sizeBytes": 466166,
    "isHistorical": true
  },
  {
    "id": "pdf-46",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide à Cohérence Gravitationnelle (VCG) — Synthèse globale V3.1 (1).pdf",
    "title": "Vide à Cohérence Gravitationnelle (VCG) — Synthèse globale V3.1",
    "version": "V3.1",
    "category": "v01_v11",
    "sizeBytes": 571428,
    "isHistorical": true
  },
  {
    "id": "pdf-51",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide-à-Cohérence-Gravitationnelle-VCG-Note-de-recherche-V1.3.pdf",
    "title": "Vide-à-Cohérence-Gravitationnelle-VCG-Note-de-recherche-V1.3",
    "version": "V1.3",
    "category": "v01_v11",
    "sizeBytes": 354047,
    "isHistorical": true
  },
  {
    "id": "pdf-52",
    "type": "pdf",
    "path": "archive/notes_historiques/v01_v11/Vide-à-Cohérence-Gravitationnelle-VCG-Synthèse-générale-V3.0.pdf",
    "title": "Vide-à-Cohérence-Gravitationnelle-VCG-Synthèse-générale-V3.0",
    "version": "V3.0",
    "category": "v01_v11",
    "sizeBytes": 495791,
    "isHistorical": true
  },
  {
    "id": "pdf-1",
    "type": "pdf",
    "path": "archive/notes_historiques/autres/Bilan VCG — ce que Valentin a apporté, ce que Claude a ajouté.pdf",
    "title": "Bilan VCG — ce que Valentin a apporté, ce que Claude a ajouté",
    "version": "Note",
    "category": "autres",
    "sizeBytes": 46787,
    "isHistorical": true
  },
  {
    "id": "pdf-2",
    "type": "pdf",
    "path": "archive/notes_historiques/autres/Lettre scientifique — Théorème de la Grande Dichotomie et Forme S khronométrique (1).pdf",
    "title": "Lettre scientifique — Théorème de la Grande Dichotomie et Forme S khronométrique",
    "version": "Note",
    "category": "autres",
    "sizeBytes": 260769,
    "isHistorical": true
  },
  {
    "id": "pdf-3",
    "type": "pdf",
    "path": "archive/notes_historiques/autres/Scientific Letter — Chronometric Form S, UV-IR Unification, and the Great Dichotomy Theorem (1) (2).pdf",
    "title": "Scientific Letter — Chronometric Form S, UV-IR Unification, and the Great Dichotomy Theorem (1) (2)",
    "version": "Note",
    "category": "autres",
    "sizeBytes": 259386,
    "isHistorical": true
  },
  {
    "id": "pdf-4",
    "type": "pdf",
    "path": "archive/notes_historiques/autres/VCG — Version globale toute la réflexion du 13 décembre 2026.pdf",
    "title": "VCG — Version globale toute la réflexion du 13 décembre 2026",
    "version": "Note",
    "category": "autres",
    "sizeBytes": 471990,
    "isHistorical": true
  }
];

export const VCG_MD_DOCUMENTS: VcgDocument[] = [
  {
    "id": "md-2",
    "type": "md",
    "path": "CORPUS_INTEGRAL_V1_V40_2.md",
    "title": "Corpus intégral V1 → V40.2",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 35083,
    "isHistorical": false,
    "summary": "Inventaire analytique complet des notes historiques et de leurs résultats."
  },
  {
    "id": "md-21",
    "type": "md",
    "path": "docs/NOTE_V42_ACTION_SELLE1.md",
    "title": "Note V42 — Action de la Selle 1 et stabilité khronométrique",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 16072,
    "isHistorical": false,
    "summary": "Action explicite de la selle 1, dictionnaire khronométrique, instabilité de μ₂D au-delà de (2+√3)a₀ et lois stables."
  },
  {
    "id": "md-22",
    "type": "md",
    "path": "docs/NOTE_V43_MATIERE_ENERGIE_NOIRES.md",
    "title": "Note V43 — Matière noire et énergie noire en 2026",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 14449,
    "isHistorical": false,
    "summary": "Corridor c₂, équation d’état w = −1 face à DESI, énergie de polarisation (≤ 4,4×10⁻⁶ ρ_Λc²) et sources publiées."
  },
  {
    "id": "md-23",
    "type": "md",
    "path": "docs/NOTE_V44_PARIS_CHIFFRES.md",
    "title": "Note V44 — Halos ΛCDM (DC14, NFW, coreNFW) vs μ₂D et Λ anthropique",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 49211,
    "isHistorical": false,
    "summary": "Tours 1 à 4 sur les 62 galaxies de contrôle avec nuisances complètes, évidence bayésienne et résidus radiaux corrélés."
  },
  {
    "id": "md-24",
    "type": "md",
    "path": "docs/PREPRINT_VCG_SYNTHESIS.md",
    "title": "Préprint de synthèse VCG (6 sections)",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 13974,
    "isHistorical": false,
    "summary": "Manuscrit consolidé exposant les résultats reproductibles, les obstructions et les questions ouvertes."
  },
  {
    "id": "md-27",
    "type": "md",
    "path": "docs/REGISTRE_CORRECTIONS_V30_V38.3.md",
    "title": "Registre des corrections et rétractations (V30 → V38.3)",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 7577,
    "isHistorical": false,
    "summary": "Inventaire rigoureux des erreurs détectées et retirées (ξ⁻⁷, Branche B, a₀=0,875, bascule 9 Myr, facteurs de Bayes)."
  },
  {
    "id": "md-28",
    "type": "md",
    "path": "docs/SYNTHESE_V38.3_FR.md",
    "title": "Synthèse scientifique V38.3 (Français)",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 9028,
    "isHistorical": false,
    "summary": "Synthèse en français de l’architecture théorique et du bilan des équations de champ."
  },
  {
    "id": "md-3",
    "type": "md",
    "path": "HISTORY_V1_V40_2.md",
    "title": "Historique V1 → V40.2 et catalogue des 10 classes fermées",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 6254,
    "isHistorical": false,
    "summary": "Chronologie complète du programme et tableau synthétique des 10 obstructions / classes d’actions fermées."
  },
  {
    "id": "md-4",
    "type": "md",
    "path": "README.md",
    "title": "README scientifique (État de référence V40.2–V44)",
    "version": "Référence",
    "category": "recommended",
    "sizeBytes": 25734,
    "isHistorical": false,
    "summary": "Point d’entrée principal du dépôt : résultats SPARC vérifiés, bilan V42–V44, affirmations rétractées et problèmes ouverts."
  },
  {
    "id": "md-5",
    "type": "md",
    "path": "archive/notes_historiques/DEDUPLICATION_LOG.md",
    "title": "DEDUPLICATION LOG",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 3654,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/notes_historiques/DEDUPLICATION_LOG.md)."
  },
  {
    "id": "md-6",
    "type": "md",
    "path": "archive/notes_historiques/README.md",
    "title": "Index : archive/notes_historiques/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 1243,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/notes_historiques/README.md)."
  },
  {
    "id": "md-7",
    "type": "md",
    "path": "archive/notes_historiques/v01_v11/README.md",
    "title": "Index : archive/notes_historiques/v01_v11/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 167,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/notes_historiques/v01_v11/README.md)."
  },
  {
    "id": "md-8",
    "type": "md",
    "path": "archive/notes_historiques/v12_v29/README.md",
    "title": "Index : archive/notes_historiques/v12_v29/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 92,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/notes_historiques/v12_v29/README.md)."
  },
  {
    "id": "md-9",
    "type": "md",
    "path": "archive/notes_historiques/v30_v37/README.md",
    "title": "Index : archive/notes_historiques/v30_v37/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 237,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/notes_historiques/v30_v37/README.md)."
  },
  {
    "id": "md-10",
    "type": "md",
    "path": "archive/notes_historiques/v38_v40/README.md",
    "title": "Index : archive/notes_historiques/v38_v40/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 203,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/notes_historiques/v38_v40/README.md)."
  },
  {
    "id": "md-12",
    "type": "md",
    "path": "archive/v11.1/docs/CATALOGUE_OBSTRUCTIONS_23.md",
    "title": "CATALOGUE OBSTRUCTIONS 23",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 6153,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/v11.1/docs/CATALOGUE_OBSTRUCTIONS_23.md)."
  },
  {
    "id": "md-13",
    "type": "md",
    "path": "archive/v11.1/docs/LETTER_GREAT_DICHOTOMY_EN.md",
    "title": "LETTER GREAT DICHOTOMY EN",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 8142,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/v11.1/docs/LETTER_GREAT_DICHOTOMY_EN.md)."
  },
  {
    "id": "md-14",
    "type": "md",
    "path": "archive/v11.1/docs/REGISTRE_CORRECTIONS_V1_V11.1.md",
    "title": "REGISTRE CORRECTIONS V1 V11.1",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 4796,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/v11.1/docs/REGISTRE_CORRECTIONS_V1_V11.1.md)."
  },
  {
    "id": "md-15",
    "type": "md",
    "path": "archive/v11.1/docs/SYNTHESE_SCIENTIFIQUE_V11.1_FR.md",
    "title": "SYNTHESE SCIENTIFIQUE V11.1 FR",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 12057,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/v11.1/docs/SYNTHESE_SCIENTIFIQUE_V11.1_FR.md)."
  },
  {
    "id": "md-11",
    "type": "md",
    "path": "archive/v11.1/TAG_LEGACY_COMMIT.md",
    "title": "TAG LEGACY COMMIT",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 626,
    "isHistorical": true,
    "summary": "Document Markdown du dépôt (archive/v11.1/TAG_LEGACY_COMMIT.md)."
  },
  {
    "id": "md-1",
    "type": "md",
    "path": "CLAUDE.md",
    "title": "CLAUDE",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 18096,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (CLAUDE.md)."
  },
  {
    "id": "md-16",
    "type": "md",
    "path": "data/external/deblok2008_things/SOURCE.md",
    "title": "SOURCE",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 267,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (data/external/deblok2008_things/SOURCE.md)."
  },
  {
    "id": "md-17",
    "type": "md",
    "path": "data/external/flynn_zenodo_21768240/READMEv7.md",
    "title": "Index : data/external/flynn_zenodo_21768240/READMEv7.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 18512,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (data/external/flynn_zenodo_21768240/READMEv7.md)."
  },
  {
    "id": "md-18",
    "type": "md",
    "path": "data/external/flynn_zenodo_21768240/SOURCE.md",
    "title": "SOURCE",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 377,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (data/external/flynn_zenodo_21768240/SOURCE.md)."
  },
  {
    "id": "md-19",
    "type": "md",
    "path": "data/external/oh2015_little_things/SOURCE.md",
    "title": "SOURCE",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 343,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (data/external/oh2015_little_things/SOURCE.md)."
  },
  {
    "id": "md-20",
    "type": "md",
    "path": "docs/DOI_V41_A_RENSEIGNER.md",
    "title": "DOI V41 A RENSEIGNER",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 530,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (docs/DOI_V41_A_RENSEIGNER.md)."
  },
  {
    "id": "md-29",
    "type": "md",
    "path": "docs/notes/README.md",
    "title": "Index : docs/notes/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 1679,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (docs/notes/README.md)."
  },
  {
    "id": "md-25",
    "type": "md",
    "path": "docs/PROTOCOL_INDEPENDENT_V41.md",
    "title": "Protocole de test indépendant V41",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 8894,
    "isHistorical": false,
    "summary": "Protocole pré-enregistré de test hors échantillon SPARC."
  },
  {
    "id": "md-26",
    "type": "md",
    "path": "docs/PROTOCOL_V41_AMENDMENT_B.md",
    "title": "Amendement B (V41b) — Loi stable gelée H_B",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 11568,
    "isHistorical": false,
    "summary": "Gel d’une loi stable H_B, contrôle SPARC et règle de décision pré-établie."
  },
  {
    "id": "md-30",
    "type": "md",
    "path": "notes/README.md",
    "title": "Index : notes/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 739,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (notes/README.md)."
  },
  {
    "id": "md-31",
    "type": "md",
    "path": "notes/reflexions_v41/README.md",
    "title": "Index : notes/reflexions_v41/README.md",
    "version": "Archive / Doc",
    "category": "markdown",
    "sizeBytes": 4046,
    "isHistorical": false,
    "summary": "Document Markdown du dépôt (notes/reflexions_v41/README.md)."
  },
  {
    "id": "md-32",
    "type": "md",
    "path": "results/AUDIT_GLOBAL_V1_V40_2.md",
    "title": "Audit global V1 → V40.2",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 14137,
    "isHistorical": false,
    "summary": "Audit automatisé consolidant l’ensemble des résultats numériques reproductibles."
  },
  {
    "id": "md-33",
    "type": "md",
    "path": "results/SPARC_V40_2_REPORT.md",
    "title": "Rapport SPARC V40.2 — Pentes Σ₀ et S_io",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 2777,
    "isHistorical": false,
    "summary": "Mesures réelles sur 145 galaxies SPARC (2 696 points), pentes de brillance de surface et bootstrap."
  },
  {
    "id": "md-34",
    "type": "md",
    "path": "results/SPARC_V40_3_REPORT.md",
    "title": "Rapport SPARC V40.3 — Test du gradient M/L",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 9523,
    "isHistorical": false,
    "summary": "Évaluation des modèles M1, M2a, M2b et M3 pour tester si un gradient M/L supprime l’excès V40.2."
  },
  {
    "id": "md-36",
    "type": "md",
    "path": "results/V41_INDEPENDENT_REPORT.md",
    "title": "Rapport du test indépendant V41",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 4421,
    "isHistorical": false,
    "summary": "Résultats de la campagne de test indépendant V41."
  },
  {
    "id": "md-35",
    "type": "md",
    "path": "results/V41B_CONTROL_REPORT.md",
    "title": "Rapport de contrôle V41b",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 1484,
    "isHistorical": false,
    "summary": "Résultats de contrôle de l’amendement B."
  },
  {
    "id": "md-37",
    "type": "md",
    "path": "results/ZENODO_21768240_INSPECTION.md",
    "title": "Inspection du jeu de données Zenodo 21768240",
    "version": "Rapport",
    "category": "markdown",
    "sizeBytes": 8830,
    "isHistorical": false,
    "summary": "Vérification technique du catalogue externe utilisé pour les tests."
  }
];

export const VCG_ALL_DOCUMENTS: VcgDocument[] = [
  ...VCG_MD_DOCUMENTS.filter((d) => d.category === "recommended"),
  ...VCG_PDF_DOCUMENTS,
  ...VCG_MD_DOCUMENTS.filter((d) => d.category !== "recommended"),
];
