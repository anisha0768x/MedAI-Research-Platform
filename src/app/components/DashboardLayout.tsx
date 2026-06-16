import { useState } from "react";
import { ArrowLeft, Activity, BookOpen, GitBranch, Pill, TrendingUp, Grid3x3, AlertTriangle, Sparkles, Globe, Target } from "lucide-react";
import type { Disease } from "../data/diseases";
import { KnowledgeGraphTab } from "./KnowledgeGraphTab";
import { TrendsTab } from "./TrendsTab";
import { TopicsTab } from "./TopicsTab";
import { GapsTab } from "./GapsTab";
import { TreatmentsTab } from "./TreatmentsTab";
import { PapersTab } from "./PapersTab";
import { RecommendationsTab } from "./RecommendationsTab";

interface DashboardLayoutProps {
  disease: Disease;
  onBack: () => void;
}

const TABS = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "papers", label: "Research Papers", icon: BookOpen },
  { id: "treatments", label: "Drugs & Treatments", icon: Pill },
  { id: "knowledge-graph", label: "Knowledge Graph", icon: GitBranch },
  { id: "trends", label: "Trend Analysis", icon: TrendingUp },
  { id: "topics", label: "Topic Modeling", icon: Grid3x3 },
  { id: "gaps", label: "Research Gaps", icon: AlertTriangle },
  { id: "recommendations", label: "AI Recommendations", icon: Sparkles },
];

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

