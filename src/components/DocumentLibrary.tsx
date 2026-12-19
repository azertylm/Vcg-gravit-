import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FileText,
  Search,
  X,
} from "lucide-react";
import {
  VCG_ALL_DOCUMENTS,
  VCG_MD_DOCUMENTS,
  VCG_PDF_DOCUMENTS,
  VcgDocument,
  formatBytes,
  getGithubBlobUrl,
  getGithubRawUrl,
  getGooglePdfViewerUrl,
} from "../data/vcgCatalog";

type FilterKey =
  | "recommended"
  | "reflexions_v41"
  | "all_pdf"
  | "v38_v40"
  | "v30_v37"
  | "v12_v29"
  | "v01_v11"
  | "autres"
  | "all_md";

const FILTER_TABS: { key: FilterKey; label: string; count: number }[] = [
  {
    key: "recommended",
    label: "Parcours conseillé",
    count: VCG_MD_DOCUMENTS.filter((d) => d.category === "recommended").length,
  },
  {
    key: "reflexions_v41",
    label: "Réflexions V41 (PDF)",
    count: VCG_PDF_DOCUMENTS.filter((d) => d.category === "reflexions_v41").length,
  },
  {
    key: "all_pdf",
    label: "Tous les PDF",
    count: VCG_PDF_DOCUMENTS.length,
  },
  {
    key: "v38_v40",
    label: "V38–V40",
    count: VCG_PDF_DOCUMENTS.filter((d) => d.category === "v38_v40").length,
  },
  {
    key: "v30_v37",
    label: "V30–V37",
    count: VCG_PDF_DOCUMENTS.filter((d) => d.category === "v30_v37").length,
  },
  {
    key: "v12_v29",
    label: "V12–V29",
    count: VCG_PDF_DOCUMENTS.filter((d) => d.category === "v12_v29").length,
  },
  {
    key: "v01_v11",
    label: "V01–V11",
    count: VCG_PDF_DOCUMENTS.filter((d) => d.category === "v01_v11").length,
  },
  {
    key: "autres",
    label: "Autres PDF",
    count: VCG_PDF_DOCUMENTS.filter((d) => d.category === "autres").length,
  },
  {
    key: "all_md",
    label: "Docs & Rapports MD",
    count: VCG_MD_DOCUMENTS.length,
  },
];

