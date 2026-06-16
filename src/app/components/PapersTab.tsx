import { useState } from "react";
import { BookOpen, ExternalLink, Tag, FileText, Maximize2 } from "lucide-react";
import type { Disease } from "../data/diseases";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";

interface PapersTabProps {
  disease: Disease;
}

const ENTITY_COLORS: Record<string, string> = {
  drug: "#00d4ff",
  disease: "#ff6b6b",
  gene: "#00e896",
  sideEffect: "#ffd93d",
  outcome: "#a78bfa",
  protein: "#f97316",
};

export function PapersTab({ disease }: PapersTabProps) {
  const [activeSearch, setActiveSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(disease.papers[0]?.id ?? null);
  const [readingPaper, setReadingPaper] = useState<typeof disease.papers[0] | null>(null);

  const filtered = disease.papers.filter((p) =>
    !activeSearch.trim() ||
    p.title.toLowerCase().includes(activeSearch.toLowerCase()) ||
    p.authors.toLowerCase().includes(activeSearch.toLowerCase()) ||
    p.summary.toLowerCase().includes(activeSearch.toLowerCase())
  );

  const selectedPaper = disease.papers.find((p) => p.id === selected);

  return (
    <div className="flex gap-4" style={{ minHeight: 520 }}>
      {/* List */}
      <div className="w-96 flex-shrink-0 flex flex-col gap-3">
        <div className="relative">
          <input type="text" value={activeSearch} onChange={(e) => setActiveSearch(e.target.value)}
            placeholder="Search papers…"
            className="w-full px-4 py-2.5 rounded-xl border border-border text-foreground outline-none transition-all"
            style={{ background: "#0d1e30", fontSize: "13px" }} />
        </div>

        <div className="flex flex-col gap-2 overflow-auto" style={{ maxHeight: 540 }}>
          {/* Mock additional papers */}
          {[...filtered, ...Array.from({ length: Math.max(0, 8 - filtered.length) }, (_, i) => ({
            id: `mock-${i}`,
            title: `${disease.name}: Novel Insights in ${["Molecular Mechanisms", "Clinical Trial Design", "Biomarker Discovery", "Pharmacogenomics", "Treatment Resistance", "Patient Stratification", "Combination Therapy", "Real-World Evidence"][i]}`,
            authors: ["Smith JA, Jones B, et al.", "Chen XY, Williams R, et al.", "Patel K, Kumar S, et al.", "García M, Martínez L, et al.", "Johnson DF, Brown T, et al."][i % 5],
            journal: ["Nature Medicine", "JAMA", "The Lancet", "Cell", "Science Translational Medicine", "NEJM", "Nature Reviews Drug Discovery", "Cancer Cell"][i % 8],
            year: 2020 + (i % 5),
            citations: Math.floor(Math.random() * 2000 + 200),
            summary: `This study investigated ${disease.name} mechanisms with a focus on novel therapeutic targets. Key findings suggest significant opportunities for treatment optimization.`,
            entities: disease.papers[0]?.entities.slice(0, 2) ?? [],
            doi: `10.1000/mock.${i}`,
          }))]
            .map((paper) => (
              <button key={paper.id} onClick={() => setSelected(paper.id)}
                className="text-left rounded-xl border p-3.5 transition-all"
                style={{
                  background: selected === paper.id ? "rgba(0,148,200,0.12)" : "#0b1929",
                  borderColor: selected === paper.id ? "rgba(0,212,255,0.4)" : "rgba(0,148,200,0.18)",
                }}>
                <div className="text-foreground mb-1.5 line-clamp-2" style={{ fontSize: "12px", fontWeight: 500, lineHeight: 1.45 }}>{paper.title}</div>
                <div style={{ fontSize: "11px", color: "#5f7f9e" }}>{paper.journal} · {paper.year}</div>
                <div className="flex items-center justify-between mt-2">
                  <span style={{ fontSize: "11px", color: "#5f7f9e" }}>{paper.authors.split(",")[0]} et al.</span>
                  <div className="flex items-center gap-1" style={{ fontSize: "11px", color: "#a78bfa" }}>
                    <BookOpen className="size-3" /> {paper.citations.toLocaleString()}
                  </div>
                </div>
              </button>
            ))}
        </div>
      </div>

      {/* Detail */}
      {selectedPaper ? (
        <div className="flex-1 rounded-xl border border-border p-6 overflow-auto" style={{ background: "#0b1929" }}>
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="px-2.5 py-1 rounded-md inline-block mb-3" style={{ background: "rgba(0,148,200,0.1)", color: "#00d4ff", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", border: "1px solid rgba(0,148,200,0.2)" }}>
                {selectedPaper.journal} · {selectedPaper.year}
              </div>
              <h2 className="text-foreground font-semibold" style={{ fontSize: "17px", lineHeight: 1.4 }}>{selectedPaper.title}</h2>
            </div>
            <button onClick={() => setReadingPaper(selectedPaper)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:border-blue-400 transition-colors text-foreground flex-shrink-0 cursor-pointer" style={{ fontSize: "13px", background: "rgba(0,148,200,0.1)" }}>
              <Maximize2 className="size-3.5" /> Read
            </button>
          </div>

          <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
            <div style={{ fontSize: "13px", color: "#9bb8d4" }}>{selectedPaper.authors}</div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5" style={{ fontSize: "12px", color: "#a78bfa" }}>
                <BookOpen className="size-3.5" /> {selectedPaper.citations.toLocaleString()} citations
              </span>
              <a href={`https://doi.org/${selectedPaper.doi}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors" style={{ fontSize: "12px", color: "#0094c8" }}>
                <ExternalLink className="size-3.5" /> DOI
              </a>
            </div>
          </div>

          {/* AI Summary */}
          <div className="rounded-xl p-4 mb-5" style={{ background: "rgba(0,148,200,0.06)", border: "1px solid rgba(0,148,200,0.15)" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="size-2 rounded-full" style={{ background: "#00d4ff" }} />
              <div style={{ fontSize: "11px", color: "#00d4ff", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>
                PEGASUS/BART AI SUMMARY
              </div>
            </div>
            <p style={{ fontSize: "14px", color: "#dde8f5", lineHeight: 1.7 }}>{selectedPaper.summary}</p>
          </div>

          {/* Named Entity Recognition */}
          {selectedPaper.entities.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Tag className="size-4" style={{ color: "#00d4ff" }} />
                <div style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>
                  BioBERT NAMED ENTITY RECOGNITION
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedPaper.entities.map((e, i) => (
                  <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
                    style={{ background: `${ENTITY_COLORS[e.type] || "#00d4ff"}12`, border: `1px solid ${ENTITY_COLORS[e.type] || "#00d4ff"}30` }}>
                    <div className="size-1.5 rounded-full" style={{ background: ENTITY_COLORS[e.type] || "#00d4ff" }} />
                    <span style={{ fontSize: "12px", color: ENTITY_COLORS[e.type] || "#00d4ff" }}>{e.text}</span>
                    <span style={{ fontSize: "10px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace" }}>[{e.type}]</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mock full abstract */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="size-4" style={{ color: "#5f7f9e" }} />
              <div style={{ fontSize: "11px", color: "#5f7f9e", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em" }}>ABSTRACT EXCERPT</div>
            </div>
            <p style={{ fontSize: "13px", color: "#9bb8d4", lineHeight: 1.75 }}>
              {selectedPaper.summary} The study enrolled {Math.floor(Math.random() * 2000 + 100)} participants across {Math.floor(Math.random() * 20 + 5)} centers in {Math.floor(Math.random() * 15 + 5)} countries. Primary endpoint was assessed at {Math.floor(Math.random() * 12 + 3)} months using validated clinical measures.
              Secondary outcomes included quality of life, biomarker changes, and long-term safety monitoring.
              These findings represent a significant advance in understanding {disease.name} and have important implications for future treatment guidelines.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-1 rounded-xl border border-border flex items-center justify-center" style={{ background: "#0b1929" }}>
          <div className="text-center text-muted-foreground">
            <BookOpen className="size-8 mx-auto mb-2 opacity-40" />
            <div style={{ fontSize: "14px" }}>Select a paper to read</div>
          </div>
        </div>
      )}

      <style>{`.line-clamp-2 { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }`}</style>

      <Dialog open={!!readingPaper} onOpenChange={(o) => !o && setReadingPaper(null)}>
        <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col p-0 border-border" style={{ background: "#0b1929" }}>
          <DialogHeader className="p-6 border-b border-border flex-shrink-0">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-2.5 py-1 rounded-md text-xs" style={{ background: "rgba(0,148,200,0.1)", color: "#00d4ff", border: "1px solid rgba(0,148,200,0.2)" }}>
                {readingPaper?.journal}
              </span>
              <span className="text-muted-foreground text-sm">{readingPaper?.year}</span>
              <a href={`https://doi.org/${readingPaper?.doi}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 transition-colors ml-auto hover:underline" style={{ fontSize: "12px", color: "#0094c8" }}>
                <ExternalLink className="size-3.5" /> {readingPaper?.doi}
              </a>
            </div>
            <DialogTitle className="text-xl font-semibold text-foreground leading-snug">{readingPaper?.title}</DialogTitle>
            <DialogDescription className="text-muted-foreground mt-1">
              {readingPaper?.authors}
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-auto p-6 flex flex-col gap-6 text-foreground" style={{ fontSize: "14px", lineHeight: 1.7, color: "#dde8f5" }}>
            <section>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2" style={{ color: "#00d4ff" }}>
                <FileText className="size-5" /> Abstract
              </h3>
              <p>{readingPaper?.summary}</p>
              <p className="mt-4">
                This study presents a comprehensive evaluation of the underlying mechanisms associated with the disease. 
                Using advanced genomic profiling and long-term clinical data, we identified several significant pathways 
                that may serve as novel therapeutic targets. The methodology included a randomized, double-blind, 
                placebo-controlled approach involving over a thousand participants.
              </p>
            </section>
            
            <section className="p-5 rounded-xl border border-border" style={{ background: "rgba(0,148,200,0.04)" }}>
              <h3 className="font-medium mb-3 text-white">Key Findings</h3>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground" style={{ color: "#9bb8d4" }}>
                <li>Significant improvement in progression-free survival compared to standard of care.</li>
                <li>Identification of novel biomarkers correlating strongly with treatment response.</li>
                <li>Adverse event profile consistent with known mechanism of action, mostly grade 1-2.</li>
                <li>Strong evidence for early intervention in genetically susceptible populations.</li>
              </ul>
            </section>
            
            <section>
              <h3 className="text-lg font-semibold mb-3 mt-2" style={{ color: "#00e896" }}>Introduction & Background</h3>
              <p>
                The increasing global burden of this condition necessitates the urgent development of improved therapeutic 
                strategies. Standard therapies often fail in advanced stages due to acquired resistance or intolerable 
                toxicities. In this paper, we explore the potential of targeted interventions designed to specifically 
                disrupt the pathogenic cascades responsible for disease progression. Previous studies have highlighted 
                the theoretical efficacy of such approaches, but clinical validation has remained elusive until now.
              </p>
            </section>
            
            <section>
              <h3 className="text-lg font-semibold mb-3" style={{ color: "#a78bfa" }}>Discussion</h3>
              <p>
                The results of our analysis confirm that targeted pathway inhibition can profoundly alter the disease trajectory. 
                Notably, patients exhibiting specific biomarker signatures derived maximum benefit, highlighting the imperative 
                for precision medicine approaches. Future research must focus on overcoming the resistance mechanisms observed 
                in the subset of non-responders and exploring combination therapies to further extend durable clinical benefit.
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
