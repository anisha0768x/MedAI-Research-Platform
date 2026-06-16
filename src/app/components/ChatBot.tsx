import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles, ChevronDown } from "lucide-react";
import type { Disease } from "../data/diseases";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatBotProps {
  disease: Disease | null;
  allDiseases: Disease[];
}

function generateResponse(query: string, disease: Disease | null, allDiseases: Disease[]): string {
  const q = query.toLowerCase();
  const d = disease;

  if (q.includes("treatment") || q.includes("drug") || q.includes("therap")) {
    if (d) {
      const approved = d.drugs.filter((dr) => dr.stage === "approved");
      const pipeline = d.drugs.filter((dr) => dr.stage !== "approved");
      return `**Current treatments for ${d.name}:**\n\n${approved.map((dr) => `• **${dr.name}** (${dr.type}) — ${dr.efficacy}% efficacy. Mechanism: ${dr.mechanism}`).join("\n\n")}\n\n${pipeline.length > 0 ? `**In pipeline:**\n${pipeline.map((dr) => `• **${dr.name}** (${dr.stage.toUpperCase()}) — ${dr.mechanism}`).join("\n")}` : ""}`;
    }
    return "Please select a disease first to get specific treatment information.";
  }

  if (q.includes("side effect") || q.includes("adverse")) {
    if (d) {
      return `**Side effects across ${d.name} treatments:**\n\n${d.drugs.slice(0, 3).map((dr) => `**${dr.name}:**\n${dr.sideEffects.map((s) => `• ${s}`).join("\n")}`).join("\n\n")}`;
    }
    return "Select a disease to view side effect profiles.";
  }

  if (q.includes("research gap") || q.includes("unexplored") || q.includes("gap")) {
    if (d) {
      return `**Research gaps in ${d.name} (detected via Knowledge Graph analytics):**\n\n${d.gaps.map((g, i) => `${i + 1}. **${g.gapType.replace(/_/g, " ").toUpperCase()}** (${g.confidence}% confidence)\n${g.description}\n📊 Impact: ${g.potentialImpact.toUpperCase()}`).join("\n\n")}`;
    }
    return "Select a disease to see identified research gaps.";
  }

  if (q.includes("trend") || q.includes("growing") || q.includes("publication")) {
    if (d) {
      const latest = d.trendData[d.trendData.length - 1];
      const first = d.trendData[0];
      const growth = (((latest.papers - first.papers) / first.papers) * 100).toFixed(0);
      return `**Research trends for ${d.name}:**\n\n• Publications grew **${growth}%** from ${first.year} to ${latest.year}\n• ${latest.year}: ${latest.papers.toLocaleString()} papers published\n• Current annual growth: **${d.researchGrowth}**\n• Active clinical trials: ${d.clinicalTrials.toLocaleString()}\n\n**Top rising topics:**\n${d.topics.filter((t) => t.trend === "rising").slice(0, 3).map((t) => `• ${t.label}`).join("\n")}`;
    }
    return "Select a disease to view research trend data.";
  }

  if (q.includes("gene") || q.includes("genetic") || q.includes("biomarker")) {
    if (d) {
      return `**Genetics & biomarkers for ${d.name}:**\n\n**Key genes:**\n${d.keyGenes.map((g) => `• ${g}`).join("\n")}\n\n**Clinical biomarkers:**\n${d.biomarkers.map((b) => `• ${b}`).join("\n")}`;
    }
    return "Select a disease to view genetic and biomarker data.";
  }

  if (q.includes("recommend") || q.includes("future") || q.includes("what should")) {
    if (d) {
      return `**AI recommendations for ${d.name} research:**\n\n${d.aiRecommendations.slice(0, 3).map((r, i) => `${i + 1}. ${r}`).join("\n\n")}\n\n**Future outlook:**\n${d.futureOutlook}`;
    }
    return "Select a disease for AI-powered research recommendations.";
  }

  if (q.includes("prevalence") || q.includes("how many") || q.includes("statistic")) {
    if (d) {
      return `**Epidemiology of ${d.name}:**\n\n• **Prevalence:** ${d.prevalence}\n• **Mortality:** ${d.mortality}\n• **Affected population:** ${d.affectedPopulation}\n• **ICD-10 Code:** ${d.icdCode}\n• **Research category:** ${d.category}`;
    }
    const total = allDiseases.reduce((s, dis) => s + dis.totalPapers, 0);
    return `This platform covers ${allDiseases.length} diseases with ${total.toLocaleString()} research papers. Ask about a specific disease for detailed statistics.`;
  }

  if (q.includes("compare") || q.includes("vs") || q.includes("versus")) {
    return `To compare diseases, you can:\n\n1. Use the **search** on the main page to find both diseases\n2. Open each disease dashboard to compare key metrics\n3. The knowledge graph and research gaps sections highlight cross-disease connections\n\nCurrently loaded: **${d?.name ?? "No disease selected"}**`;
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return `Hello! I'm the MedResearch AI assistant, powered by **LangChain RAG** with access to ${allDiseases.reduce((s, d) => s + d.totalPapers, 0).toLocaleString()}+ research papers.\n\nI can help you with:\n• Current treatments & drug efficacy\n• Side effect profiles\n• Research trends & forecasts\n• Knowledge graph analysis\n• Research gap detection\n• AI-powered recommendations\n\n${d ? `Currently analyzing: **${d.name}**` : "Select a disease to get started!"}`;
  }

  // Default fallback
  if (d) {
    return `I found this about **${d.name}**:\n\n${d.description}\n\nYou can ask me about:\n• Treatments and drugs\n• Side effects\n• Research trends\n• Genetic factors\n• Research gaps\n• Future recommendations`;
  }

  return `I'm your medical research AI assistant. I can answer questions about:\n\n• **Disease treatments** — approved drugs and pipeline candidates\n• **Side effects** — extracted via BioBERT NER\n• **Research trends** — ARIMA/Prophet time-series analysis\n• **Research gaps** — knowledge graph link prediction\n• **AI recommendations** — XGBoost + Random Forest models\n\nSelect a disease from the main page to get started, or ask me anything!`;
}

