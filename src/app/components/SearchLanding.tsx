import { useState, useEffect } from "react";
import { Search, Activity, BookOpen, FlaskConical, Brain, Microscope, TrendingUp, ChevronRight, Zap } from "lucide-react";
import { diseasesDatabase, searchDiseases, DISEASE_CATEGORIES, type Disease } from "../data/diseases";

interface SearchLandingProps {
  onSelectDisease: (disease: Disease) => void;
}

const CATEGORY_ICONS: Record<string, typeof Brain> = {
  Neurological: Brain,
  "Infectious Disease": Activity,
  Oncology: Microscope,
  Metabolic: FlaskConical,
  Psychiatric: Brain,
  "Neurological / Autoimmune": Brain,
  "Infectious Disease (Bacterial)": Activity,
  "Infectious Disease (Parasitic)": Activity,
};

const CATEGORY_COLORS: Record<string, string> = {
  Neurological: "#00d4ff",
  "Infectious Disease": "#00e896",
  Oncology: "#ff6b6b",
  Metabolic: "#ffd93d",
  Psychiatric: "#a78bfa",
  "Neurological / Autoimmune": "#00d4ff",
  "Infectious Disease (Bacterial)": "#00e896",
  "Infectious Disease (Parasitic)": "#00e896",
};

const SUGGESTIONS = ["Alzheimer's", "COVID-19", "Cancer", "Diabetes", "HIV", "Parkinson's", "Malaria", "Tuberculosis"];

