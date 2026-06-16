import { useState } from "react";
import { FlaskConical, AlertCircle, CheckCircle2, Clock, Dna } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";
import type { Disease, Drug } from "../data/diseases";

interface TreatmentsTabProps {
  disease: Disease;
}

const STAGE_META: Record<string, { label: string; color: string }> = {
  approved: { label: "FDA APPROVED", color: "#00e896" },
  phase3: { label: "PHASE 3", color: "#00d4ff" },
  phase2: { label: "PHASE 2", color: "#ffd93d" },
  phase1: { label: "PHASE 1", color: "#a78bfa" },
  preclinical: { label: "PRECLINICAL", color: "#f97316" },
};

function DrugCard({ drug }: { drug: Drug }) {
  const [expanded, setExpanded] = useState(false);
  const stage = STAGE_META[drug.stage];

  const gaugeData = [{ value: drug.efficacy, fill: drug.efficacy > 70 ? "#00e896" : drug.efficacy > 50 ? "#00d4ff" : "#ffd93d" }];

  return (
    <div className="rounded-xl border border-border p-5 transition-all" style={{ background: "#0b1929", borderColor: expanded ? "rgba(0,148,200,0.4)" : "rgba(0,148,200,0.18)" }}>
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0" style={{ width: 80, height: 80 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius={24} outerRadius={36} startAngle={90} endAngle={-270} data={gaugeData}>
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar dataKey="value" cornerRadius={10} angleAxisId={0} background={{ fill: "rgba(0,148,200,0.08)" }} />
              <text x={40} y={46} textAnchor="middle" fill="#dde8f5" style={{ fontSize: "14px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
                {drug.efficacy}%
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
          <div style={{ fontSize: "9px", color: "#5f7f9e", textAlign: "center", fontFamily: "'JetBrains Mono', monospace", marginTop: -2 }}>EFFICACY</div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="text-foreground font-semibold" style={{ fontSize: "15px", lineHeight: 1.3 }}>{drug.name}</div>
            <div className="px-2.5 py-1 rounded-full flex-shrink-0"
              style={{ background: `${stage.color}15`, color: stage.color, fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", border: `1px solid ${stage.color}30` }}>
              {stage.label}
            </div>
          </div>
          <div style={{ fontSize: "12px", color: "#00d4ff", fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>{drug.type}</div>
          <p style={{ fontSize: "12px", color: "#9bb8d4", lineHeight: 1.6 }}>{drug.mechanism}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {drug.approvalYear > 0 && (
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5" style={{ color: "#00e896" }} />
              <span style={{ fontSize: "11px", color: "#5f7f9e" }}>Approved {drug.approvalYear}</span>
            </div>
          )}
          {drug.targetGene && (
            <div className="flex items-center gap-1.5">
              <Dna className="size-3.5" style={{ color: "#a78bfa" }} />
              <span style={{ fontSize: "11px", color: "#5f7f9e" }}>Target: {drug.targetGene}</span>
            </div>
          )}
        </div>
        <button onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 transition-colors" style={{ fontSize: "12px", color: "#0094c8" }}>
          <AlertCircle className="size-3.5" />
          {drug.sideEffects.length} side effects {expanded ? "▲" : "▼"}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-border">
          <div style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em", marginBottom: 10 }}>
            ADVERSE EFFECTS (BioBERT NER EXTRACTED)
          </div>
          <div className="flex flex-wrap gap-2">
            {drug.sideEffects.map((se) => (
              <div key={se} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
                style={{ background: "rgba(255,107,107,0.1)", border: "1px solid rgba(255,107,107,0.2)", fontSize: "12px" }}>
                <AlertCircle className="size-3" style={{ color: "#ff6b6b" }} />
                <span style={{ color: "#ff9999" }}>{se}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function TreatmentsTab({ disease }: TreatmentsTabProps) {
  const [filter, setFilter] = useState<"all" | "approved" | "pipeline">("all");

  const filtered = disease.drugs.filter((d) =>
    filter === "all" ? true : filter === "approved" ? d.stage === "approved" : d.stage !== "approved"
  );

  const approved = disease.drugs.filter((d) => d.stage === "approved");
  const pipeline = disease.drugs.filter((d) => d.stage !== "approved");
  const avgEfficacy = Math.round(disease.drugs.reduce((s, d) => s + d.efficacy, 0) / (disease.drugs.length || 1));

  return (
    <div className="flex flex-col gap-6">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "APPROVED DRUGS", value: approved.length, color: "#00e896", icon: CheckCircle2 },
          { label: "IN PIPELINE", value: pipeline.length, color: "#00d4ff", icon: Clock },
          { label: "AVG EFFICACY", value: `${avgEfficacy}%`, color: "#a78bfa", icon: FlaskConical },
          { label: "TOTAL PIPELINE", value: disease.drugsInPipeline, color: "#ffd93d", icon: FlaskConical },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-border p-4" style={{ background: "#0b1929" }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="size-4" style={{ color: s.color }} />
                <div style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
              <div className="font-semibold" style={{ fontSize: "26px", color: s.color, lineHeight: 1 }}>{s.value}</div>
            </div>
          );
        })}
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {[{ id: "all", label: "All Drugs" }, { id: "approved", label: "Approved" }, { id: "pipeline", label: "Pipeline" }].map((f) => (
          <button key={f.id} onClick={() => setFilter(f.id as any)}
            className="px-3 py-1.5 rounded-lg border transition-all"
            style={{
              fontSize: "12px",
              border: filter === f.id ? "1px solid rgba(0,212,255,0.6)" : "1px solid rgba(0,148,200,0.15)",
              background: filter === f.id ? "rgba(0,148,200,0.18)" : "transparent",
              color: filter === f.id ? "#00d4ff" : "#5f7f9e",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.04em",
            }}>
            {f.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Drug Cards */}
      <div className="grid gap-4">
        {filtered.map((drug) => <DrugCard key={drug.name} drug={drug} />)}
      </div>
    </div>
  );
}
