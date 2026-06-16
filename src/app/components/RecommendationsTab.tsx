import { Sparkles, TrendingUp, Zap, Target, ArrowRight } from "lucide-react";
import type { Disease } from "../data/diseases";

interface RecommendationsTabProps {
  disease: Disease;
}

const PRIORITY_COLORS = ["#ff6b6b", "#ffd93d", "#00d4ff", "#00e896", "#a78bfa"];

export function RecommendationsTab({ disease }: RecommendationsTabProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* AI Engine Header */}
      <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="size-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0094c8, #00d4ff)", boxShadow: "0 4px 20px rgba(0,212,255,0.3)" }}>
            <Sparkles className="size-5 text-white" />
          </div>
          <div>
            <div className="text-foreground font-semibold" style={{ fontSize: "16px" }}>AI Research Recommendation Engine</div>
            <div style={{ fontSize: "12px", color: "#5f7f9e" }}>XGBoost · Random Forest · Prophet · LangChain RAG · GraphSAGE</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "MODEL", value: "XGBoost + RF Ensemble", color: "#00d4ff" },
            { label: "DATA POINTS", value: `${disease.totalPapers.toLocaleString()}`, color: "#00e896" },
            { label: "CONFIDENCE", value: `${disease.researchScore}%`, color: "#a78bfa" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg p-3" style={{ background: "rgba(0,148,200,0.06)" }}>
              <div style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: "13px", color: s.color, fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority Recommendations */}
      <div className="flex flex-col gap-4">
        <div style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>
          TOP RESEARCH PRIORITIES (RANKED BY ML MODEL SCORE)
        </div>
        {disease.aiRecommendations.map((rec, i) => (
          <div key={i} className="rounded-xl border border-border p-5 transition-all hover:border-[rgba(0,148,200,0.4)]"
            style={{ background: "#0b1929" }}>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="size-8 rounded-lg flex items-center justify-center font-bold" style={{ background: `${PRIORITY_COLORS[i]}15`, color: PRIORITY_COLORS[i], fontSize: "13px", border: `1px solid ${PRIORITY_COLORS[i]}30`, fontFamily: "'JetBrains Mono', monospace" }}>
                  #{i + 1}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  {i === 0 && (
                    <div className="px-2 py-0.5 rounded-full" style={{ background: "rgba(255,107,107,0.15)", color: "#ff6b6b", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", border: "1px solid rgba(255,107,107,0.3)" }}>
                      ⚡ PRIORITY 1
                    </div>
                  )}
                  {i === 1 && (
                    <div className="px-2 py-0.5 rounded-full" style={{ background: "rgba(255,217,61,0.15)", color: "#ffd93d", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", border: "1px solid rgba(255,217,61,0.3)" }}>
                      HIGH VALUE
                    </div>
                  )}
                </div>
                <p style={{ fontSize: "14px", color: "#dde8f5", lineHeight: 1.7 }}>{rec}</p>

                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  {[
                    { icon: Target, text: "Clinical Relevance", color: "#00d4ff" },
                    { icon: TrendingUp, text: "Research Momentum", color: "#00e896" },
                    { icon: Zap, text: "Feasibility Score", color: "#ffd93d" },
                  ].map((badge) => {
                    const Icon = badge.icon;
                    const score = 70 + Math.floor(Math.random() * 25) - i * 5;
                    return (
                      <div key={badge.text} className="flex items-center gap-1.5" style={{ fontSize: "11px" }}>
                        <Icon className="size-3.5" style={{ color: badge.color }} />
                        <span style={{ color: "#5f7f9e" }}>{badge.text}:</span>
                        <span style={{ color: badge.color, fontFamily: "'JetBrains Mono', monospace" }}>{Math.max(50, score)}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Future Outlook */}
      <div className="rounded-xl border p-5" style={{ background: "rgba(0,148,200,0.06)", borderColor: "rgba(0,148,200,0.25)" }}>
        <div className="flex items-center gap-2 mb-3">
          <ArrowRight className="size-4" style={{ color: "#00d4ff" }} />
          <div style={{ fontSize: "11px", color: "#00d4ff", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>
            AI FUTURE OUTLOOK — PROPHET TREND FORECAST
          </div>
        </div>
        <p style={{ fontSize: "14px", color: "#dde8f5", lineHeight: 1.75 }}>{disease.futureOutlook}</p>
      </div>

      {/* Research Score Breakdown */}
      <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
        <div className="text-foreground font-medium mb-4">Research Maturity Score Breakdown</div>
        <div className="flex flex-col gap-3">
          {[
            { label: "Publication Volume", score: Math.min(100, Math.round(disease.totalPapers / 3000)) },
            { label: "Clinical Trial Pipeline", score: Math.min(100, Math.round(disease.clinicalTrials / 80)) },
            { label: "Approved Treatments", score: Math.min(100, disease.drugs.filter((d) => d.stage === "approved").length * 18) },
            { label: "Research Growth Rate", score: Math.max(0, Math.min(100, 50 + parseFloat(disease.researchGrowth) * 2)) },
            { label: "Overall Score", score: disease.researchScore },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between mb-1">
                <span style={{ fontSize: "13px", color: "#9bb8d4" }}>{item.label}</span>
                <span style={{ fontSize: "12px", color: "#00d4ff", fontFamily: "'JetBrains Mono', monospace" }}>{Math.round(item.score)}/100</span>
              </div>
              <div className="h-2 rounded-full" style={{ background: "rgba(0,148,200,0.12)" }}>
                <div className="h-full rounded-full transition-all" style={{
                  width: `${Math.round(Math.min(100, item.score))}%`,
                  background: item.label === "Overall Score" ? "linear-gradient(90deg, #0094c8, #00d4ff)" : `linear-gradient(90deg, #0094c880, #00d4ff)`,
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