/** Safe React Markdown renderer without raw HTML injection */
const SimpleMarkdownView: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre
          key={`code-${i}`}
          className="my-4 p-4 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto border border-slate-800"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Markdown table
    if (
      line.trim().startsWith("|") &&
      i + 1 < lines.length &&
      lines[i + 1].trim().startsWith("|") &&
      lines[i + 1].includes("---")
    ) {
      const parseRow = (r: string) =>
        r
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700"
        >
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-100 dark:bg-[#0d1b2b]">
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2 text-slate-700 dark:text-slate-300 font-mono text-xs tabular-nums"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Headings
    if (line.startsWith("### ")) {
      blocks.push(
        <h4
          key={`h3-${i}`}
          className="text-base font-bold text-slate-900 dark:text-white mt-5 mb-2"
        >
          {line.slice(4)}
        </h4>
      );
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push(
        <h3
          key={`h2-${i}`}
          className="text-lg font-bold text-slate-900 dark:text-white mt-6 mb-2.5 pb-1.5 border-b border-slate-200 dark:border-slate-800"
        >
          {line.slice(3)}
        </h3>
      );
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(
        <h2
          key={`h1-${i}`}
          className="text-xl font-bold text-slate-900 dark:text-white mt-2 mb-3"
        >
          {line.slice(2)}
        </h2>
      );
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      blocks.push(
        <div
          key={`bq-${i}`}
          className="my-3 px-4 py-3 rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 text-sm text-slate-800 dark:text-amber-100"
        >
          {line.slice(2)}
        </div>
      );
      i++;
      continue;
    }

    // List item
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-3 pl-5 list-disc space-y-1.5 text-sm text-slate-700 dark:text-slate-300"
        >
          {items.map((it, idx) => (
            <li key={idx}>{it}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Blank line or HR
    if (!line.trim() || line.trim() === "---") {
      i++;
      continue;
    }

    // Normal paragraph
    blocks.push(
      <p
        key={`p-${i}`}
        className="my-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        {line}
      </p>
    );
    i++;
  }

  return <div className="max-w-none">{blocks}</div>;
};

export const DocumentLibrary: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("reflexions_v41");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<VcgDocument | null>(null);
  const [mdContent, setMdContent] = useState<string | null>(null);
  const [mdLoading, setMdLoading] = useState(false);
  const [mdError, setMdError] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    let pool: VcgDocument[];

    if (q) {
      // Search across all 156 documents for maximum utility
      pool = VCG_ALL_DOCUMENTS;
    } else if (activeFilter === "recommended") {
      pool = VCG_MD_DOCUMENTS.filter((d) => d.category === "recommended");
    } else if (activeFilter === "all_pdf") {
      pool = VCG_PDF_DOCUMENTS;
    } else if (activeFilter === "all_md") {
      pool = VCG_MD_DOCUMENTS;
    } else {
      pool = VCG_PDF_DOCUMENTS.filter((d) => d.category === activeFilter);
    }

    if (!q) return pool;
    return pool.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.path.toLowerCase().includes(q) ||
        doc.version.toLowerCase().includes(q) ||
        (doc.summary && doc.summary.toLowerCase().includes(q))
    );
  }, [activeFilter, query]);

  useEffect(() => {
    setShowAll(false);
  }, [activeFilter, query]);

  useEffect(() => {
    if (!previewDoc || previewDoc.type !== "md") {
      setMdContent(null);
      setMdError(null);
      return;
    }
    let cancelled = false;
    setMdLoading(true);
    setMdError(null);
    setMdContent(null);

    fetch(getGithubRawUrl(previewDoc.path))
      .then((res) => {
        if (!res.ok) throw new Error(`Statut HTTP ${res.status}`);
        return res.text();
      })
      .then((txt) => {
        if (!cancelled) {
          setMdContent(txt);
          setMdLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMdError(
            "Impossible de charger l’aperçu direct. Utilisez le lien GitHub ci-dessus pour consulter le document."
          );
          setMdLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [previewDoc]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewDoc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleCopyHash = (hash: string) => {
    navigator.clipboard?.writeText(hash).catch(() => {});
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 1500);
  };

  const visibleDocs = showAll ? filteredDocs : filteredDocs.slice(0, 18);
  const isHistoricalTab =
    !query &&
    ["v38_v40", "v30_v37", "v12_v29", "v01_v11", "autres", "all_pdf"].includes(
      activeFilter
    );

  return (
    <div className="space-y-5">
      {/* Search + Quick Stats Row */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher parmi les 119 PDF et 37 docs (ex : Cassini, SPARC, V26, Euclid, Trous noirs, DC14…)"
            aria-label="Rechercher un PDF ou un document scientifique VCG"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#24384d] bg-white dark:bg-[#0b1726] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 flex items-center gap-2 shrink-0">
          <span>119 PDF</span>
          <span aria-hidden="true">·</span>
          <span>37 Markdown</span>
          <span aria-hidden="true">·</span>
          <span>{filteredDocs.length} affiché(s)</span>
        </div>
      </div>

      {/* Filter Segmented Bar */}
      <div
        role="tablist"
        aria-label="Catégories de la bibliothèque VCG"
        className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-[#0b1726] border border-slate-200 dark:border-[#24384d]"
      >
        {FILTER_TABS.map((tab) => {
          const active = !query && activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setQuery("");
                setActiveFilter(tab.key);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                active
                  ? "bg-white dark:bg-[#17304d] text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono tabular-nums text-[11px] opacity-75">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Historical Archive Caution Notice */}
      {isHistoricalTab && (
        <div className="p-4 rounded-xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 text-xs sm:text-sm text-slate-800 dark:text-amber-100 leading-relaxed">
          <strong className="font-semibold text-amber-900 dark:text-[#e4bd7a]">
            Archive historique (111 PDF, V1 → V40.2) :
          </strong>{" "}
          ces documents constituent le journal de travail brut du programme. Ils
          contiennent des affirmations corrigées ou retirées (loi en ξ⁻⁷, Branche B,
          a₀ = 0,875, bascule en 9 Myr, facteurs de Bayes V35.2). Ne pas les citer
          seuls ; privilégier l’onglet{" "}
          <button
            type="button"
            onClick={() => setActiveFilter("recommended")}
            className="underline font-semibold cursor-pointer text-cyan-800 dark:text-[#78d8df]"
          >
            Parcours conseillé
          </button>{" "}
          pour l’état vérifié à jour.
        </div>
      )}

      {/* Document Rows */}
      {filteredDocs.length === 0 ? (
        <div className="p-10 text-center rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726]">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Aucun document ne correspond à « {query} ».
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 px-4 py-2 rounded-lg border border-slate-300 dark:border-[#24384d] text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#102238] cursor-pointer"
          >
            Effacer la recherche
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-[#24384d] bg-white dark:bg-[#0b1726] divide-y divide-slate-200 dark:divide-[#1c2f44] overflow-hidden">
          {visibleDocs.map((doc) => (
            <article
              key={doc.id}
              className="p-4 sm:px-5 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-3.5 hover:bg-slate-50/80 dark:hover:bg-[#102238]/60 transition-colors"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-[#78d8df]">
                    {doc.type === "pdf" ? (
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                    )}
                    {doc.type.toUpperCase()}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{doc.version}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatBytes(doc.sizeBytes)}</span>
                  {doc.isHistorical && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 dark:text-[#e4bd7a]">
                        Archive historique
                      </span>
                    </>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  {doc.title}
                </h3>

                {doc.summary && (
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                    {doc.summary}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-500">
                  <span className="truncate max-w-full">{doc.path}</span>
                  {doc.sha256 && (
                    <button
                      type="button"
                      onClick={() => handleCopyHash(doc.sha256!)}
                      className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#78d8df] cursor-pointer"
                      title={`Copier SHA-256 : ${doc.sha256}`}
                    >
                      {copiedHash === doc.sha256 ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>SHA-256 copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>SHA-256 : {doc.sha256.slice(0, 12)}…</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-[#78d8df] dark:hover:bg-[#95e2e8] text-white dark:text-[#06121e] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Lire ici</span>
                </button>

                <a
                  href={getGithubRawUrl(doc.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  aria-label={`Télécharger ${doc.title}`}
                  className="px-3 py-2 rounded-lg border border-slate-300 dark:border-[#24384d] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#142942] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">
                    {doc.type === "pdf" ? "PDF" : "Brut"}
                  </span>
                </a>

                <a
                  href={getGithubBlobUrl(doc.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ouvrir ${doc.title} sur GitHub`}
                  className="p-2 rounded-lg border border-slate-300 dark:border-[#24384d] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#142942] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Expand All Button */}
      {!showAll && filteredDocs.length > 18 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-[#24384d] bg-white dark:bg-[#0d1b2b] hover:border-cyan-600 dark:hover:border-[#78d8df] text-sm font-semibold text-slate-900 dark:text-white cursor-pointer transition-colors"
          >
            Afficher tous les {filteredDocs.length} documents de cette sélection
          </button>
        </div>
      )}

      {/* BUILT-IN DOCUMENT READER MODAL (PDF & MARKDOWN) */}
      {previewDoc && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-modal-title"
            className="w-full max-w-5xl h-[90vh] rounded-xl bg-white dark:bg-[#0b1726] border border-slate-200 dark:border-[#24384d] shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reader Top Bar */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-[#24384d] bg-slate-50 dark:bg-[#091320] flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                  {previewDoc.type.toUpperCase()} · {previewDoc.version} ·{" "}
                  {formatBytes(previewDoc.sizeBytes)} · {previewDoc.path}
                </div>
                <h2
                  id="reader-modal-title"
                  className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate"
                >
                  {previewDoc.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getGithubRawUrl(previewDoc.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-[#78d8df] dark:hover:bg-[#95e2e8] text-white dark:text-[#06121e] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </a>
                <a
                  href={getGithubBlobUrl(previewDoc.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg border border-slate-300 dark:border-[#24384d] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#102238] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Fermer le lecteur"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Reader Content Area */}
            <div className="flex-1 overflow-auto bg-slate-100 dark:bg-[#07111f]">
              {previewDoc.type === "pdf" ? (
                <div className="w-full h-full flex flex-col">
                  {previewDoc.isHistorical && (
                    <div className="px-4 py-2 bg-amber-100/80 dark:bg-amber-950/40 border-b border-amber-300/60 dark:border-amber-900/50 text-xs text-amber-950 dark:text-amber-200">
                      Document d’archive historique — vérifier les corrections
                      éventuelles dans le Registre V30–V38.3.
                    </div>
                  )}
                  <iframe
                    src={getGooglePdfViewerUrl(previewDoc.path)}
                    title={previewDoc.title}
                    className="w-full flex-1 border-0 bg-white"
                  />
                  <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#091320] border-t border-slate-200 dark:border-[#24384d] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <span>
                      Si l’aperçu intégré met quelques secondes à charger, utilisez le
                      bouton « Télécharger » ou « GitHub » ci-dessus.
                    </span>
                    {previewDoc.sha256 && (
                      <span className="font-mono text-[11px]">
                        SHA-256 : {previewDoc.sha256.slice(0, 16)}…
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-5 sm:p-8 max-w-4xl mx-auto bg-white dark:bg-[#0b1726] min-h-full">
                  {mdLoading && (
                    <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400 font-mono">
                      Chargement du document depuis github.com/azertylm/vcg-theory…
                    </div>
                  )}
                  {mdError && (
                    <div className="p-4 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-sm text-rose-800 dark:text-rose-200">
                      {mdError}
                    </div>
                  )}
                  {mdContent && <SimpleMarkdownView content={mdContent} />}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