function OverviewTab({ disease }: { disease: Disease }) {
  const color = CATEGORY_COLORS[disease.category] || "#00d4ff";
  return (
    <div className="flex flex-col gap-6">
      {/* Disease Description */}
      <div className="rounded-xl border border-border p-6" style={{ background: "#0b1929" }}>
        <div className="flex items-start gap-4 mb-4">
          <div className="size-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
            <Globe className="size-6" style={{ color }} />
          </div>
          <div>
            <h1 className="text-foreground font-semibold" style={{ fontSize: "22px" }}>{disease.name}</h1>
            <div className="flex items-center gap-3 mt-1">
              <span style={{ fontSize: "12px", color, fontFamily: "'JetBrains Mono', monospace" }}>{disease.icdCode}</span>
              <span style={{ fontSize: "12px", color: "#5f7f9e" }}>·</span>
              <span style={{ fontSize: "12px", color: "#5f7f9e" }}>{disease.category}</span>
              <span style={{ fontSize: "12px", color: disease.researchGrowth.startsWith("+") ? "#00e896" : "#ff6b6b", fontFamily: "'JetBrains Mono', monospace" }}>
                {disease.researchGrowth}
              </span>
            </div>
          </div>
        </div>
        <p style={{ fontSize: "14px", color: "#9bb8d4", lineHeight: 1.75 }}>{disease.description}</p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "TOTAL PAPERS", value: disease.totalPapers >= 1000 ? `${(disease.totalPapers / 1000).toFixed(0)}K` : disease.totalPapers, color: "#00d4ff" },
          { label: "CLINICAL TRIALS", value: disease.clinicalTrials.toLocaleString(), color: "#00e896" },
          { label: "PIPELINE DRUGS", value: disease.drugsInPipeline, color: "#a78bfa" },
          { label: "RESEARCH SCORE", value: `${disease.researchScore}/100`, color: "#ffd93d" },
          { label: "PREVALENCE", value: disease.prevalence.split(" ").slice(0, 2).join(" "), color: "#ff6b6b" },
          { label: "TOPICS FOUND", value: disease.topics.length, color: "#f97316" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border p-4 text-center" style={{ background: "#0b1929" }}>
            <div style={{ fontSize: "20px", fontWeight: 700, color: s.color, lineHeight: 1, fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</div>
            <div style={{ fontSize: "9px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em", marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Epi Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: "Prevalence", value: disease.prevalence, icon: Globe },
          { label: "Annual Mortality", value: disease.mortality, icon: Activity },
          { label: "Affected Population", value: disease.affectedPopulation, icon: Target },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border border-border p-4" style={{ background: "#0b1929" }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="size-4" style={{ color: "#5f7f9e" }} />
                <span style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>{stat.label.toUpperCase()}</span>
              </div>
              <div className="text-foreground" style={{ fontSize: "14px", fontWeight: 500 }}>{stat.value}</div>
            </div>
          );
        })}
      </div>

      {/* Top Drugs Preview */}
      <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-foreground font-medium">Top Approved Treatments</div>
          <span style={{ fontSize: "11px", color: "#5f7f9e" }}>{disease.drugs.filter((d) => d.stage === "approved").length} approved</span>
        </div>
        <div className="flex flex-col gap-2">
          {disease.drugs.filter((d) => d.stage === "approved").map((drug) => (
            <div key={drug.name} className="flex items-center gap-4 py-2.5 px-3 rounded-lg" style={{ background: "rgba(0,148,200,0.06)" }}>
              <div className="flex-1 min-w-0">
                <div className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{drug.name}</div>
                <div style={{ fontSize: "11px", color: "#5f7f9e" }}>{drug.type}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-24 rounded-full" style={{ background: "rgba(0,148,200,0.15)" }}>
                  <div className="h-full rounded-full" style={{ width: `${drug.efficacy}%`, background: drug.efficacy > 70 ? "#00e896" : "#00d4ff" }} />
                </div>
                <span style={{ fontSize: "12px", color: drug.efficacy > 70 ? "#00e896" : "#00d4ff", fontFamily: "'JetBrains Mono', monospace", minWidth: 32 }}>{drug.efficacy}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future Outlook */}
      <div className="rounded-xl border p-5" style={{ background: "rgba(0,148,200,0.05)", borderColor: "rgba(0,148,200,0.2)" }}>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="size-4" style={{ color: "#00d4ff" }} />
          <span style={{ fontSize: "11px", color: "#00d4ff", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>AI FUTURE OUTLOOK</span>
        </div>
        <p style={{ fontSize: "14px", color: "#9bb8d4", lineHeight: 1.75 }}>{disease.futureOutlook}</p>
      </div>
    </div>
  );
}

export function DashboardLayout({ disease, onBack }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const color = CATEGORY_COLORS[disease.category] || "#00d4ff";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-border px-6 py-3 flex items-center gap-4 sticky top-0" style={{ background: "#070e1b", zIndex: 50 }}>
        <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" />
          <span style={{ fontSize: "13px" }}>All Diseases</span>
        </button>
        <div className="w-px h-5 bg-border" />
        <div className="flex items-center gap-2.5">
          <div className="size-2 rounded-full" style={{ background: color }} />
          <span className="text-foreground font-medium" style={{ fontSize: "14px" }}>{disease.name}</span>
          <span style={{ fontSize: "12px", color, fontFamily: "'JetBrains Mono', monospace" }}>{disease.icdCode}</span>
        </div>
        <div className="ml-auto flex items-center gap-4">
          {[
            { label: disease.totalPapers >= 1000 ? `${(disease.totalPapers / 1000).toFixed(0)}K papers` : `${disease.totalPapers} papers`, color: "#5f7f9e" },
            { label: `${disease.clinicalTrials.toLocaleString()} trials`, color: "#5f7f9e" },
            { label: disease.researchGrowth, color: disease.researchGrowth.startsWith("+") ? "#00e896" : "#ff6b6b" },
          ].map((s) => (
            <span key={s.label} style={{ fontSize: "12px", color: s.color, fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</span>
          ))}
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="border-b border-border px-6 flex gap-1 overflow-x-auto" style={{ background: "#070e1b", scrollbarWidth: "none" }}>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-3 transition-all whitespace-nowrap border-b-2"
              style={{
                fontSize: "12px",
                color: active ? "#00d4ff" : "#5f7f9e",
                borderBottomColor: active ? "#00d4ff" : "transparent",
                background: "transparent",
              }}>
              <Icon className="size-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 p-6 max-w-screen-xl mx-auto w-full">
        {activeTab === "overview" && <OverviewTab disease={disease} />}
        {activeTab === "papers" && <PapersTab disease={disease} />}
        {activeTab === "treatments" && <TreatmentsTab disease={disease} />}
        {activeTab === "knowledge-graph" && <KnowledgeGraphTab disease={disease} />}
        {activeTab === "trends" && <TrendsTab disease={disease} />}
        {activeTab === "topics" && <TopicsTab disease={disease} />}
        {activeTab === "gaps" && <GapsTab disease={disease} />}
        {activeTab === "recommendations" && <RecommendationsTab disease={disease} />}
      </div>
    </div>
  );
}
