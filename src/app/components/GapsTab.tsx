import { AlertTriangle, Users, Beaker, Shield, Link2, TrendingUp } from "lucide-react";
import type { Disease } from "../data/diseases";

interface GapsTabProps {
  disease: Disease;
}

const GAP_META: Record<string, { icon: typeof AlertTriangle; label: string; color: string; description: string }> = {
  unexplored_combination: { icon: Link2, label: "Unexplored Combination", color: "#00d4ff", description: "Drug pairing with strong mechanistic rationale not yet studied in clinical trials" },
  population_gap: { icon: Users, label: "Population Gap", color: "#ffd93d", description: "Specific demographic or risk group systematically excluded or underrepresented in trials" },
  mechanism_gap: { icon: Beaker, label: "Mechanism Gap", color: "#a78bfa", description: "Biological pathway or mechanism inadequately characterized despite clinical significance" },
  long_term_safety: { icon: Shield, label: "Long-Term Safety Gap", color: "#ff6b6b", description: "Insufficient safety data beyond 1-2 years for approved or near-approved interventions" },
};

const IMPACT_COLORS = { high: "#ff6b6b", medium: "#ffd93d", low: "#00e896" };

export function GapsTab({ disease }: GapsTabProps) {
  const totalGaps = disease.gaps.length;
  const highImpact = disease.gaps.filter((g) => g.potentialImpact === "high").length;
  const avgConfidence = Math.round(disease.gaps.reduce((s, g) => s + g.confidence, 0) / (disease.gaps.length || 1));

  return (
    <div className="flex flex-col gap-6">
      {/* Header stats */}
      <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="size-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,107,107,0.1)", border: "1px solid rgba(255,107,107,0.2)" }}>
            <AlertTriangle className="size-4.5" style={{ color: "#ff6b6b" }} />
          </div>
          <div>
            <div className="text-foreground font-medium">Research Gap Detection Engine</div>
            <div style={{ fontSize: "12px", color: "#5f7f9e" }}>
              Graph analytics · Node2Vec · Knowledge Graph Completion · Link Prediction
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "GAPS IDENTIFIED", value: totalGaps, color: "#ff6b6b" },
            { label: "HIGH IMPACT", value: highImpact, color: "#ff6b6b" },
            { label: "AVG CONFIDENCE", value: `${avgConfidence}%`, color: "#00d4ff" },
            { label: "ALGORITHM", value: "GNN", color: "#a78bfa" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: "rgba(0,148,200,0.06)" }}>
              <div className="font-semibold" style={{ fontSize: "20px", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Gap Type Legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(GAP_META).map(([key, meta]) => {
          const Icon = meta.icon;
          const count = disease.gaps.filter((g) => g.gapType === key).length;
          return (
            <div key={key} className="rounded-xl border border-border p-4" style={{ background: "#0b1929" }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="size-4" style={{ color: meta.color }} />
                <span style={{ fontSize: "11px", color: meta.color, fontFamily: "'JetBrains Mono', monospace" }}>×{count}</span>
              </div>
              <div className="text-foreground" style={{ fontSize: "12px", fontWeight: 500 }}>{meta.label}</div>
              <div className="text-muted-foreground mt-1" style={{ fontSize: "11px", lineHeight: 1.5 }}>{meta.description}</div>
            </div>
          );
        })}
      </div>

      {/* Gap Matrix: Drug-Disease pairs */}
      <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
        <div className="text-foreground font-medium mb-2">Identified Research Gaps</div>
        <div style={{ fontSize: "12px", color: "#5f7f9e", marginBottom: 16 }}>
          Detected via Knowledge Graph link prediction and literature density analysis
        </div>
        <div className="flex flex-col gap-4">
          {disease.gaps.map((gap, i) => {
            const meta = GAP_META[gap.gapType];
            const Icon = meta.icon;
            return (
              <div key={i} className="rounded-xl border p-5 transition-all"
                style={{ background: "rgba(0,148,200,0.04)", borderColor: `${meta.color}25` }}>
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${meta.color}12`, border: `1px solid ${meta.color}25` }}>
                    <Icon className="size-4.5" style={{ color: meta.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span style={{ fontSize: "11px", color: meta.color, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
                            {meta.label}
                          </span>
                          <span className="px-2 py-0.5 rounded-full" style={{
                            background: `${IMPACT_COLORS[gap.potentialImpact]}15`,
                            color: IMPACT_COLORS[gap.potentialImpact],
                            fontSize: "10px",
                            fontFamily: "'JetBrains Mono', monospace",
                            textTransform: "uppercase",
                            border: `1px solid ${IMPACT_COLORS[gap.potentialImpact]}30`,
                          }}>
                            {gap.potentialImpact} impact
                          </span>
                        </div>

                        {/* Drug relationship display */}
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="px-2.5 py-1 rounded-md" style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", border: "1px solid rgba(0,212,255,0.2)" }}>
                            {gap.drugA}
                          </span>
                          {gap.drugB && (
                            <>
                              <Link2 className="size-3.5 text-muted-foreground" />
                              <span className="px-2.5 py-1 rounded-md" style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", border: "1px solid rgba(0,212,255,0.2)" }}>
                                {gap.drugB}
                              </span>
                            </>
                          )}
                          <span className="text-muted-foreground" style={{ fontSize: "12px" }}>in</span>
                          <span className="px-2.5 py-1 rounded-md" style={{ background: "rgba(255,107,107,0.1)", color: "#ff6b6b", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", border: "1px solid rgba(255,107,107,0.2)" }}>
                            {gap.disease}
                          </span>
                        </div>
                      </div>

                      {/* Confidence meter */}
                      <div className="flex-shrink-0 text-center">
                        <div style={{ fontSize: "22px", fontWeight: 700, color: gap.confidence > 80 ? "#ff6b6b" : gap.confidence > 65 ? "#ffd93d" : "#00e896", lineHeight: 1, fontFamily: "'JetBrains Mono', monospace" }}>
                          {gap.confidence}%
                        </div>
                        <div style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>CONFIDENCE</div>
                        <div className="mt-1.5 h-1.5 w-16 rounded-full" style={{ background: "rgba(0,148,200,0.15)" }}>
                          <div className="h-full rounded-full" style={{ width: `${gap.confidence}%`, background: gap.confidence > 80 ? "#ff6b6b" : gap.confidence > 65 ? "#ffd93d" : "#00e896" }} />
                        </div>
                      </div>
                    </div>

                    <p style={{ fontSize: "13px", color: "#9bb8d4", lineHeight: 1.65 }}>{gap.description}</p>

                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5" style={{ color: "#00e896" }} />
                        <span style={{ fontSize: "11px", color: "#5f7f9e" }}>Detected via KG link prediction · Node2Vec embeddings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