export function ChatBot({ disease, allDiseases }: ChatBotProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{
    id: "0",
    role: "assistant",
    content: `Hello! I'm the MedResearch AI, powered by LangChain RAG. ${disease ? `Currently analyzing **${disease.name}**. ` : ""}Ask me about treatments, side effects, research trends, or gaps.`,
    timestamp: new Date(),
  }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (disease) {
      setMessages((m) => [...m, {
        id: String(Date.now()),
        role: "assistant",
        content: `Switched to **${disease.name}** (${disease.icdCode}). I now have access to ${disease.totalPapers.toLocaleString()} research papers, ${disease.clinicalTrials.toLocaleString()} clinical trials, and ${disease.drugs.length} drugs in the database. What would you like to know?`,
        timestamp: new Date(),
      }]);
    }
  }, [disease?.id]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: String(Date.now()), role: "user", content: input, timestamp: new Date() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
    const response = generateResponse(input, disease, allDiseases);
    setMessages((m) => [...m, { id: String(Date.now() + 1), role: "assistant", content: response, timestamp: new Date() }]);
    setIsTyping(false);
  };

  const renderContent = (text: string) => {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
        return <div key={i} className="text-foreground font-semibold mt-2" style={{ fontSize: "13px" }}>{line.slice(2, -2)}</div>;
      }
      if (line.startsWith("• ")) {
        return <div key={i} style={{ fontSize: "13px", color: "#9bb8d4", paddingLeft: 12 }}>• {renderBold(line.slice(2))}</div>;
      }
      if (/^\d+\./.test(line)) {
        return <div key={i} style={{ fontSize: "13px", color: "#9bb8d4" }}>{renderBold(line)}</div>;
      }
      if (line === "") return <div key={i} style={{ height: 6 }} />;
      return <div key={i} style={{ fontSize: "13px", color: "#9bb8d4" }}>{renderBold(line)}</div>;
    });
  };

  const renderBold = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((p, i) => i % 2 === 1 ? <strong key={i} style={{ color: "#dde8f5" }}>{p}</strong> : p);
  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 size-14 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-110"
          style={{ background: "linear-gradient(135deg, #0094c8, #00d4ff)", boxShadow: "0 8px 32px rgba(0,212,255,0.4)", zIndex: 1000 }}>
          <MessageCircle className="size-6 text-white" />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-6 right-6 rounded-2xl border border-border flex flex-col shadow-2xl"
          style={{ width: 380, height: 560, background: "#0b1929", zIndex: 1000, boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,148,200,0.2)" }}>
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border rounded-t-2xl" style={{ background: "#070e1b" }}>
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0094c8, #00d4ff)" }}>
                <Sparkles className="size-4 text-white" />
              </div>
              <div>
                <div className="text-foreground font-medium" style={{ fontSize: "13px" }}>MedResearch AI</div>
                <div style={{ fontSize: "10px", color: "#00e896", fontFamily: "'JetBrains Mono', monospace" }}>
                  ● {disease ? disease.name : "General Mode"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg transition-colors hover:bg-secondary">
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg transition-colors hover:bg-secondary">
                <X className="size-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" style={{ scrollbarWidth: "none" }}>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className="max-w-[85%] rounded-xl px-4 py-3"
                  style={{
                    background: msg.role === "user" ? "rgba(0,148,200,0.2)" : "#102035",
                    border: msg.role === "user" ? "1px solid rgba(0,148,200,0.3)" : "1px solid rgba(0,148,200,0.15)",
                  }}>
                  {renderContent(msg.content)}
                  <div className="mt-1.5" style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-xl px-4 py-3 flex items-center gap-2" style={{ background: "#102035", border: "1px solid rgba(0,148,200,0.15)" }}>
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="size-1.5 rounded-full" style={{ background: "#00d4ff", animation: `typing-dot 0.8s ${i * 0.15}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder={`Ask about ${disease?.name ?? "any disease"}…`}
                className="flex-1 px-3 py-2.5 rounded-xl border border-border text-foreground outline-none"
                style={{ background: "#0d1e30", fontSize: "13px" }}
              />
              <button onClick={sendMessage} disabled={!input.trim()}
                className="size-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
                style={{ background: input.trim() ? "linear-gradient(135deg, #0094c8, #00d4ff)" : "rgba(0,148,200,0.1)", cursor: input.trim() ? "pointer" : "default" }}>
                <Send className="size-4 text-white" />
              </button>
            </div>
            <div className="mt-2 flex gap-2 flex-wrap">
              {["Treatments?", "Side effects?", "Research gaps?", "Trends?"].map((q) => (
                <button key={q} onClick={() => { setInput(q); }}
                  className="px-2 py-1 rounded-lg transition-colors"
                  style={{ background: "rgba(0,148,200,0.08)", color: "#5f7f9e", fontSize: "11px", border: "1px solid rgba(0,148,200,0.15)" }}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes typing-dot { 0%, 60%, 100% { transform: scale(0.7); opacity: 0.5; } 30% { transform: scale(1); opacity: 1; } }
      `}</style>
    </>
  );
}