export function SearchLanding({ onSelectDisease }: SearchLandingProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [results, setResults] = useState<Disease[]>(diseasesDatabase);
  const [isTyping, setIsTyping] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  useEffect(() => {
    const filtered = searchDiseases(query).filter(
      (d) => activeCategory === "All" || d.category === activeCategory || d.category.startsWith(activeCategory)
    );
    setResults(filtered);
    setHighlightIndex(-1);
  }, [query, activeCategory]);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (query) {
      setIsTyping(true);
      t = setTimeout(() => setIsTyping(false), 300);
    }
    return () => clearTimeout(t);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setHighlightIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setHighlightIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && highlightIndex >= 0) onSelectDisease(results[highlightIndex]);
  };

  const cats = DISEASE_CATEGORIES.filter((c) => c === "All" || diseasesDatabase.some(
    (d) => d.category === c || d.category.startsWith(c)
  ));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0094c8 0%, #00d4ff 100%)" }}>
            <Microscope className="size-5 text-white" />
          </div>
          <div>
            <div className="text-foreground font-semibold tracking-tight">MedResearch Intelligence</div>
            <div className="text-muted-foreground mono" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "0.05em" }}>
              v2.4.1 · {diseasesDatabase.length} DISEASES · AI-POWERED
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-muted-foreground" style={{ fontSize: "13px" }}>
            <span className="flex items-center gap-1.5"><BookOpen className="size-3.5" /> {(diseasesDatabase.reduce((s, d) => s + d.totalPapers, 0) / 1000).toFixed(0)}K Papers</span>
            <span className="flex items-center gap-1.5"><FlaskConical className="size-3.5" /> {(diseasesDatabase.reduce((s, d) => s + d.clinicalTrials, 0) / 1000).toFixed(1)}K Trials</span>
            <span className="flex items-center gap-1.5"><TrendingUp className="size-3.5" /> Live Updates</span>
          </div>
          <div className="size-2 rounded-full animate-pulse" style={{ background: "#00e896" }} />
        </div>
      </header>

      {/* Hero */}
      <div className="flex flex-col items-center pt-16 pb-10 px-6">
        <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-border" style={{ background: "rgba(0,148,200,0.08)", fontSize: "12px" }}>
          <Zap className="size-3.5" style={{ color: "#00d4ff" }} />
          <span className="text-muted-foreground">Powered by BERTopic · BioBERT · GraphSAGE · Prophet</span>
        </div>

        <h1 className="text-center text-foreground tracking-tight mb-4" style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.15, maxWidth: 760 }}>
          Medical Research
          <span style={{ display: "block", background: "linear-gradient(90deg, #0094c8, #00d4ff, #00e896)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Intelligence Platform
          </span>
        </h1>
        <p className="text-center text-muted-foreground mb-10" style={{ fontSize: "16px", maxWidth: 560, lineHeight: 1.65 }}>
          AI-powered analysis of research papers, clinical trials, knowledge graphs, trend detection,
          and research gap identification across every major disease worldwide.
        </p>

        {/* Search Box */}
        <div className="w-full max-w-2xl mb-6 relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search any disease — Alzheimer's, COVID-19, Cancer, Diabetes…"
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-border text-foreground outline-none transition-all"
              style={{ background: "#0d1e30", fontSize: "16px", boxShadow: query ? "0 0 0 2px rgba(0,212,255,0.3)" : "none" }}
              autoFocus
            />
            {isTyping && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="size-1.5 rounded-full" style={{ background: "#00d4ff", animation: `bounce 0.6s ${i * 0.1}s infinite` }} />
                ))}
              </div>
            )}
          </div>

          {/* Suggestions */}
          <div className="flex flex-wrap gap-2 mt-3">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => setQuery(s)}
                className="px-3 py-1 rounded-full border border-border text-muted-foreground transition-all hover:border-[rgba(0,148,200,0.5)] hover:text-foreground"
                style={{ fontSize: "12px", background: "rgba(0,148,200,0.06)" }}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 max-w-3xl justify-center">
          {["All", "Neurological", "Infectious Disease", "Oncology", "Metabolic", "Psychiatric"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1.5 rounded-lg border transition-all"
              style={{
                fontSize: "12px",
                border: activeCategory === cat ? "1px solid rgba(0,212,255,0.6)" : "1px solid rgba(0,148,200,0.15)",
                background: activeCategory === cat ? "rgba(0,148,200,0.18)" : "transparent",
                color: activeCategory === cat ? "#00d4ff" : "#5f7f9e",
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.04em",
              }}>
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="px-6 pb-16 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-5">
          <div className="text-muted-foreground" style={{ fontSize: "13px", fontFamily: "'JetBrains Mono', monospace" }}>
            {results.length} DISEASES FOUND
          </div>
          <div className="text-muted-foreground" style={{ fontSize: "12px" }}>
            Click any card to open full analysis →
          </div>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))" }}>
          {results.map((disease, i) => {
            const Icon = CATEGORY_ICONS[disease.category] || Activity;
            const color = CATEGORY_COLORS[disease.category] || "#00d4ff";
            return (
              <button key={disease.id} onClick={() => onSelectDisease(disease)}
                className="text-left rounded-xl border border-border p-5 transition-all group"
                style={{
                  background: highlightIndex === i ? "rgba(0,148,200,0.12)" : "#0b1929",
                  borderColor: highlightIndex === i ? "rgba(0,212,255,0.5)" : "rgba(0,148,200,0.18)",
                  cursor: "pointer",
                }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                      <Icon className="size-4.5" style={{ color }} />
                    </div>
                    <div>
                      <div className="text-foreground font-medium" style={{ fontSize: "14px", lineHeight: 1.3 }}>{disease.name}</div>
                      <div style={{ fontSize: "11px", color, fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>{disease.icdCode}</div>
                    </div>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1 flex-shrink-0" />
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                  {disease.description.slice(0, 110)}…
                </p>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { label: "PAPERS", value: disease.totalPapers >= 1000 ? `${(disease.totalPapers / 1000).toFixed(0)}K` : disease.totalPapers },
                    { label: "TRIALS", value: disease.clinicalTrials >= 1000 ? `${(disease.clinicalTrials / 1000).toFixed(1)}K` : disease.clinicalTrials },
                    { label: "PIPELINE", value: disease.drugsInPipeline },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-lg p-2 text-center" style={{ background: "rgba(0,148,200,0.06)" }}>
                      <div className="text-foreground font-semibold" style={{ fontSize: "14px" }}>{stat.value}</div>
                      <div style={{ fontSize: "9px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="size-1.5 rounded-full" style={{ background: color }} />
                    <span style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>{disease.category.toUpperCase()}</span>
                  </div>
                  <span style={{ fontSize: "11px", color: disease.researchGrowth.startsWith("+") ? "#00e896" : "#ff6b6b", fontFamily: "'JetBrains Mono', monospace" }}>
                    {disease.researchGrowth}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }
        .line-clamp-2 { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
      `}</style>
    </div>
  );
}
