import { useEffect, useRef, useState } from "react";
import type { Disease } from "../data/diseases";

interface KnowledgeGraphTabProps {
  disease: Disease;
}

interface NodeState {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  type: string;
  size: number;
}

const TYPE_COLORS: Record<string, string> = {
  disease: "#ff6b6b",
  drug: "#00d4ff",
  gene: "#00e896",
  sideEffect: "#ffd93d",
  outcome: "#a78bfa",
  protein: "#f97316",
};

const TYPE_LABELS: Record<string, string> = {
  disease: "DISEASE",
  drug: "DRUG",
  gene: "GENE",
  sideEffect: "SIDE EFFECT",
  outcome: "OUTCOME",
  protein: "PROTEIN",
};

export function KnowledgeGraphTab({ disease }: KnowledgeGraphTabProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const nodesRef = useRef<NodeState[]>([]);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; node: NodeState } | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<NodeState | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;
    const cx = W / 2;
    const cy = H / 2;

    // Initialize nodes with random positions around center
    nodesRef.current = disease.knowledgeNodes.map((n, i) => {
      const angle = (i / disease.knowledgeNodes.length) * Math.PI * 2;
      const r = n.type === "disease" ? 0 : 100 + Math.random() * 160;
      return {
        ...n,
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        vx: 0,
        vy: 0,
      };
    });

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);

      // Background grid
      ctx.strokeStyle = "rgba(0,148,200,0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      const nodes = nodesRef.current;
      const edgeMap = new Map<string, NodeState>();
      nodes.forEach((n) => edgeMap.set(n.id, n));

      // Force simulation
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const repulsion = 4000 / (dist * dist);
          nodes[i].vx -= (dx / dist) * repulsion;
          nodes[i].vy -= (dy / dist) * repulsion;
          nodes[j].vx += (dx / dist) * repulsion;
          nodes[j].vy += (dy / dist) * repulsion;
        }
      }

      disease.knowledgeEdges.forEach((edge) => {
        const src = edgeMap.get(edge.source);
        const tgt = edgeMap.get(edge.target);
        if (src && tgt) {
          const dx = tgt.x - src.x;
          const dy = tgt.y - src.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const target = 120 + edge.weight * 20;
          const force = (dist - target) * 0.03;
          src.vx += (dx / dist) * force;
          src.vy += (dy / dist) * force;
          tgt.vx -= (dx / dist) * force;
          tgt.vy -= (dy / dist) * force;
        }
      });

      // Center attraction for disease node
      nodes.forEach((n) => {
        if (n.type === "disease") {
          n.vx += (cx - n.x) * 0.05;
          n.vy += (cy - n.y) * 0.05;
        } else {
          n.vx += (cx - n.x) * 0.005;
          n.vy += (cy - n.y) * 0.005;
        }
        n.vx *= 0.65; // increased damping for stability
        n.vy *= 0.65; // increased damping for stability
        
        // Stop tiny jitters
        if (Math.abs(n.vx) < 0.05) n.vx = 0;
        if (Math.abs(n.vy) < 0.05) n.vy = 0;

        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(n.size + 10, Math.min(W - n.size - 10, n.x));
        n.y = Math.max(n.size + 10, Math.min(H - n.size - 10, n.y));
      });

      // Draw edges
      disease.knowledgeEdges.forEach((edge) => {
        const src = edgeMap.get(edge.source);
        const tgt = edgeMap.get(edge.target);
        if (!src || !tgt) return;
        const isHighlighted = hoveredId === edge.source || hoveredId === edge.target;
        ctx.beginPath();
        ctx.moveTo(src.x, src.y);
        ctx.lineTo(tgt.x, tgt.y);
        ctx.strokeStyle = isHighlighted ? "rgba(0,212,255,0.6)" : "rgba(0,148,200,0.2)";
        ctx.lineWidth = isHighlighted ? edge.weight * 0.8 : edge.weight * 0.4;
        ctx.stroke();

        if (isHighlighted) {
          const mx = (src.x + tgt.x) / 2;
          const my = (src.y + tgt.y) / 2;
          ctx.fillStyle = "rgba(0,212,255,0.7)";
          ctx.font = "9px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText(edge.relationship, mx, my - 5);
        }
      });

      // Draw nodes
      nodes.forEach((n) => {
        const color = TYPE_COLORS[n.type] || "#ffffff";
        const isHovered = hoveredId === n.id;
        const r = n.size * (isHovered ? 1.3 : 1);

        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2);
        ctx.fillStyle = `${color}15`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? color : `${color}cc`;
        ctx.fill();
        ctx.strokeStyle = isHovered ? "#ffffff" : color;
        ctx.lineWidth = isHovered ? 2.5 : 1.5;
        ctx.stroke();

        ctx.fillStyle = n.type === "disease" ? "#ffffff" : "#0b1929";
        ctx.font = `${Math.max(8, Math.min(11, r * 0.45))}px 'Inter', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const words = n.label.split(" ");
        if (words.length > 2 || n.label.length > 14) {
          const line1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
          const line2 = words.slice(Math.ceil(words.length / 2)).join(" ");
          ctx.fillText(line1, n.x, n.y - 5);
          ctx.fillText(line2, n.x, n.y + 6);
        } else {
          ctx.fillText(n.label, n.x, n.y);
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [disease, hoveredId]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hovered = nodesRef.current.find((n) => {
      const dx = n.x - mx;
      const dy = n.y - my;
      return Math.sqrt(dx * dx + dy * dy) < n.size + 8;
    });
    setHoveredId(hovered?.id ?? null);
    setTooltip(hovered ? { x: e.clientX - rect.left + 12, y: e.clientY - rect.top - 10, node: hovered } : null);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const clicked = nodesRef.current.find((n) => {
      const dx = n.x - mx;
      const dy = n.y - my;
      return Math.sqrt(dx * dx + dy * dy) < n.size + 8;
    });
    setSelectedNode(clicked ?? null);
  };

  const nodeEdges = selectedNode
    ? disease.knowledgeEdges.filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
    : [];

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(TYPE_LABELS).map(([type, label]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full" style={{ background: TYPE_COLORS[type] }} />
            <span style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Canvas */}
        <div className="flex-1 rounded-xl border border-border relative overflow-hidden" style={{ background: "#070e1b", minHeight: 480 }}>
          <canvas ref={canvasRef} className="w-full h-full" style={{ cursor: hoveredId ? "pointer" : "default" }}
            onMouseMove={handleMouseMove} onMouseLeave={() => { setHoveredId(null); setTooltip(null); }} onClick={handleClick} />

          {tooltip && (
            <div className="absolute pointer-events-none rounded-lg border border-border px-3 py-2" style={{
              left: tooltip.x, top: tooltip.y, background: "#0e1f33", zIndex: 10, fontSize: "12px", minWidth: 120,
            }}>
              <div className="text-foreground font-medium">{tooltip.node.label}</div>
              <div style={{ fontSize: "10px", color: TYPE_COLORS[tooltip.node.type], fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
                {TYPE_LABELS[tooltip.node.type]}
              </div>
            </div>
          )}

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <div className="size-1.5 rounded-full animate-pulse" style={{ background: "#00e896" }} />
            <span style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>
              LIVE SIMULATION · {disease.knowledgeNodes.length} NODES · {disease.knowledgeEdges.length} EDGES
            </span>
          </div>
        </div>

        {/* Side Panel */}
        <div className="w-64 flex-shrink-0 flex flex-col gap-3">
          <div className="rounded-xl border border-border p-4" style={{ background: "#0b1929" }}>
            <div className="text-muted-foreground mb-3" style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>GRAPH STATISTICS</div>
            {[
              { label: "Nodes", value: disease.knowledgeNodes.length },
              { label: "Edges", value: disease.knowledgeEdges.length },
              { label: "Drugs", value: disease.knowledgeNodes.filter((n) => n.type === "drug").length },
              { label: "Genes", value: disease.knowledgeNodes.filter((n) => n.type === "gene").length },
              { label: "Side Effects", value: disease.knowledgeNodes.filter((n) => n.type === "sideEffect").length },
              { label: "Outcomes", value: disease.knowledgeNodes.filter((n) => n.type === "outcome").length },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                <span style={{ fontSize: "12px", color: "#5f7f9e" }}>{s.label}</span>
                <span className="text-foreground" style={{ fontSize: "13px", fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</span>
              </div>
            ))}
          </div>

          {selectedNode ? (
            <div className="rounded-xl border border-border p-4 flex-1 overflow-auto" style={{ background: "#0b1929" }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="size-2.5 rounded-full" style={{ background: TYPE_COLORS[selectedNode.type] }} />
                <div style={{ fontSize: "11px", color: TYPE_COLORS[selectedNode.type], fontFamily: "'JetBrains Mono', monospace" }}>
                  {TYPE_LABELS[selectedNode.type]}
                </div>
              </div>
              <div className="text-foreground font-medium mb-3" style={{ fontSize: "14px" }}>{selectedNode.label}</div>
              <div className="text-muted-foreground mb-3" style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.04em" }}>
                CONNECTED BY {nodeEdges.length} RELATIONSHIP{nodeEdges.length !== 1 ? "S" : ""}
              </div>
              <div className="flex flex-col gap-2">
                {nodeEdges.map((edge, i) => {
                  const otherId = edge.source === selectedNode.id ? edge.target : edge.source;
                  const otherNode = disease.knowledgeNodes.find((n) => n.id === otherId);
                  if (!otherNode) return null;
                  return (
                    <div key={i} className="rounded-lg p-2" style={{ background: "rgba(0,148,200,0.06)", fontSize: "11px" }}>
                      <div style={{ color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px" }}>
                        {edge.source === selectedNode.id ? "→" : "←"} {edge.relationship.toUpperCase()}
                      </div>
                      <div className="text-foreground mt-0.5">{otherNode.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border p-4 flex-1" style={{ background: "#0b1929" }}>
              <div className="text-muted-foreground" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Click any node to explore its relationships.
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {disease.knowledgeNodes.slice(0, 5).map((n) => (
                  <div key={n.id} className="flex items-center gap-2">
                    <div className="size-2 rounded-full flex-shrink-0" style={{ background: TYPE_COLORS[n.type] }} />
                    <span style={{ fontSize: "12px", color: "#9bb8d4" }}>{n.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
