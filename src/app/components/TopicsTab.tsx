import { TrendingUp, TrendingDown, Minus, BarChart3 } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Cell } from "recharts";
import type { Disease } from "../data/diseases";

interface TopicsTabProps {
  disease: Disease;
}

const TREND_ICONS = {
  rising: TrendingUp,
  stable: Minus,
  declining: TrendingDown,
};
const TREND_COLORS = {
  rising: "#00e896",
  stable: "#ffd93d",
  declining: "#ff6b6b",
};

export function TopicsTab({ disease }: TopicsTabProps) {
  const totalTopicPapers = disease.topics.reduce((s, t) => s + t.paperCount, 0);

  const scatterData = disease.topics.map((t, i) => ({
    name: t.label,
    x: t.paperCount,
    y: t.trend === "rising" ? 80 + i * 3 : t.trend === "stable" ? 50 + i * 2 : 30 - i * 3,
    z: t.paperCount / 800,
    color: t.color,
    topic: t,
  }));

  const radarData = disease.topics.map((t) => ({
    subject: t.label.length > 18 ? t.label.slice(0, 18) + "…" : t.label,
    value: Math.round((t.paperCount / totalTopicPapers) * 100),
    fullLabel: t.label,
  }));

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="size-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,148,200,0.1)", border: "1px solid rgba(0,148,200,0.2)" }}>
            <BarChart3 className="size-4.5" style={{ color: "#00d4ff" }} />
          </div>
          <div>
            <div className="text-foreground font-medium">BERTopic + LDA Analysis</div>
            <div style={{ fontSize: "12px", color: "#5f7f9e" }}>Latent topic clusters discovered from {disease.totalPapers.toLocaleString()} research abstracts</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "TOPICS FOUND", value: disease.topics.length },
            { label: "RISING TRENDS", value: disease.topics.filter((t) => t.trend === "rising").length },
            { label: "DECLINING AREAS", value: disease.topics.filter((t) => t.trend === "declining").length },
          ].map((s) => (
            <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: "rgba(0,148,200,0.06)" }}>
              <div className="text-foreground font-semibold" style={{ fontSize: "22px" }}>{s.value}</div>
              <div style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Topic Bubbles */}
        <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
          <div className="text-foreground font-medium mb-1">Topic Volume Distribution</div>
          <div style={{ fontSize: "12px", color: "#5f7f9e", marginBottom: 12 }}>Bubble size = paper count · Y-axis = trend momentum score</div>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,148,200,0.1)" />
              <XAxis type="number" dataKey="x" name="Papers" tick={{ fill: "#5f7f9e", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}
                axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <YAxis type="number" dataKey="y" name="Momentum" tick={{ fill: "#5f7f9e", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}
                axisLine={false} tickLine={false} domain={[0, 100]} />
              <ZAxis type="number" dataKey="z" range={[60, 500]} />
              <Tooltip cursor={{ strokeDasharray: "3 3", stroke: "rgba(0,148,200,0.3)" }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  return (
                    <div className="rounded-xl border border-border p-3" style={{ background: "#0e1f33", fontSize: "12px" }}>
                      <div className="text-foreground font-medium">{d.topic.label}</div>
                      <div style={{ color: d.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                        {d.x.toLocaleString()} papers
                      </div>
                    </div>
                  );
                }} />
              <Scatter data={scatterData} fillOpacity={0.85}>
                {scatterData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="rounded-xl border border-border p-5" style={{ background: "#0b1929" }}>
          <div className="text-foreground font-medium mb-1">Research Focus Radar</div>
          <div style={{ fontSize: "12px", color: "#5f7f9e", marginBottom: 12 }}>Relative proportion of research effort per topic area</div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(0,148,200,0.15)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#5f7f9e", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }} />
              <Radar name="Focus %" dataKey="value" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.15} strokeWidth={2} />
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                return (
                  <div className="rounded-lg border border-border p-2" style={{ background: "#0e1f33", fontSize: "12px" }}>
                    <div className="text-foreground">{payload[0].payload.fullLabel}</div>
                    <div style={{ color: "#00d4ff" }}>{payload[0].value}% of research</div>
                  </div>
                );
              }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Topic Cards */}
      <div className="grid gap-3">
        {disease.topics.map((topic) => {
          const TrendIcon = TREND_ICONS[topic.trend];
          const trendColor = TREND_COLORS[topic.trend];
          const pct = Math.round((topic.paperCount / totalTopicPapers) * 100);

          return (
            <div key={topic.id} className="rounded-xl border border-border p-4" style={{ background: "#0b1929" }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="size-3 rounded-full flex-shrink-0" style={{ background: topic.color }} />
                  <div>
                    <div className="text-foreground font-medium" style={{ fontSize: "14px" }}>{topic.label}</div>
                    <div style={{ fontSize: "11px", color: "#5f7f9e", marginTop: 2 }}>
                      {topic.paperCount.toLocaleString()} papers · {pct}% of {disease.name} research
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: `${trendColor}15`, border: `1px solid ${trendColor}30` }}>
                  <TrendIcon className="size-3" style={{ color: trendColor }} />
                  <span style={{ fontSize: "11px", color: trendColor, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
                    {topic.trend}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 rounded-full mb-3" style={{ background: "rgba(0,148,200,0.12)" }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${topic.color}88, ${topic.color})` }} />
              </div>

              {/* Keywords */}
              <div className="flex flex-wrap gap-1.5">
                {topic.keywords.map((kw) => (
                  <span key={kw} className="px-2 py-0.5 rounded-md" style={{ background: `${topic.color}10`, color: topic.color, fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", border: `1px solid ${topic.color}25` }}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
