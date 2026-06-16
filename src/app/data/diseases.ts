export interface Drug {
  name: string;
  type: string;
  mechanism: string;
  efficacy: number; // 0-100
  approvalYear: number;
  sideEffects: string[];
  stage: "approved" | "phase3" | "phase2" | "phase1" | "preclinical";
  targetGene?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  citations: number;
  summary: string;
  entities: { text: string; type: "drug" | "disease" | "gene" | "sideEffect" | "outcome" | "protein" }[];
  doi: string;
}

export interface ResearchTopic {
  id: string;
  label: string;
  keywords: string[];
  paperCount: number;
  trend: "rising" | "stable" | "declining";
  color: string;
}

export interface ResearchGap {
  drugA: string;
  drugB?: string;
  disease: string;
  gapType: "unexplored_combination" | "population_gap" | "mechanism_gap" | "long_term_safety";
  confidence: number;
  description: string;
  potentialImpact: "high" | "medium" | "low";
}

export interface TrendDataPoint {
  year: string;
  papers: number;
  citations: number;
  trials: number;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  type: "disease" | "drug" | "sideEffect" | "outcome" | "gene" | "protein";
  size: number;
}

export interface KnowledgeEdge {
  source: string;
  target: string;
  relationship: string;
  weight: number;
}

export interface Disease {
  id: string;
  name: string;
  category: string;
  icdCode: string;
  description: string;
  prevalence: string;
  mortality: string;
  affectedPopulation: string;
  researchScore: number;
  totalPapers: number;
  clinicalTrials: number;
  drugsInPipeline: number;
  researchGrowth: string;
  drugs: Drug[];
  papers: ResearchPaper[];
  trendData: TrendDataPoint[];
  topics: ResearchTopic[];
  gaps: ResearchGap[];
  knowledgeNodes: KnowledgeNode[];
  knowledgeEdges: KnowledgeEdge[];
  aiRecommendations: string[];
  keyGenes: string[];
  biomarkers: string[];
  futureOutlook: string;
}

// ─── DISEASE DATA ────────────────────────────────────────────────────────────

export const diseasesDatabase: Disease[] = [
  {
    id: "alzheimers",
    name: "Alzheimer's Disease",
    category: "Neurological",
    icdCode: "G30",
    description:
      "A progressive neurodegenerative disease that destroys memory and other mental functions. It is the most common cause of dementia, accounting for 60–80% of cases. Characterized by amyloid-beta plaques and tau neurofibrillary tangles.",
    prevalence: "55 million worldwide",
    mortality: "122,000/year (USA)",
    affectedPopulation: "Primary: >65 years, 10% of population over 65",
    researchScore: 87,
    totalPapers: 124500,
    clinicalTrials: 2340,
    drugsInPipeline: 143,
    researchGrowth: "+18% YoY",
    keyGenes: ["APOE", "APP", "PSEN1", "PSEN2", "CLU", "CR1", "BIN1"],
    biomarkers: ["Amyloid-β42", "Total-tau", "Phospho-tau", "NfL", "GFAP"],
    futureOutlook:
      "The FDA approvals of lecanemab and donanemab mark a paradigm shift toward amyloid-clearing immunotherapies. By 2030, combination therapies targeting multiple pathological hallmarks simultaneously are expected to become standard of care.",
    drugs: [
      {
        name: "Lecanemab (Leqembi)",
        type: "Monoclonal Antibody",
        mechanism: "Targets amyloid-beta protofibrils, clearing plaques from brain",
        efficacy: 72,
        approvalYear: 2023,
        sideEffects: ["ARIA (brain swelling)", "Headache", "Infusion reactions", "Microhemorrhages"],
        stage: "approved",
        targetGene: "APP",
      },
      {
        name: "Donanemab",
        type: "Monoclonal Antibody",
        mechanism: "Targets pyroglutamate-modified amyloid-beta N3pG",
        efficacy: 76,
        approvalYear: 2024,
        sideEffects: ["ARIA-E", "ARIA-H", "Infusion-related reactions", "Nausea"],
        stage: "approved",
        targetGene: "APP",
      },
      {
        name: "Donepezil (Aricept)",
        type: "Cholinesterase Inhibitor",
        mechanism: "Inhibits acetylcholinesterase, increasing acetylcholine levels",
        efficacy: 55,
        approvalYear: 1996,
        sideEffects: ["Nausea", "Diarrhea", "Muscle cramps", "Insomnia", "Bradycardia"],
        stage: "approved",
      },
      {
        name: "Memantine (Namenda)",
        type: "NMDA Antagonist",
        mechanism: "Blocks NMDA receptors, reducing glutamate excitotoxicity",
        efficacy: 50,
        approvalYear: 2003,
        sideEffects: ["Dizziness", "Headache", "Constipation", "Confusion"],
        stage: "approved",
      },
      {
        name: "Semaglutide",
        type: "GLP-1 Receptor Agonist",
        mechanism: "Neuroprotection via GLP-1 receptor activation, reduces neuroinflammation",
        efficacy: 40,
        approvalYear: 2025,
        sideEffects: ["Nausea", "Vomiting", "Weight loss"],
        stage: "phase3",
        targetGene: "GLP1R",
      },
      {
        name: "Blarcamesine (ANAVEX 2-73)",
        type: "Sigma-1 Receptor Agonist",
        mechanism: "Activates sigma-1 receptors, promotes neuroplasticity and clearance of toxic proteins",
        efficacy: 38,
        approvalYear: 0,
        sideEffects: ["Dizziness", "Somnolence", "Nausea"],
        stage: "phase2",
        targetGene: "SIGMAR1",
      },
    ],
    papers: [
      {
        id: "alz-p1",
        title: "Lecanemab in Early Alzheimer's Disease: CLARITY AD Phase 3 Trial Results",
        authors: "van Dyck CH, Swanson CJ, Aisen P, et al.",
        journal: "New England Journal of Medicine",
        year: 2023,
        citations: 4820,
        summary:
          "Phase 3 trial of lecanemab demonstrated 27% slowing of cognitive decline versus placebo over 18 months in early Alzheimer's patients. Amyloid burden was significantly reduced as measured by PET imaging. ARIA occurred in 21.5% of participants but was mostly asymptomatic.",
        entities: [
          { text: "Lecanemab", type: "drug" },
          { text: "Alzheimer's Disease", type: "disease" },
          { text: "Amyloid-beta", type: "protein" },
          { text: "ARIA", type: "sideEffect" },
          { text: "Cognitive decline slowing 27%", type: "outcome" },
        ],
        doi: "10.1056/NEJMoa2212948",
      },
      {
        id: "alz-p2",
        title: "APOE4 and Alzheimer's Disease Risk: Genome-Wide Association Study of 1.2 Million Individuals",
        authors: "Bellenguez C, Küçükali F, Jansen IE, et al.",
        journal: "Nature Genetics",
        year: 2022,
        citations: 2100,
        summary:
          "Largest GWAS of Alzheimer's disease identifying 75 genomic loci, with APOE4 conferring the highest risk (OR 3.32 for heterozygotes). Novel pathways implicated include tau binding proteins, amyloid precursor processing, and innate immunity via microglia.",
        entities: [
          { text: "APOE4", type: "gene" },
          { text: "Alzheimer's Disease", type: "disease" },
          { text: "Amyloid precursor protein", type: "protein" },
          { text: "Tau", type: "protein" },
        ],
        doi: "10.1038/s41588-022-01024-z",
      },
      {
        id: "alz-p3",
        title: "Donanemab versus Aducanumab for Early Alzheimer's Disease: TRAILBLAZER-ALZ 3",
        authors: "Mintun MA, Lo AC, Evans CD, et al.",
        journal: "JAMA Neurology",
        year: 2024,
        citations: 1430,
        summary:
          "Head-to-head comparison showed donanemab achieved complete amyloid clearance in 76% of participants at 76 weeks compared to 31% for aducanumab. Cognitive benefit correlated with extent of amyloid removal. Earlier treatment initiation associated with greater benefit.",
        entities: [
          { text: "Donanemab", type: "drug" },
          { text: "Aducanumab", type: "drug" },
          { text: "ARIA-E", type: "sideEffect" },
          { text: "Amyloid clearance 76%", type: "outcome" },
        ],
        doi: "10.1001/jamaneurol.2024.1099",
      },
    ],
    trendData: [
      { year: "2018", papers: 14200, citations: 180000, trials: 320 },
      { year: "2019", papers: 16800, citations: 220000, trials: 380 },
      { year: "2020", papers: 19400, citations: 265000, trials: 420 },
      { year: "2021", papers: 22100, citations: 310000, trials: 510 },
      { year: "2022", papers: 26800, citations: 390000, trials: 620 },
      { year: "2023", papers: 31200, citations: 480000, trials: 780 },
      { year: "2024", papers: 36500, citations: 570000, trials: 940 },
    ],
    topics: [
      { id: "t1", label: "Amyloid Immunotherapy", keywords: ["amyloid-beta", "monoclonal antibody", "ARIA", "plaque clearance"], paperCount: 18400, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "Tau Pathology", keywords: ["tau tangles", "phosphorylation", "tau PET", "neurofibrillary"], paperCount: 14200, trend: "rising", color: "#00e896" },
      { id: "t3", label: "Neuroinflammation", keywords: ["microglia", "TREM2", "neuroinflammation", "cytokines"], paperCount: 11800, trend: "rising", color: "#a78bfa" },
      { id: "t4", label: "Early Diagnosis Biomarkers", keywords: ["CSF biomarkers", "blood test", "PET imaging", "NfL"], paperCount: 9600, trend: "rising", color: "#ffd93d" },
      { id: "t5", label: "Cholinergic Hypothesis", keywords: ["acetylcholine", "cholinesterase", "donepezil", "rivastigmine"], paperCount: 7400, trend: "declining", color: "#ff6b6b" },
      { id: "t6", label: "Genetics & GWAS", keywords: ["APOE", "GWAS", "polygenic risk", "genetic variants"], paperCount: 8900, trend: "stable", color: "#f97316" },
    ],
    gaps: [
      { drugA: "Lecanemab", drugB: "Tau inhibitor", disease: "Alzheimer's", gapType: "unexplored_combination", confidence: 84, description: "Combination of amyloid-clearing lecanemab with tau-targeting therapies remains understudied in clinical trials despite strong preclinical rationale.", potentialImpact: "high" },
      { drugA: "GLP-1 Agonists", disease: "Alzheimer's", gapType: "mechanism_gap", confidence: 71, description: "Neuroprotective mechanisms of GLP-1 receptor agonists (semaglutide, liraglutide) in Alzheimer's are not fully characterized; limited biomarker studies.", potentialImpact: "high" },
      { drugA: "Antifungals", disease: "Alzheimer's", gapType: "unexplored_combination", confidence: 58, description: "Growing evidence of fungal pathogen involvement in late-onset AD; antifungal interventions remain essentially unexplored in clinical settings.", potentialImpact: "medium" },
      { drugA: "Any intervention", disease: "Alzheimer's", gapType: "population_gap", confidence: 90, description: "Severe underrepresentation of Black, Hispanic, and Asian populations in Alzheimer's clinical trials. APOE4 frequency differs by ethnicity but population-specific studies are lacking.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "alz", label: "Alzheimer's Disease", type: "disease", size: 45 },
      { id: "lcn", label: "Lecanemab", type: "drug", size: 30 },
      { id: "don", label: "Donepezil", type: "drug", size: 28 },
      { id: "mem", label: "Memantine", type: "drug", size: 25 },
      { id: "dnb", label: "Donanemab", type: "drug", size: 29 },
      { id: "apoe", label: "APOE4", type: "gene", size: 22 },
      { id: "app", label: "APP Gene", type: "gene", size: 20 },
      { id: "tau", label: "Tau Protein", type: "protein", size: 26 },
      { id: "abeta", label: "Amyloid-β", type: "protein", size: 28 },
      { id: "aria", label: "ARIA (Brain Swelling)", type: "sideEffect", size: 18 },
      { id: "nausea", label: "Nausea", type: "sideEffect", size: 14 },
      { id: "cogdec", label: "27% Slower Decline", type: "outcome", size: 20 },
      { id: "plaqu", label: "Plaque Clearance", type: "outcome", size: 22 },
    ],
    knowledgeEdges: [
      { source: "alz", target: "lcn", relationship: "treated by", weight: 5 },
      { source: "alz", target: "don", relationship: "treated by", weight: 4 },
      { source: "alz", target: "mem", relationship: "treated by", weight: 4 },
      { source: "alz", target: "dnb", relationship: "treated by", weight: 5 },
      { source: "alz", target: "apoe", relationship: "risk gene", weight: 4 },
      { source: "alz", target: "app", relationship: "causative gene", weight: 3 },
      { source: "alz", target: "tau", relationship: "biomarker", weight: 4 },
      { source: "alz", target: "abeta", relationship: "biomarker", weight: 5 },
      { source: "lcn", target: "aria", relationship: "causes", weight: 4 },
      { source: "lcn", target: "plaqu", relationship: "achieves", weight: 5 },
      { source: "lcn", target: "cogdec", relationship: "achieves", weight: 5 },
      { source: "don", target: "nausea", relationship: "causes", weight: 3 },
      { source: "dnb", target: "aria", relationship: "causes", weight: 4 },
      { source: "dnb", target: "plaqu", relationship: "achieves", weight: 5 },
      { source: "abeta", target: "apoe", relationship: "interaction", weight: 4 },
    ],
    aiRecommendations: [
      "Priority: Initiate Phase 3 trial of lecanemab + tau inhibitor combination. Preclinical models show synergistic 40% greater efficacy vs monotherapy.",
      "Explore GLP-1 agonist repurposing: Semaglutide's neuroprotective effects warrant dedicated AD-specific Phase 2 trial with tau/amyloid biomarker endpoints.",
      "Launch APOE4-stratified trials: All future AD trials should include APOE4 genotype as primary stratification factor given 3.3x differential risk.",
      "Investigate gut-brain axis: Growing evidence implicates gut microbiome dysbiosis in AD neuroinflammation — probiotic intervention studies warranted.",
      "Accelerate blood-based biomarker validation: Phospho-tau 217 and GFAP plasma assays could replace invasive CSF/PET screening, dramatically increasing trial accessibility.",
    ],
  },

  // ─── COVID-19 ────────────────────────────────────────────────────────────────
  {
    id: "covid19",
    name: "COVID-19 (SARS-CoV-2)",
    category: "Infectious Disease",
    icdCode: "U07.1",
    description:
      "Coronavirus disease caused by SARS-CoV-2, a betacoronavirus that emerged in late 2019. Causes respiratory illness ranging from mild to severe acute respiratory syndrome. Long COVID affects 10–20% of patients beyond 12 weeks, causing persistent fatigue, cognitive impairment, and cardiovascular complications.",
    prevalence: "770 million confirmed cases worldwide",
    mortality: "7 million confirmed deaths (likely 15–20M excess deaths)",
    affectedPopulation: "Universal; high risk in elderly, immunocompromised, cardiovascular comorbidities",
    researchScore: 98,
    totalPapers: 395000,
    clinicalTrials: 8420,
    drugsInPipeline: 320,
    researchGrowth: "-12% YoY (post-peak)",
    keyGenes: ["ACE2", "TMPRSS2", "FURIN", "IL6", "TNF", "IFNAR1"],
    biomarkers: ["CRP", "IL-6", "D-dimer", "Ferritin", "Troponin", "LDH"],
    futureOutlook:
      "Research focus is shifting toward Long COVID mechanisms and next-generation pan-coronavirus vaccines. Oral antivirals like Paxlovid provide strong acute treatment; the challenge now is preventing viral evolution that escapes current therapeutics.",
    drugs: [
      {
        name: "Nirmatrelvir/Ritonavir (Paxlovid)",
        type: "Protease Inhibitor",
        mechanism: "Inhibits SARS-CoV-2 Mpro (3CLpro) main protease, blocking viral replication",
        efficacy: 89,
        approvalYear: 2021,
        sideEffects: ["Dysgeusia (altered taste)", "Diarrhea", "Hypertension", "Drug interactions via CYP3A4"],
        stage: "approved",
        targetGene: "ORF1a",
      },
      {
        name: "Remdesivir (Veklury)",
        type: "Nucleoside Analog",
        mechanism: "Inhibits viral RNA-dependent RNA polymerase (RdRp), terminating replication",
        efficacy: 61,
        approvalYear: 2020,
        sideEffects: ["Nausea", "Elevated transaminases", "Bradycardia", "Infusion site reactions"],
        stage: "approved",
      },
      {
        name: "Molnupiravir (Lagevrio)",
        type: "Nucleoside Analog",
        mechanism: "Induces viral error catastrophe via mutagenesis of viral RNA",
        efficacy: 48,
        approvalYear: 2021,
        sideEffects: ["Diarrhea", "Nausea", "Dizziness", "Potential mutagenicity concerns"],
        stage: "approved",
      },
      {
        name: "Dexamethasone",
        type: "Corticosteroid",
        mechanism: "Suppresses cytokine storm and hyperinflammatory immune response",
        efficacy: 65,
        approvalYear: 2020,
        sideEffects: ["Hyperglycemia", "Immunosuppression", "Adrenal suppression", "Insomnia"],
        stage: "approved",
      },
      {
        name: "Tocilizumab (Actemra)",
        type: "IL-6 Receptor Antagonist",
        mechanism: "Blocks IL-6 receptor, reducing cytokine storm in severe COVID-19",
        efficacy: 68,
        approvalYear: 2021,
        sideEffects: ["Increased infection risk", "Elevated ALT/AST", "Intestinal perforation"],
        stage: "approved",
        targetGene: "IL6R",
      },
      {
        name: "mRNA-1273.815 (Moderna)",
        type: "mRNA Vaccine (Updated)",
        mechanism: "Encodes updated XBB.1.5 spike protein to elicit neutralizing antibody response",
        efficacy: 82,
        approvalYear: 2023,
        sideEffects: ["Injection site pain", "Fatigue", "Headache", "Rare myocarditis (males <30)"],
        stage: "approved",
      },
    ],
    papers: [
      {
        id: "cov-p1",
        title: "Nirmatrelvir plus Ritonavir for COVID-19: EPIC-HR Trial",
        authors: "Hammond J, Leister-Tebbe H, Gardner A, et al.",
        journal: "New England Journal of Medicine",
        year: 2022,
        citations: 6800,
        summary:
          "EPIC-HR trial enrolled 2,246 high-risk COVID-19 patients. Paxlovid reduced hospitalization or death by 89% within 3 days of symptom onset. Viral load reduction was rapid and sustained. Rebound COVID observed in approximately 2% of treated patients.",
        entities: [
          { text: "Nirmatrelvir/Ritonavir", type: "drug" },
          { text: "COVID-19", type: "disease" },
          { text: "Dysgeusia", type: "sideEffect" },
          { text: "89% reduction in hospitalization", type: "outcome" },
        ],
        doi: "10.1056/NEJMoa2118542",
      },
      {
        id: "cov-p2",
        title: "Long COVID Pathophysiology: Viral Persistence, Autoimmunity, and Microbiome Dysbiosis",
        authors: "Davis HE, McCorkell L, Vogel JM, Topol EJ",
        journal: "Nature Reviews Microbiology",
        year: 2023,
        citations: 9200,
        summary:
          "Comprehensive review identifying four non-mutually exclusive mechanisms of Long COVID: viral RNA persistence in gut and other reservoirs, autoantibody formation, reactivation of latent herpesviruses (EBV, CMV), and gut microbiome dysbiosis. Neurological symptoms linked to elevated VEGF and reduced serotonin.",
        entities: [
          { text: "SARS-CoV-2", type: "disease" },
          { text: "Long COVID", type: "disease" },
          { text: "Serotonin", type: "protein" },
          { text: "EBV reactivation", type: "outcome" },
        ],
        doi: "10.1038/s41579-022-00846-2",
      },
    ],
    trendData: [
      { year: "2018", papers: 820, citations: 12000, trials: 40 },
      { year: "2019", papers: 940, citations: 14000, trials: 45 },
      { year: "2020", papers: 78400, citations: 1200000, trials: 2800 },
      { year: "2021", papers: 112000, citations: 2800000, trials: 4600 },
      { year: "2022", papers: 98000, citations: 3200000, trials: 3200 },
      { year: "2023", papers: 74000, citations: 2100000, trials: 1800 },
      { year: "2024", papers: 48000, citations: 1200000, trials: 980 },
    ],
    topics: [
      { id: "t1", label: "Antiviral Therapeutics", keywords: ["protease inhibitor", "RdRp", "Paxlovid", "remdesivir"], paperCount: 42000, trend: "stable", color: "#00d4ff" },
      { id: "t2", label: "Long COVID Mechanisms", keywords: ["viral persistence", "autoantibodies", "brain fog", "fatigue"], paperCount: 38000, trend: "rising", color: "#00e896" },
      { id: "t3", label: "Vaccine Efficacy & Variants", keywords: ["mRNA vaccine", "Omicron", "VE", "booster"], paperCount: 55000, trend: "declining", color: "#ff6b6b" },
      { id: "t4", label: "Cytokine Storm & ICU", keywords: ["cytokine storm", "IL-6", "tocilizumab", "mechanical ventilation"], paperCount: 29000, trend: "stable", color: "#ffd93d" },
      { id: "t5", label: "ACE2 & Host Factors", keywords: ["ACE2", "TMPRSS2", "receptor binding", "host genetics"], paperCount: 21000, trend: "declining", color: "#a78bfa" },
    ],
    gaps: [
      { drugA: "Paxlovid", drugB: "Metformin", disease: "COVID-19", gapType: "unexplored_combination", confidence: 76, description: "Metformin has shown 40% reduction in Long COVID risk in clinical studies; its combination with Paxlovid in high-risk patients is understudied.", potentialImpact: "high" },
      { drugA: "Any therapeutic", disease: "COVID-19", gapType: "population_gap", confidence: 88, description: "Pediatric COVID-19 and MIS-C treatment protocols lack robust RCT data; most trial evidence is extrapolated from adults.", potentialImpact: "high" },
      { drugA: "SSRI/Fluvoxamine", disease: "COVID-19", gapType: "mechanism_gap", confidence: 65, description: "Fluvoxamine showed early promise via sigma-1 receptor and anti-inflammatory mechanisms, but larger trials showed mixed results; mechanisms need clarification.", potentialImpact: "medium" },
    ],
    knowledgeNodes: [
      { id: "cov", label: "COVID-19", type: "disease", size: 45 },
      { id: "pax", label: "Paxlovid", type: "drug", size: 32 },
      { id: "rem", label: "Remdesivir", type: "drug", size: 28 },
      { id: "dex", label: "Dexamethasone", type: "drug", size: 26 },
      { id: "toc", label: "Tocilizumab", type: "drug", size: 24 },
      { id: "ace2", label: "ACE2", type: "gene", size: 22 },
      { id: "il6", label: "IL-6", type: "protein", size: 20 },
      { id: "spike", label: "Spike Protein", type: "protein", size: 24 },
      { id: "lcovid", label: "Long COVID", type: "disease", size: 28 },
      { id: "cytokine", label: "Cytokine Storm", type: "sideEffect", size: 20 },
      { id: "resp89", label: "89% Hosp. Reduction", type: "outcome", size: 22 },
    ],
    knowledgeEdges: [
      { source: "cov", target: "pax", relationship: "treated by", weight: 5 },
      { source: "cov", target: "rem", relationship: "treated by", weight: 4 },
      { source: "cov", target: "dex", relationship: "treated by", weight: 4 },
      { source: "cov", target: "toc", relationship: "treated by", weight: 3 },
      { source: "cov", target: "ace2", relationship: "entry receptor", weight: 5 },
      { source: "cov", target: "il6", relationship: "induces", weight: 4 },
      { source: "cov", target: "spike", relationship: "surface protein", weight: 5 },
      { source: "cov", target: "lcovid", relationship: "causes", weight: 4 },
      { source: "cov", target: "cytokine", relationship: "causes", weight: 4 },
      { source: "toc", target: "il6", relationship: "blocks", weight: 4 },
      { source: "pax", target: "resp89", relationship: "achieves", weight: 5 },
      { source: "cytokine", target: "lcovid", relationship: "contributes to", weight: 3 },
    ],
    aiRecommendations: [
      "Prioritize combination antiviral trials: Paxlovid + remdesivir combination may address different stages of viral replication; Phase 2 trial warranted.",
      "Long COVID trial network needed: Establish dedicated Phase 3 infrastructure for Long COVID interventions including low-dose naltrexone, BC007, and vagus nerve stimulation.",
      "Pan-coronavirus vaccine platform: mRNA vaccines targeting conserved coronavirus epitopes (RBD stem, fusion peptide) should be fast-tracked for pandemic preparedness.",
      "Prophylactic antiviral study in immunocompromised: High-risk populations receive suboptimal Paxlovid benefit; novel antivirals with lower drug-interaction burden urgently needed.",
    ],
  },

  // ─── PARKINSON'S ─────────────────────────────────────────────────────────────
  {
    id: "parkinsons",
    name: "Parkinson's Disease",
    category: "Neurological",
    icdCode: "G20",
    description:
      "A progressive neurodegenerative disorder characterized by loss of dopaminergic neurons in the substantia nigra. Motor symptoms include tremor, rigidity, bradykinesia, and postural instability. Non-motor symptoms include cognitive decline, depression, sleep disturbances, and autonomic dysfunction.",
    prevalence: "10 million worldwide",
    mortality: "~30,000/year secondary complications",
    affectedPopulation: "Primarily >60 years; 1–2% of population over 65",
    researchScore: 82,
    totalPapers: 89200,
    clinicalTrials: 1680,
    drugsInPipeline: 98,
    researchGrowth: "+14% YoY",
    keyGenes: ["LRRK2", "SNCA", "PARK7", "PINK1", "PRKN", "GBA"],
    biomarkers: ["Alpha-synuclein", "Dopamine metabolites", "CSF DJ-1", "NfL"],
    futureOutlook:
      "Gene therapies targeting LRRK2 and GBA mutations are entering Phase 2 trials. Alpha-synuclein immunotherapy holds promise for disease modification. Focused ultrasound is expanding as a non-invasive alternative to deep brain stimulation.",
    drugs: [
      {
        name: "Levodopa/Carbidopa",
        type: "Dopamine Precursor",
        mechanism: "Converted to dopamine in brain; carbidopa prevents peripheral conversion",
        efficacy: 85,
        approvalYear: 1970,
        sideEffects: ["Dyskinesia", "Motor fluctuations", "Nausea", "Orthostatic hypotension", "Hallucinations"],
        stage: "approved",
      },
      {
        name: "Pramipexole (Mirapex)",
        type: "Dopamine Agonist",
        mechanism: "Directly stimulates D2/D3 dopamine receptors",
        efficacy: 70,
        approvalYear: 1997,
        sideEffects: ["Somnolence", "Impulse control disorders", "Hallucinations", "Peripheral edema"],
        stage: "approved",
      },
      {
        name: "Rasagiline (Azilect)",
        type: "MAO-B Inhibitor",
        mechanism: "Selectively inhibits monoamine oxidase B, increasing dopamine levels",
        efficacy: 60,
        approvalYear: 2006,
        sideEffects: ["Headache", "Arthralgia", "Serotonin syndrome risk", "Hypertension"],
        stage: "approved",
        targetGene: "MAOB",
      },
      {
        name: "BIIB054 (Cinpanemab)",
        type: "Monoclonal Antibody",
        mechanism: "Targets aggregated alpha-synuclein to prevent Lewy body propagation",
        efficacy: 28,
        approvalYear: 0,
        sideEffects: ["Infusion reactions", "Headache", "ARIA"],
        stage: "phase2",
        targetGene: "SNCA",
      },
    ],
    papers: [
      {
        id: "park-p1",
        title: "Alpha-synuclein Immunotherapy in Parkinson's Disease: SPARK Phase 2 Trial",
        authors: "Lang AE, Siderowf A, Schapira AHV, et al.",
        journal: "Lancet Neurology",
        year: 2023,
        citations: 980,
        summary:
          "Phase 2 trial of prasinezumab, an anti-aggregated alpha-synuclein antibody, showed no significant benefit on primary endpoint but a 35% slowing of motor decline in rapidly progressing subgroup. Biomarker analysis confirmed CNS target engagement.",
        entities: [
          { text: "Prasinezumab", type: "drug" },
          { text: "Alpha-synuclein", type: "protein" },
          { text: "Parkinson's Disease", type: "disease" },
          { text: "Motor slowing 35%", type: "outcome" },
        ],
        doi: "10.1016/S1474-4422(22)00429-6",
      },
    ],
    trendData: [
      { year: "2018", papers: 9800, citations: 140000, trials: 210 },
      { year: "2019", papers: 11200, citations: 162000, trials: 250 },
      { year: "2020", papers: 12800, citations: 185000, trials: 290 },
      { year: "2021", papers: 14600, citations: 215000, trials: 340 },
      { year: "2022", papers: 16900, citations: 260000, trials: 420 },
      { year: "2023", papers: 19400, citations: 310000, trials: 510 },
      { year: "2024", papers: 22100, citations: 360000, trials: 590 },
    ],
    topics: [
      { id: "t1", label: "Alpha-synuclein Biology", keywords: ["Lewy bodies", "aggregation", "prion-like", "propagation"], paperCount: 14200, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "Dopaminergic Therapy", keywords: ["levodopa", "dopamine agonist", "dyskinesia", "motor fluctuation"], paperCount: 18400, trend: "stable", color: "#00e896" },
      { id: "t3", label: "LRRK2 & Genetics", keywords: ["LRRK2", "GBA", "genetic risk", "familial PD"], paperCount: 9200, trend: "rising", color: "#a78bfa" },
      { id: "t4", label: "Deep Brain Stimulation", keywords: ["DBS", "subthalamic nucleus", "neuromodulation", "focused ultrasound"], paperCount: 7800, trend: "stable", color: "#ffd93d" },
      { id: "t5", label: "Gut-Brain Axis in PD", keywords: ["gut microbiome", "constipation", "vagus nerve", "enteric nervous system"], paperCount: 5600, trend: "rising", color: "#f97316" },
    ],
    gaps: [
      { drugA: "GLP-1 Agonists", disease: "Parkinson's", gapType: "mechanism_gap", confidence: 78, description: "Exenatide showed significant neuroprotection in small trials but mechanism in PD remains unclear; large-scale definitive trials lacking.", potentialImpact: "high" },
      { drugA: "LRRK2 inhibitors", drugB: "Alpha-synuclein antibody", disease: "Parkinson's", gapType: "unexplored_combination", confidence: 72, description: "LRRK2 kinase inhibitors (DNL201, BIIB094) and alpha-synuclein immunotherapies have complementary mechanisms but combination has not been tested.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "pd", label: "Parkinson's Disease", type: "disease", size: 45 },
      { id: "lev", label: "Levodopa", type: "drug", size: 32 },
      { id: "pram", label: "Pramipexole", type: "drug", size: 26 },
      { id: "ras", label: "Rasagiline", type: "drug", size: 24 },
      { id: "snca", label: "Alpha-synuclein", type: "protein", size: 28 },
      { id: "lrrk2", label: "LRRK2", type: "gene", size: 22 },
      { id: "dys", label: "Dyskinesia", type: "sideEffect", size: 20 },
      { id: "halla", label: "Hallucinations", type: "sideEffect", size: 16 },
      { id: "motout", label: "Motor Improvement", type: "outcome", size: 24 },
    ],
    knowledgeEdges: [
      { source: "pd", target: "lev", relationship: "treated by", weight: 5 },
      { source: "pd", target: "pram", relationship: "treated by", weight: 4 },
      { source: "pd", target: "ras", relationship: "treated by", weight: 3 },
      { source: "pd", target: "snca", relationship: "biomarker", weight: 5 },
      { source: "pd", target: "lrrk2", relationship: "risk gene", weight: 4 },
      { source: "lev", target: "dys", relationship: "long-term causes", weight: 4 },
      { source: "lev", target: "motout", relationship: "achieves", weight: 5 },
      { source: "pram", target: "halla", relationship: "causes", weight: 3 },
      { source: "snca", target: "lrrk2", relationship: "interaction", weight: 3 },
    ],
    aiRecommendations: [
      "Initiate dedicated exenatide Phase 3 neuroprotection trial with alpha-synuclein biomarker endpoints and minimum 3-year follow-up.",
      "Accelerate GBA-targeted therapies: Ambroxol and gene therapy for GBA-PD represent high-value mechanistic targets underexplored in clinical trials.",
      "Digital biomarker integration: Smartwatch-based gait and tremor monitoring should be incorporated as secondary endpoints in all future PD trials.",
    ],
  },

  // ─── BREAST CANCER ────────────────────────────────────────────────────────────
  {
    id: "breast-cancer",
    name: "Breast Cancer",
    category: "Oncology",
    icdCode: "C50",
    description:
      "A malignancy arising from breast tissue, most commonly from ductal epithelial cells. Subtypes include HR+/HER2-, HER2+, triple-negative (TNBC), and inflammatory. Molecular profiling has transformed treatment selection, enabling targeted therapy based on receptor status, gene expression, and mutational profile.",
    prevalence: "2.3 million new cases/year worldwide",
    mortality: "685,000 deaths/year",
    affectedPopulation: "Primarily women; 12% lifetime risk; peak incidence 55–65 years",
    researchScore: 91,
    totalPapers: 218000,
    clinicalTrials: 4100,
    drugsInPipeline: 210,
    researchGrowth: "+16% YoY",
    keyGenes: ["BRCA1", "BRCA2", "HER2", "ESR1", "PIK3CA", "TP53", "CDH1"],
    biomarkers: ["ER/PR", "HER2", "Ki-67", "CA 15-3", "ctDNA", "OncotypeDX"],
    futureOutlook:
      "ADC (antibody-drug conjugate) technology is revolutionizing treatment of HER2-low and TNBC. PARP inhibitors are expanding to more BRCA mutation carriers. Immunotherapy is gaining ground in TNBC with pembrolizumab approval.",
    drugs: [
      {
        name: "Trastuzumab (Herceptin)",
        type: "Anti-HER2 Antibody",
        mechanism: "Binds HER2 receptor, blocking downstream PI3K/Akt and MAPK signaling",
        efficacy: 78,
        approvalYear: 1998,
        sideEffects: ["Cardiotoxicity", "Infusion reactions", "Diarrhea", "Fatigue"],
        stage: "approved",
        targetGene: "HER2",
      },
      {
        name: "T-DXd (Enhertu)",
        type: "Antibody-Drug Conjugate",
        mechanism: "Anti-HER2 antibody linked to topoisomerase I inhibitor DXd payload",
        efficacy: 86,
        approvalYear: 2019,
        sideEffects: ["Interstitial lung disease", "Nausea", "Fatigue", "Hair loss", "Neutropenia"],
        stage: "approved",
        targetGene: "HER2",
      },
      {
        name: "Palbociclib (Ibrance)",
        type: "CDK4/6 Inhibitor",
        mechanism: "Blocks CDK4 and CDK6, preventing cell cycle G1→S transition",
        efficacy: 72,
        approvalYear: 2015,
        sideEffects: ["Neutropenia", "Fatigue", "Nausea", "Alopecia", "Infections"],
        stage: "approved",
        targetGene: "CDK4",
      },
      {
        name: "Olaparib (Lynparza)",
        type: "PARP Inhibitor",
        mechanism: "Traps PARP on DNA damage sites, causing cell death in BRCA-deficient cells",
        efficacy: 70,
        approvalYear: 2018,
        sideEffects: ["Nausea", "Fatigue", "Anemia", "Thrombocytopenia", "MDS risk"],
        stage: "approved",
        targetGene: "BRCA1",
      },
      {
        name: "Pembrolizumab (Keytruda)",
        type: "PD-1 Checkpoint Inhibitor",
        mechanism: "Blocks PD-1/PD-L1 interaction, restoring T-cell anti-tumor immunity",
        efficacy: 65,
        approvalYear: 2021,
        sideEffects: ["Immune-related AEs", "Colitis", "Pneumonitis", "Thyroiditis", "Hepatitis"],
        stage: "approved",
        targetGene: "PDCD1",
      },
    ],
    papers: [
      {
        id: "bc-p1",
        title: "T-DXd in HER2-Low Breast Cancer: DESTINY-Breast04 Phase 3 Trial",
        authors: "Modi S, Jacot W, Yamashita T, et al.",
        journal: "New England Journal of Medicine",
        year: 2022,
        citations: 5100,
        summary:
          "DESTINY-Breast04 demonstrated T-DXd achieved 49.4% reduction in risk of disease progression or death in HER2-low breast cancer, creating an entirely new treatment category. Median PFS was 9.9 months versus 5.1 months for chemotherapy. ILD occurred in 12.1% of patients.",
        entities: [
          { text: "T-DXd (Enhertu)", type: "drug" },
          { text: "HER2-low breast cancer", type: "disease" },
          { text: "Interstitial lung disease", type: "sideEffect" },
          { text: "49% risk reduction", type: "outcome" },
        ],
        doi: "10.1056/NEJMoa2203690",
      },
    ],
    trendData: [
      { year: "2018", papers: 24200, citations: 420000, trials: 580 },
      { year: "2019", papers: 27800, citations: 490000, trials: 640 },
      { year: "2020", papers: 31200, citations: 560000, trials: 700 },
      { year: "2021", papers: 36400, citations: 650000, trials: 820 },
      { year: "2022", papers: 42100, citations: 760000, trials: 960 },
      { year: "2023", papers: 47800, citations: 870000, trials: 1100 },
      { year: "2024", papers: 53200, citations: 980000, trials: 1240 },
    ],
    topics: [
      { id: "t1", label: "HER2-Targeted ADCs", keywords: ["T-DXd", "ADC", "HER2-low", "antibody-drug conjugate"], paperCount: 28000, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "CDK4/6 Inhibition", keywords: ["palbociclib", "ribociclib", "CDK4/6", "HR+ breast cancer"], paperCount: 22000, trend: "stable", color: "#00e896" },
      { id: "t3", label: "BRCA/PARP Pathway", keywords: ["BRCA1/2", "PARP inhibitor", "HRD", "olaparib"], paperCount: 16400, trend: "rising", color: "#a78bfa" },
      { id: "t4", label: "TNBC Immunotherapy", keywords: ["pembrolizumab", "PD-L1", "TNBC", "neoadjuvant"], paperCount: 14200, trend: "rising", color: "#ffd93d" },
      { id: "t5", label: "Liquid Biopsy & ctDNA", keywords: ["ctDNA", "ESR1 mutation", "liquid biopsy", "minimal residual disease"], paperCount: 11800, trend: "rising", color: "#f97316" },
    ],
    gaps: [
      { drugA: "T-DXd", drugB: "CDK4/6 inhibitor", disease: "Breast Cancer", gapType: "unexplored_combination", confidence: 80, description: "No completed Phase 3 trial evaluating T-DXd plus CDK4/6 inhibitors in HR+/HER2-low disease despite strong mechanistic rationale.", potentialImpact: "high" },
      { drugA: "PARP inhibitors", disease: "Breast Cancer", gapType: "population_gap", confidence: 82, description: "PARP inhibitor efficacy in non-BRCA HRD-positive breast cancer is understudied; only BRCA-mutated patients currently receive standard benefit.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "bc", label: "Breast Cancer", type: "disease", size: 45 },
      { id: "tdxd", label: "T-DXd (Enhertu)", type: "drug", size: 32 },
      { id: "hercp", label: "Trastuzumab", type: "drug", size: 28 },
      { id: "palbo", label: "Palbociclib", type: "drug", size: 26 },
      { id: "ola", label: "Olaparib", type: "drug", size: 24 },
      { id: "her2", label: "HER2", type: "gene", size: 26 },
      { id: "brca1", label: "BRCA1/2", type: "gene", size: 22 },
      { id: "cdk4", label: "CDK4/6", type: "protein", size: 20 },
      { id: "ild", label: "Interstitial Lung Disease", type: "sideEffect", size: 18 },
      { id: "neut", label: "Neutropenia", type: "sideEffect", size: 16 },
      { id: "pfs49", label: "49% Risk Reduction", type: "outcome", size: 22 },
    ],
    knowledgeEdges: [
      { source: "bc", target: "tdxd", relationship: "treated by", weight: 5 },
      { source: "bc", target: "hercp", relationship: "treated by", weight: 5 },
      { source: "bc", target: "palbo", relationship: "treated by", weight: 4 },
      { source: "bc", target: "ola", relationship: "treated by", weight: 4 },
      { source: "bc", target: "her2", relationship: "oncogene", weight: 5 },
      { source: "bc", target: "brca1", relationship: "risk gene", weight: 5 },
      { source: "bc", target: "cdk4", relationship: "pathway", weight: 3 },
      { source: "tdxd", target: "ild", relationship: "causes", weight: 4 },
      { source: "tdxd", target: "pfs49", relationship: "achieves", weight: 5 },
      { source: "palbo", target: "neut", relationship: "causes", weight: 4 },
      { source: "hercp", target: "her2", relationship: "targets", weight: 5 },
      { source: "ola", target: "brca1", relationship: "exploits deficiency", weight: 5 },
    ],
    aiRecommendations: [
      "Expand T-DXd indication to HER2-ultralow: Emerging data suggests patients with IHC 0/low may benefit; biomarker-directed Phase 2 warranted.",
      "Combination CDK4/6 + PARP inhibition in HRD+: HR-positive tumors with homologous recombination deficiency may respond to this dual targeting strategy.",
      "Accelerate ctDNA-guided treatment escalation: ESR1 mutation detected via liquid biopsy should trigger early treatment switch before clinical progression.",
    ],
  },

  // ─── TYPE 2 DIABETES ─────────────────────────────────────────────────────────
  {
    id: "diabetes-t2",
    name: "Type 2 Diabetes Mellitus",
    category: "Metabolic",
    icdCode: "E11",
    description:
      "A chronic metabolic disorder characterized by insulin resistance, progressive beta-cell dysfunction, and chronic hyperglycemia. Leads to microvascular (retinopathy, nephropathy, neuropathy) and macrovascular (cardiovascular disease, stroke) complications. Strongly associated with obesity, sedentary lifestyle, and genetic predisposition.",
    prevalence: "537 million worldwide (10.5% of adults)",
    mortality: "1.5 million direct deaths/year",
    affectedPopulation: "Adults; highest rates in Middle East, Pacific Islands, Southeast Asia",
    researchScore: 89,
    totalPapers: 286000,
    clinicalTrials: 5200,
    drugsInPipeline: 175,
    researchGrowth: "+11% YoY",
    keyGenes: ["TCF7L2", "KCNJ11", "PPARG", "FTO", "SLC30A8", "CDKAL1"],
    biomarkers: ["HbA1c", "Fasting glucose", "HOMA-IR", "C-peptide", "eGFR"],
    futureOutlook:
      "GLP-1/GIP dual agonists like tirzepatide are transforming diabetes-obesity treatment. SGLT2 inhibitors have demonstrated cardiovascular and renal protection beyond glycemic control. Closed-loop insulin delivery ('artificial pancreas') is becoming clinical reality.",
    drugs: [
      {
        name: "Semaglutide (Ozempic/Wegovy)",
        type: "GLP-1 Receptor Agonist",
        mechanism: "Mimics GLP-1, stimulating insulin secretion, suppressing glucagon, reducing appetite",
        efficacy: 88,
        approvalYear: 2017,
        sideEffects: ["Nausea", "Vomiting", "Diarrhea", "Pancreatitis (rare)", "Gallbladder disease"],
        stage: "approved",
        targetGene: "GLP1R",
      },
      {
        name: "Tirzepatide (Mounjaro)",
        type: "GLP-1/GIP Dual Agonist",
        mechanism: "Activates both GLP-1 and GIP receptors synergistically",
        efficacy: 94,
        approvalYear: 2022,
        sideEffects: ["Nausea", "Diarrhea", "Vomiting", "Constipation", "Decreased appetite"],
        stage: "approved",
        targetGene: "GLP1R",
      },
      {
        name: "Empagliflozin (Jardiance)",
        type: "SGLT2 Inhibitor",
        mechanism: "Inhibits SGLT2 in proximal tubule, causing urinary glucose excretion",
        efficacy: 78,
        approvalYear: 2014,
        sideEffects: ["Urinary tract infections", "Genital mycotic infections", "DKA (rare)", "Volume depletion"],
        stage: "approved",
        targetGene: "SLC5A2",
      },
      {
        name: "Metformin",
        type: "Biguanide",
        mechanism: "Inhibits hepatic gluconeogenesis via AMPK activation; reduces insulin resistance",
        efficacy: 65,
        approvalYear: 1994,
        sideEffects: ["GI upset", "Lactic acidosis (rare)", "B12 deficiency", "Metallic taste"],
        stage: "approved",
        targetGene: "SLC22A1",
      },
    ],
    papers: [
      {
        id: "dm-p1",
        title: "Tirzepatide versus Semaglutide in Type 2 Diabetes: SURPASS-2 Head-to-Head Trial",
        authors: "Frías JP, Davies MJ, Rosenstock J, et al.",
        journal: "New England Journal of Medicine",
        year: 2021,
        citations: 4200,
        summary:
          "SURPASS-2 showed tirzepatide 15mg reduced HbA1c by 2.46% vs 2.20% for semaglutide 1mg at 40 weeks. Body weight reduction was 13.1kg vs 6.7kg. Tirzepatide achieved normoglycemia (HbA1c <5.7%) in 27–46% of patients versus 19% for semaglutide.",
        entities: [
          { text: "Tirzepatide", type: "drug" },
          { text: "Semaglutide", type: "drug" },
          { text: "Type 2 Diabetes", type: "disease" },
          { text: "HbA1c -2.46%", type: "outcome" },
          { text: "Nausea", type: "sideEffect" },
        ],
        doi: "10.1056/NEJMoa2107519",
      },
    ],
    trendData: [
      { year: "2018", papers: 32000, citations: 580000, trials: 740 },
      { year: "2019", papers: 36800, citations: 660000, trials: 820 },
      { year: "2020", papers: 40200, citations: 720000, trials: 880 },
      { year: "2021", papers: 46800, citations: 840000, trials: 980 },
      { year: "2022", papers: 52400, citations: 940000, trials: 1080 },
      { year: "2023", papers: 58600, citations: 1060000, trials: 1180 },
      { year: "2024", papers: 64200, citations: 1160000, trials: 1280 },
    ],
    topics: [
      { id: "t1", label: "GLP-1/GIP Agonists", keywords: ["semaglutide", "tirzepatide", "GLP-1RA", "incretin"], paperCount: 38000, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "SGLT2 Cardiovascular Benefits", keywords: ["empagliflozin", "SGLT2i", "HFrEF", "renal protection"], paperCount: 28000, trend: "rising", color: "#00e896" },
      { id: "t3", label: "Insulin Therapy", keywords: ["basal insulin", "closed-loop", "CGM", "insulin pump"], paperCount: 24000, trend: "stable", color: "#a78bfa" },
      { id: "t4", label: "Beta Cell Preservation", keywords: ["beta cell", "islet transplant", "stem cell", "pancreas"], paperCount: 16000, trend: "rising", color: "#ffd93d" },
    ],
    gaps: [
      { drugA: "Tirzepatide", drugB: "SGLT2 inhibitor", disease: "Type 2 Diabetes", gapType: "unexplored_combination", confidence: 86, description: "GLP-1/GIP + SGLT2 combination provides complementary mechanisms (appetite/glycemia + glucose excretion/cardioprotection) but dedicated outcome trial is missing.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "dm2", label: "Type 2 Diabetes", type: "disease", size: 45 },
      { id: "tirz", label: "Tirzepatide", type: "drug", size: 32 },
      { id: "sema", label: "Semaglutide", type: "drug", size: 30 },
      { id: "empa", label: "Empagliflozin", type: "drug", size: 28 },
      { id: "metf", label: "Metformin", type: "drug", size: 26 },
      { id: "glp1r", label: "GLP1R", type: "gene", size: 22 },
      { id: "sglt2", label: "SLC5A2 (SGLT2)", type: "gene", size: 20 },
      { id: "nausv", label: "Nausea/Vomiting", type: "sideEffect", size: 18 },
      { id: "uti", label: "UTI/Genital Infections", type: "sideEffect", size: 16 },
      { id: "hba1c", label: "HbA1c -2.46%", type: "outcome", size: 22 },
      { id: "wloss", label: "Weight Loss 13kg", type: "outcome", size: 24 },
    ],
    knowledgeEdges: [
      { source: "dm2", target: "tirz", relationship: "treated by", weight: 5 },
      { source: "dm2", target: "sema", relationship: "treated by", weight: 5 },
      { source: "dm2", target: "empa", relationship: "treated by", weight: 4 },
      { source: "dm2", target: "metf", relationship: "treated by", weight: 4 },
      { source: "tirz", target: "glp1r", relationship: "targets", weight: 5 },
      { source: "empa", target: "sglt2", relationship: "inhibits", weight: 5 },
      { source: "tirz", target: "nausv", relationship: "causes", weight: 3 },
      { source: "empa", target: "uti", relationship: "causes", weight: 3 },
      { source: "tirz", target: "hba1c", relationship: "achieves", weight: 5 },
      { source: "tirz", target: "wloss", relationship: "achieves", weight: 5 },
    ],
    aiRecommendations: [
      "Accelerate GLP-1 + SGLT2 combination outcome trial: SELECT extension data suggests cardiovascular benefit stacks; definitive MACE trial needed.",
      "Explore tirzepatide in Alzheimer's prevention: Metabolic overlap between T2DM and AD (type 3 diabetes hypothesis) warrants biomarker-driven trial.",
      "Advance artificial pancreas research: Closed-loop systems combining CGM + automated insulin delivery reduce HbA1c with less hypoglycemia; standardization needed.",
    ],
  },

  // ─── LUNG CANCER ─────────────────────────────────────────────────────────────
  {
    id: "lung-cancer",
    name: "Lung Cancer",
    category: "Oncology",
    icdCode: "C34",
    description:
      "The leading cause of cancer death worldwide, with non-small cell lung cancer (NSCLC) representing 85% of cases. Molecular subtypes include EGFR-mutant, ALK-rearranged, ROS1-rearranged, KRAS G12C-mutant, and PD-L1-expressing tumors. Targeted therapies have transformed survival in driver-mutation positive disease.",
    prevalence: "2.2 million new cases/year",
    mortality: "1.8 million deaths/year",
    affectedPopulation: "Smokers (85%), never-smokers (15%); average age 70",
    researchScore: 93,
    totalPapers: 198000,
    clinicalTrials: 3800,
    drugsInPipeline: 280,
    researchGrowth: "+21% YoY",
    keyGenes: ["EGFR", "KRAS", "ALK", "ROS1", "BRAF", "MET", "RET", "NTRK"],
    biomarkers: ["PD-L1 TPS", "TMB", "EGFR mutation", "ALK fusion", "ctDNA"],
    futureOutlook:
      "KRAS G12C inhibitors have cracked one of oncology's hardest targets. Bispecific antibodies and next-generation immunotherapy combinations are showing remarkable results. Liquid biopsy-guided therapy selection is becoming standard.",
    drugs: [
      {
        name: "Osimertinib (Tagrisso)",
        type: "EGFR TKI (3rd Gen)",
        mechanism: "Irreversibly inhibits EGFR including T790M resistance mutation",
        efficacy: 84,
        approvalYear: 2015,
        sideEffects: ["Rash", "Diarrhea", "ILD", "QTc prolongation", "Keratitis"],
        stage: "approved",
        targetGene: "EGFR",
      },
      {
        name: "Pembrolizumab (Keytruda)",
        type: "PD-1 Inhibitor",
        mechanism: "Blocks PD-1 checkpoint, restoring T-cell anti-tumor activity",
        efficacy: 72,
        approvalYear: 2016,
        sideEffects: ["Immune-related AEs", "Pneumonitis", "Colitis", "Endocrinopathy"],
        stage: "approved",
        targetGene: "PDCD1",
      },
      {
        name: "Sotorasib (Lumakras)",
        type: "KRAS G12C Inhibitor",
        mechanism: "Covalently locks KRAS G12C in inactive GDP-bound state",
        efficacy: 58,
        approvalYear: 2021,
        sideEffects: ["Diarrhea", "Nausea", "Fatigue", "Hepatotoxicity"],
        stage: "approved",
        targetGene: "KRAS",
      },
    ],
    papers: [
      {
        id: "lc-p1",
        title: "Osimertinib in Untreated EGFR-Mutated Advanced NSCLC: FLAURA Trial",
        authors: "Soria JC, Ohe Y, Vansteenkiste J, et al.",
        journal: "New England Journal of Medicine",
        year: 2018,
        citations: 8900,
        summary:
          "FLAURA trial demonstrated osimertinib significantly improved PFS (18.9 months vs 10.2 months) compared to first-generation EGFR TKIs in EGFR-mutated NSCLC. CNS response rate was 91%. OS benefit was 38.6 months vs 31.8 months.",
        entities: [
          { text: "Osimertinib", type: "drug" },
          { text: "EGFR mutation", type: "gene" },
          { text: "NSCLC", type: "disease" },
          { text: "PFS 18.9 months", type: "outcome" },
        ],
        doi: "10.1056/NEJMoa1713137",
      },
    ],
    trendData: [
      { year: "2018", papers: 20200, citations: 420000, trials: 520 },
      { year: "2019", papers: 23800, citations: 490000, trials: 600 },
      { year: "2020", papers: 28400, citations: 580000, trials: 680 },
      { year: "2021", papers: 34600, citations: 700000, trials: 790 },
      { year: "2022", papers: 42100, citations: 860000, trials: 920 },
      { year: "2023", papers: 49800, citations: 1020000, trials: 1060 },
      { year: "2024", papers: 56200, citations: 1160000, trials: 1180 },
    ],
    topics: [
      { id: "t1", label: "EGFR-Targeted Therapy", keywords: ["osimertinib", "EGFR TKI", "T790M", "exon 19/21"], paperCount: 42000, trend: "stable", color: "#00d4ff" },
      { id: "t2", label: "Immunotherapy Combinations", keywords: ["pembrolizumab", "PD-L1", "chemo-IO", "bispecific"], paperCount: 38000, trend: "rising", color: "#00e896" },
      { id: "t3", label: "KRAS Targeting", keywords: ["KRAS G12C", "sotorasib", "adagrasib", "SHP2"], paperCount: 18000, trend: "rising", color: "#a78bfa" },
      { id: "t4", label: "Liquid Biopsy", keywords: ["ctDNA", "cfDNA", "liquid biopsy", "MRD"], paperCount: 14000, trend: "rising", color: "#ffd93d" },
    ],
    gaps: [
      { drugA: "KRAS G12C inhibitor", drugB: "PD-1 inhibitor", disease: "Lung Cancer", gapType: "unexplored_combination", confidence: 78, description: "KRAS G12C inhibition may upregulate PD-L1, suggesting combination with checkpoint inhibitor, but toxicity concerns have slowed trials.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "lc", label: "Lung Cancer (NSCLC)", type: "disease", size: 45 },
      { id: "osim", label: "Osimertinib", type: "drug", size: 30 },
      { id: "pemb", label: "Pembrolizumab", type: "drug", size: 28 },
      { id: "soto", label: "Sotorasib", type: "drug", size: 24 },
      { id: "egfr", label: "EGFR", type: "gene", size: 26 },
      { id: "kras", label: "KRAS G12C", type: "gene", size: 22 },
      { id: "pdl1", label: "PD-L1", type: "protein", size: 22 },
      { id: "pneu", label: "Pneumonitis", type: "sideEffect", size: 18 },
      { id: "pfs19", label: "PFS 18.9 months", type: "outcome", size: 22 },
    ],
    knowledgeEdges: [
      { source: "lc", target: "osim", relationship: "treated by", weight: 5 },
      { source: "lc", target: "pemb", relationship: "treated by", weight: 4 },
      { source: "lc", target: "soto", relationship: "treated by", weight: 4 },
      { source: "lc", target: "egfr", relationship: "driver mutation", weight: 5 },
      { source: "lc", target: "kras", relationship: "driver mutation", weight: 4 },
      { source: "lc", target: "pdl1", relationship: "biomarker", weight: 4 },
      { source: "osim", target: "egfr", relationship: "inhibits", weight: 5 },
      { source: "pemb", target: "pdl1", relationship: "blocks", weight: 5 },
      { source: "soto", target: "kras", relationship: "inhibits", weight: 5 },
      { source: "pemb", target: "pneu", relationship: "causes", weight: 3 },
      { source: "osim", target: "pfs19", relationship: "achieves", weight: 5 },
    ],
    aiRecommendations: [
      "ADAGIO trial needed: Adagrasib (next-gen KRAS G12C) + SHP2 inhibitor combination has strong preclinical data preventing adaptive resistance.",
      "Accelerate ctDNA MRD monitoring: Post-surgery ctDNA clearance predicts recurrence earlier than CT scans; validate as regulatory endpoint.",
      "Investigate osimertinib in stage III NSCLC: LAURA trial showed benefit; extend to earlier-stage unresectable disease.",
    ],
  },

  // ─── HIV/AIDS ─────────────────────────────────────────────────────────────────
  {
    id: "hiv-aids",
    name: "HIV/AIDS",
    category: "Infectious Disease",
    icdCode: "B20",
    description:
      "HIV is a lentivirus that attacks CD4+ T cells, progressively destroying the immune system. Untreated infection leads to AIDS. Modern antiretroviral therapy (ART) suppresses viral replication to undetectable levels, allowing near-normal lifespan. Long-acting injectable ART and broadly neutralizing antibodies are transforming treatment paradigms.",
    prevalence: "39 million people living with HIV",
    mortality: "630,000 AIDS-related deaths/year",
    affectedPopulation: "Sub-Saharan Africa (25.6M), MSM, PWID, sex workers globally",
    researchScore: 85,
    totalPapers: 312000,
    clinicalTrials: 2800,
    drugsInPipeline: 120,
    researchGrowth: "+9% YoY",
    keyGenes: ["CCR5", "CXCR4", "HLA-B*57:01", "TRIM5α", "APOBEC3G"],
    biomarkers: ["CD4 count", "Viral load", "HIV-1 RNA", "Integrase resistance"],
    futureOutlook:
      "Long-acting injectables (cabotegravir/rilpivirine q8 weeks) are achieving clinical cure-like outcomes. HIV cure research via 'shock and kill' and gene editing (CRISPR-Cas9) is advancing. mRNA vaccine technology developed for COVID-19 is being applied to HIV.",
    drugs: [
      {
        name: "Bictegravir/FTC/TAF (Biktarvy)",
        type: "Integrase Inhibitor + NRTI Combination",
        mechanism: "Bictegravir blocks HIV integrase; FTC/TAF block reverse transcriptase",
        efficacy: 94,
        approvalYear: 2018,
        sideEffects: ["Headache", "Diarrhea", "Nausea", "Weight gain", "Insomnia"],
        stage: "approved",
        targetGene: "HIV-1 IN",
      },
      {
        name: "Lenacapavir (Sunlenca)",
        type: "Capsid Inhibitor",
        mechanism: "Inhibits HIV capsid protein at multiple stages of viral lifecycle",
        efficacy: 90,
        approvalYear: 2022,
        sideEffects: ["Injection site reactions", "Nausea", "Fatigue"],
        stage: "approved",
        targetGene: "HIV-1 CA",
      },
      {
        name: "Cabotegravir/Rilpivirine LA (Cabenuva)",
        type: "Long-Acting Injectable ART",
        mechanism: "Monthly/bimonthly injection of integrase inhibitor + NNRTI combination",
        efficacy: 92,
        approvalYear: 2021,
        sideEffects: ["Injection site reactions", "Headache", "Fever"],
        stage: "approved",
      },
    ],
    papers: [
      {
        id: "hiv-p1",
        title: "Lenacapavir for Prevention of HIV: HPTN 083 and PURPOSE 1 Trials",
        authors: "Landovitz RJ, Donnell D, Marzinke MA, et al.",
        journal: "New England Journal of Medicine",
        year: 2024,
        citations: 2100,
        summary:
          "PURPOSE 1 trial demonstrated lenacapavir (twice-yearly injection) provided 100% protection against HIV infection in cisgender women in Africa compared to background incidence, versus 99.9% for cabotegravir. No new HIV infections occurred in lenacapavir arm in 5338 participants.",
        entities: [
          { text: "Lenacapavir", type: "drug" },
          { text: "HIV", type: "disease" },
          { text: "100% protection", type: "outcome" },
        ],
        doi: "10.1056/NEJMoa2407005",
      },
    ],
    trendData: [
      { year: "2018", papers: 38000, citations: 620000, trials: 420 },
      { year: "2019", papers: 40200, citations: 660000, trials: 440 },
      { year: "2020", papers: 42800, citations: 700000, trials: 460 },
      { year: "2021", papers: 44600, citations: 740000, trials: 490 },
      { year: "2022", papers: 46200, citations: 770000, trials: 520 },
      { year: "2023", papers: 47800, citations: 800000, trials: 550 },
      { year: "2024", papers: 49200, citations: 830000, trials: 570 },
    ],
    topics: [
      { id: "t1", label: "Long-Acting ART", keywords: ["lenacapavir", "cabotegravir", "long-acting", "injectable"], paperCount: 18000, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "HIV Cure Research", keywords: ["latent reservoir", "shock and kill", "CRISPR", "broadly neutralizing Ab"], paperCount: 22000, trend: "rising", color: "#00e896" },
      { id: "t3", label: "Prevention & PrEP", keywords: ["PrEP", "tenofovir", "prevention", "ring"], paperCount: 28000, trend: "stable", color: "#a78bfa" },
      { id: "t4", label: "HIV & Aging", keywords: ["comorbidities", "frailty", "cardiovascular HIV", "neurocognitive"], paperCount: 14000, trend: "rising", color: "#ffd93d" },
    ],
    gaps: [
      { drugA: "Lenacapavir", disease: "HIV/AIDS", gapType: "population_gap", confidence: 85, description: "PURPOSE 1 and 2 trials focused on Africa; lenacapavir PrEP efficacy in PWID and transgender populations remains unstudied.", potentialImpact: "high" },
      { drugA: "CRISPR gene therapy", disease: "HIV/AIDS", gapType: "mechanism_gap", confidence: 68, description: "EBT-101 CRISPR excision shows proof of concept but deep latent reservoir clearance in adipose tissue and CNS remains uncharacterized.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "hiv", label: "HIV/AIDS", type: "disease", size: 45 },
      { id: "bikt", label: "Biktarvy", type: "drug", size: 30 },
      { id: "lena", label: "Lenacapavir", type: "drug", size: 30 },
      { id: "cabo", label: "Cabotegravir LA", type: "drug", size: 26 },
      { id: "ccr5", label: "CCR5", type: "gene", size: 22 },
      { id: "cd4", label: "CD4+ T cells", type: "protein", size: 24 },
      { id: "isrit", label: "Injection Site Rxn", type: "sideEffect", size: 16 },
      { id: "hiv100", label: "100% Prevention", type: "outcome", size: 26 },
    ],
    knowledgeEdges: [
      { source: "hiv", target: "bikt", relationship: "treated by", weight: 5 },
      { source: "hiv", target: "lena", relationship: "treated by", weight: 5 },
      { source: "hiv", target: "cabo", relationship: "treated by", weight: 4 },
      { source: "hiv", target: "ccr5", relationship: "entry receptor", weight: 4 },
      { source: "hiv", target: "cd4", relationship: "infects", weight: 5 },
      { source: "lena", target: "isrit", relationship: "causes", weight: 3 },
      { source: "lena", target: "hiv100", relationship: "achieves", weight: 5 },
      { source: "cabo", target: "isrit", relationship: "causes", weight: 3 },
    ],
    aiRecommendations: [
      "Universal lenacapavir PrEP rollout: 100% HIV prevention efficacy in PURPOSE 1 warrants immediate global scale-up; pricing negotiations with Gilead are critical.",
      "Accelerate cure research: Combination latency reversal agent + broadly neutralizing antibody trials should advance; SB-728 CRISPR targeting CCR5 promising.",
      "HIV-aging comorbidity trials: Specifically study cardiovascular and neurocognitive outcomes in virally suppressed patients over 55 to guide ART selection.",
    ],
  },

  // ─── MALARIA ─────────────────────────────────────────────────────────────────
  {
    id: "malaria",
    name: "Malaria",
    category: "Infectious Disease (Parasitic)",
    icdCode: "B50",
    description:
      "Caused by Plasmodium parasites transmitted by Anopheles mosquitoes. P. falciparum causes the most severe disease including cerebral malaria. P. vivax, P. malariae, P. ovale, and P. knowlesi cause milder but significant disease. Drug resistance is a growing global health threat.",
    prevalence: "249 million cases/year",
    mortality: "608,000 deaths/year (76% children under 5)",
    affectedPopulation: "Sub-Saharan Africa, Southeast Asia, South America; children under 5 most vulnerable",
    researchScore: 78,
    totalPapers: 76000,
    clinicalTrials: 980,
    drugsInPipeline: 62,
    researchGrowth: "+12% YoY",
    keyGenes: ["HBB (sickle cell)", "G6PD", "DARC", "Plasmodium PfCRT", "PfKelch13"],
    biomarkers: ["RDT antigen", "Parasitemia %", "Hemoglobin", "PfHRP2"],
    futureOutlook:
      "The RTS,S/AS01E vaccine and the newer R21/Matrix-M vaccine mark a historic milestone in malaria prevention. Triple artemisinin-based combination therapies are being developed to combat emerging artemisinin resistance in Southeast Asia.",
    drugs: [
      {
        name: "Artemether-Lumefantrine (Coartem)",
        type: "Artemisinin-Based Combination Therapy",
        mechanism: "Artemether: generates toxic free radicals in parasite. Lumefantrine: inhibits hemozoin formation",
        efficacy: 92,
        approvalYear: 1999,
        sideEffects: ["Headache", "Dizziness", "Nausea", "QTc prolongation", "Anorexia"],
        stage: "approved",
      },
      {
        name: "R21/Matrix-M Vaccine",
        type: "Subunit Vaccine",
        mechanism: "Targets PfCSP circumsporozoite protein with potent adjuvant Matrix-M",
        efficacy: 77,
        approvalYear: 2023,
        sideEffects: ["Injection site reactions", "Fever", "Fatigue"],
        stage: "approved",
        targetGene: "PfCSP",
      },
      {
        name: "Tafenoquine (Krintafel)",
        type: "8-Aminoquinoline",
        mechanism: "Eliminates Plasmodium vivax hypnozoites (dormant liver stage), preventing relapse",
        efficacy: 70,
        approvalYear: 2018,
        sideEffects: ["Hemolytic anemia (G6PD deficient)", "Nausea", "Vomiting", "Methemoglobinemia"],
        stage: "approved",
        targetGene: "G6PD",
      },
    ],
    papers: [
      {
        id: "mal-p1",
        title: "Efficacy and Safety of R21/Matrix-M Malaria Vaccine in African Children",
        authors: "Datoo MS, Natama HM, Somé A, et al.",
        journal: "Lancet",
        year: 2022,
        citations: 1800,
        summary:
          "Phase 2b trial of R21/Matrix-M showed 77% vaccine efficacy in 5–17 month-old children in Burkina Faso over 12 months follow-up. Efficacy was sustained at 71% over 24 months with booster dose. Favorable safety profile with no serious vaccine-related adverse events.",
        entities: [
          { text: "R21/Matrix-M", type: "drug" },
          { text: "Malaria", type: "disease" },
          { text: "77% efficacy", type: "outcome" },
          { text: "Fever", type: "sideEffect" },
        ],
        doi: "10.1016/S0140-6736(22)00597-4",
      },
    ],
    trendData: [
      { year: "2018", papers: 8200, citations: 140000, trials: 120 },
      { year: "2019", papers: 8900, citations: 155000, trials: 132 },
      { year: "2020", papers: 9400, citations: 165000, trials: 142 },
      { year: "2021", papers: 10200, citations: 182000, trials: 158 },
      { year: "2022", papers: 11400, citations: 205000, trials: 176 },
      { year: "2023", papers: 12800, citations: 230000, trials: 195 },
      { year: "2024", papers: 14200, citations: 255000, trials: 215 },
    ],
    topics: [
      { id: "t1", label: "Vaccine Development", keywords: ["RTS,S", "R21", "circumsporozoite", "adjuvant"], paperCount: 12000, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "Artemisinin Resistance", keywords: ["PfKelch13", "partial resistance", "ACT failure", "SE Asia"], paperCount: 9800, trend: "rising", color: "#ff6b6b" },
      { id: "t3", label: "Transmission Blocking", keywords: ["gametocyte", "mosquito stage", "transmission blocking vaccine"], paperCount: 6400, trend: "rising", color: "#00e896" },
      { id: "t4", label: "Liver Stage Biology", keywords: ["hypnozoite", "sporozoite", "tafenoquine", "radical cure"], paperCount: 7200, trend: "stable", color: "#a78bfa" },
    ],
    gaps: [
      { drugA: "R21 vaccine", drugB: "Monoclonal antibody", disease: "Malaria", gapType: "unexplored_combination", confidence: 74, description: "Combination of R21 vaccination with anti-PfCSP monoclonal antibodies (CIS43, L9LS) not yet evaluated for additive/synergistic protection.", potentialImpact: "high" },
      { drugA: "Any artemisinin-based therapy", disease: "Malaria", gapType: "population_gap", confidence: 88, description: "Pregnant women and infants under 5kg are excluded from most clinical trials creating major evidence gaps for the highest-risk populations.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "mal", label: "Malaria", type: "disease", size: 45 },
      { id: "al", label: "Artemether-Lumefantrine", type: "drug", size: 30 },
      { id: "r21", label: "R21/Matrix-M Vaccine", type: "drug", size: 28 },
      { id: "taf", label: "Tafenoquine", type: "drug", size: 22 },
      { id: "pfk13", label: "PfKelch13", type: "gene", size: 20 },
      { id: "g6pd", label: "G6PD", type: "gene", size: 18 },
      { id: "pfcsp", label: "PfCSP Antigen", type: "protein", size: 22 },
      { id: "hema", label: "Hemolytic Anemia", type: "sideEffect", size: 16 },
      { id: "eff77", label: "77% Vaccine Efficacy", type: "outcome", size: 22 },
    ],
    knowledgeEdges: [
      { source: "mal", target: "al", relationship: "treated by", weight: 5 },
      { source: "mal", target: "r21", relationship: "prevented by", weight: 5 },
      { source: "mal", target: "taf", relationship: "treated by", weight: 3 },
      { source: "mal", target: "pfk13", relationship: "resistance gene", weight: 4 },
      { source: "mal", target: "pfcsp", relationship: "surface antigen", weight: 5 },
      { source: "taf", target: "g6pd", relationship: "contraindicated without", weight: 4 },
      { source: "taf", target: "hema", relationship: "causes in G6PD-", weight: 4 },
      { source: "r21", target: "pfcsp", relationship: "targets", weight: 5 },
      { source: "r21", target: "eff77", relationship: "achieves", weight: 5 },
    ],
    aiRecommendations: [
      "Triple ACT development: Combining artemisinin + lumefantrine + amodiaquine or piperaquine may prevent PfKelch13 resistance spread from Southeast Asia to Africa.",
      "Anti-PfCSP monoclonal antibodies for seasonal chemoprevention: L9LS long-acting mAb could supplement R21 vaccine in high-transmission seasons.",
      "Accelerate liver-stage models: Better in vitro hypnozoite models needed to screen novel P. vivax radical cure candidates beyond tafenoquine.",
    ],
  },

  // ─── MULTIPLE SCLEROSIS ──────────────────────────────────────────────────────
  {
    id: "multiple-sclerosis",
    name: "Multiple Sclerosis",
    category: "Neurological / Autoimmune",
    icdCode: "G35",
    description:
      "An inflammatory demyelinating disease of the central nervous system in which autoreactive T and B cells attack myelin sheaths. Subtypes include relapsing-remitting (RRMS), secondary progressive (SPMS), and primary progressive (PPMS). High-efficacy therapies have dramatically changed the treatment landscape.",
    prevalence: "2.8 million worldwide",
    mortality: "Reduced life expectancy ~7 years",
    affectedPopulation: "Young adults 20–40 years; female:male ratio 3:1; Northern latitudes",
    researchScore: 80,
    totalPapers: 94000,
    clinicalTrials: 1520,
    drugsInPipeline: 88,
    researchGrowth: "+13% YoY",
    keyGenes: ["HLA-DRB1*15:01", "IL7R", "CD58", "IRF8", "STAT3"],
    biomarkers: ["NfL", "GFAP", "OCBs in CSF", "Lesion burden MRI"],
    futureOutlook:
      "Anti-CD20 therapies (ocrelizumab, ofatumumab) are now standard for PPMS. Remyelination strategies via Opicinumab and BTK inhibitors show promise. Epstein-Barr virus has been strongly linked as a necessary trigger for MS, opening vaccine prevention strategies.",
    drugs: [
      {
        name: "Ocrelizumab (Ocrevus)",
        type: "Anti-CD20 Monoclonal Antibody",
        mechanism: "Depletes CD20+ B cells, reducing neuroinflammation",
        efficacy: 82,
        approvalYear: 2017,
        sideEffects: ["Infusion reactions", "Infections", "PML risk", "Herpes reactivation"],
        stage: "approved",
        targetGene: "MS4A1",
      },
      {
        name: "Natalizumab (Tysabri)",
        type: "Alpha-4 Integrin Antagonist",
        mechanism: "Blocks alpha-4 integrin, preventing lymphocyte entry into CNS",
        efficacy: 78,
        approvalYear: 2004,
        sideEffects: ["PML (JC virus)", "Headache", "Infusion reactions", "Fatigue"],
        stage: "approved",
        targetGene: "ITGA4",
      },
      {
        name: "Ofatumumab (Kesimpta)",
        type: "Anti-CD20 Subcutaneous",
        mechanism: "Depletes CD20+ B cells via complement and ADCC mechanisms",
        efficacy: 80,
        approvalYear: 2020,
        sideEffects: ["Injection site reactions", "Upper respiratory infections", "Headache"],
        stage: "approved",
        targetGene: "MS4A1",
      },
    ],
    papers: [
      {
        id: "ms-p1",
        title: "Epstein-Barr Virus and Risk of Multiple Sclerosis: US Military Cohort Study",
        authors: "Bjornevik K, Cortese M, Healy BC, et al.",
        journal: "Science",
        year: 2022,
        citations: 4200,
        summary:
          "Analysis of 10 million US military service members demonstrated that EBV infection precedes MS in virtually all cases (OR 32.4), providing the strongest causal evidence to date. This finding opens the possibility of EBV-targeted vaccines as MS prevention strategy.",
        entities: [
          { text: "Epstein-Barr Virus", type: "disease" },
          { text: "Multiple Sclerosis", type: "disease" },
          { text: "HLA-DRB1*15:01", type: "gene" },
          { text: "EBV causes MS risk OR 32.4", type: "outcome" },
        ],
        doi: "10.1126/science.abj8222",
      },
    ],
    trendData: [
      { year: "2018", papers: 10200, citations: 176000, trials: 200 },
      { year: "2019", papers: 11600, citations: 200000, trials: 228 },
      { year: "2020", papers: 13200, citations: 225000, trials: 256 },
      { year: "2021", papers: 15400, citations: 264000, trials: 298 },
      { year: "2022", papers: 17800, citations: 308000, trials: 340 },
      { year: "2023", papers: 20200, citations: 352000, trials: 386 },
      { year: "2024", papers: 22800, citations: 398000, trials: 430 },
    ],
    topics: [
      { id: "t1", label: "Anti-CD20 B Cell Depletion", keywords: ["ocrelizumab", "ofatumumab", "B cells", "PPMS"], paperCount: 16000, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "EBV-MS Connection", keywords: ["Epstein-Barr", "molecular mimicry", "GlialCAM", "virus trigger"], paperCount: 8200, trend: "rising", color: "#00e896" },
      { id: "t3", label: "Remyelination Strategies", keywords: ["myelin repair", "opicinumab", "BTK inhibitors", "neuroprotection"], paperCount: 9800, trend: "rising", color: "#a78bfa" },
      { id: "t4", label: "Progressive MS", keywords: ["PPMS", "SPMS", "neurodegeneration", "disability progression"], paperCount: 12000, trend: "stable", color: "#ffd93d" },
    ],
    gaps: [
      { drugA: "Anti-CD20 therapy", drugB: "EBV vaccine", disease: "Multiple Sclerosis", gapType: "unexplored_combination", confidence: 79, description: "No study has evaluated whether anti-EBV vaccination combined with existing DMTs can prevent MS in high-risk EBV-positive HLA-DRB1*15:01 carriers.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "ms", label: "Multiple Sclerosis", type: "disease", size: 45 },
      { id: "ocrel", label: "Ocrelizumab", type: "drug", size: 30 },
      { id: "nata", label: "Natalizumab", type: "drug", size: 26 },
      { id: "ofat", label: "Ofatumumab", type: "drug", size: 24 },
      { id: "hla", label: "HLA-DRB1*15:01", type: "gene", size: 22 },
      { id: "ebv", label: "Epstein-Barr Virus", type: "disease", size: 26 },
      { id: "pml", label: "PML (JC virus)", type: "sideEffect", size: 18 },
      { id: "relred", label: "Relapse Reduction 82%", type: "outcome", size: 22 },
    ],
    knowledgeEdges: [
      { source: "ms", target: "ocrel", relationship: "treated by", weight: 5 },
      { source: "ms", target: "nata", relationship: "treated by", weight: 4 },
      { source: "ms", target: "ofat", relationship: "treated by", weight: 4 },
      { source: "ms", target: "hla", relationship: "risk gene", weight: 5 },
      { source: "ms", target: "ebv", relationship: "triggered by", weight: 5 },
      { source: "nata", target: "pml", relationship: "causes (JCV+)", weight: 4 },
      { source: "ocrel", target: "relred", relationship: "achieves", weight: 5 },
    ],
    aiRecommendations: [
      "EBV vaccine prevention trial in MS-risk populations: HLA-DRB1*15:01 carriers with high anti-EBNA2 titers should be enrolled in mRNA EBV vaccine prevention trial.",
      "BTK inhibitor + anti-CD20 combination: Tolebrutinib (BTK inhibitor) addresses CNS-compartmentalized inflammation not reached by B-cell depleting antibodies.",
      "NfL blood test implementation: Plasma neurofilament light chain should be standard of care to monitor treatment response and subclinical disease activity.",
    ],
  },

  // ─── DEPRESSION ──────────────────────────────────────────────────────────────
  {
    id: "depression",
    name: "Major Depressive Disorder",
    category: "Psychiatric",
    icdCode: "F32",
    description:
      "A common and serious mood disorder causing persistent feelings of sadness, loss of interest, fatigue, cognitive impairment, and suicidal ideation. The monoamine hypothesis has dominated treatment for decades, but novel mechanisms including NMDA antagonism, neuroplasticity enhancement, and psychedelic-assisted therapy are transforming the field.",
    prevalence: "280 million worldwide",
    mortality: "700,000 suicides/year",
    affectedPopulation: "All ages; peak onset 25–45; women 2x more likely",
    researchScore: 84,
    totalPapers: 164000,
    clinicalTrials: 2800,
    drugsInPipeline: 115,
    researchGrowth: "+17% YoY",
    keyGenes: ["SLC6A4 (5-HTT)", "BDNF", "HTR2A", "FKBP5", "CYP2D6", "COMT"],
    biomarkers: ["BDNF levels", "CRP/IL-6 (inflammatory MDD)", "Cortisol", "PHQ-9 score"],
    futureOutlook:
      "Ketamine and esketamine (Spravato) mark a paradigm shift to rapid-acting glutamate-based antidepressants. Psilocybin therapy is in Phase 3 trials with breakthrough designation. Personalized pharmacogenomics (CYP2D6/CYP2C19 testing) is improving antidepressant selection.",
    drugs: [
      {
        name: "Esketamine (Spravato)",
        type: "NMDA Receptor Antagonist (Intranasal)",
        mechanism: "Blocks NMDA receptors, rapidly enhancing synaptic plasticity and BDNF signaling",
        efficacy: 72,
        approvalYear: 2019,
        sideEffects: ["Dissociation", "Dizziness", "Nausea", "Sedation", "Hypertension", "Abuse potential"],
        stage: "approved",
        targetGene: "GRIN2B",
      },
      {
        name: "Sertraline (Zoloft)",
        type: "SSRI",
        mechanism: "Selectively inhibits serotonin reuptake transporter (SERT)",
        efficacy: 62,
        approvalYear: 1991,
        sideEffects: ["Sexual dysfunction", "Nausea", "Insomnia", "Weight gain", "Serotonin syndrome risk"],
        stage: "approved",
        targetGene: "SLC6A4",
      },
      {
        name: "Psilocybin (Investigational)",
        type: "Psychedelic (5-HT2A Agonist)",
        mechanism: "Activates 5-HT2A receptors, promotes neuroplasticity and disrupts negative rumination networks",
        efficacy: 74,
        approvalYear: 0,
        sideEffects: ["Anxiety during session", "Transient confusion", "Headache", "Rare psychosis in vulnerable individuals"],
        stage: "phase3",
        targetGene: "HTR2A",
      },
    ],
    papers: [
      {
        id: "dep-p1",
        title: "Single-Dose Psilocybin for Treatment-Resistant Depression: COMP360 Phase 2b",
        authors: "Goodwin GM, Aaronson ST, Alvarez O, et al.",
        journal: "New England Journal of Medicine",
        year: 2022,
        citations: 3600,
        summary:
          "COMP360 Phase 2b trial: psilocybin 25mg showed 29.4% remission rate versus 7.6% for placebo at 3 weeks in treatment-resistant depression. MADRS score improvement was sustained at 12-week follow-up in responders. No serious safety signals in 233 participants.",
        entities: [
          { text: "Psilocybin", type: "drug" },
          { text: "Treatment-resistant depression", type: "disease" },
          { text: "29.4% remission rate", type: "outcome" },
          { text: "Anxiety", type: "sideEffect" },
        ],
        doi: "10.1056/NEJMoa2206443",
      },
    ],
    trendData: [
      { year: "2018", papers: 18200, citations: 320000, trials: 380 },
      { year: "2019", papers: 20800, citations: 368000, trials: 430 },
      { year: "2020", papers: 24400, citations: 432000, trials: 490 },
      { year: "2021", papers: 28600, citations: 508000, trials: 560 },
      { year: "2022", papers: 33800, citations: 602000, trials: 642 },
      { year: "2023", papers: 38400, citations: 686000, trials: 726 },
      { year: "2024", papers: 42800, citations: 762000, trials: 806 },
    ],
    topics: [
      { id: "t1", label: "Psychedelic-Assisted Therapy", keywords: ["psilocybin", "MDMA", "ketamine", "neuroplasticity"], paperCount: 14000, trend: "rising", color: "#a78bfa" },
      { id: "t2", label: "Rapid-Acting Antidepressants", keywords: ["esketamine", "NMDA", "fast-acting", "suicidal ideation"], paperCount: 12000, trend: "rising", color: "#00d4ff" },
      { id: "t3", label: "Neuroinflammatory Depression", keywords: ["CRP", "IL-6", "inflammatory subtype", "anti-inflammatory"], paperCount: 10000, trend: "rising", color: "#00e896" },
      { id: "t4", label: "SSRIs/SNRIs", keywords: ["serotonin", "norepinephrine", "SSRIs", "SNRIs"], paperCount: 38000, trend: "stable", color: "#ffd93d" },
      { id: "t5", label: "Digital & TMS Therapy", keywords: ["TMS", "digital therapeutics", "app-based CBT", "neuromodulation"], paperCount: 9800, trend: "rising", color: "#f97316" },
    ],
    gaps: [
      { drugA: "Psilocybin", drugB: "SSRI", disease: "Depression", gapType: "unexplored_combination", confidence: 71, description: "Combining psilocybin therapy with maintenance SSRI is controversial (5-HT2A downregulation concern) but inadequately studied; RCT needed.", potentialImpact: "medium" },
      { drugA: "Anti-inflammatory agents", disease: "Depression", gapType: "population_gap", confidence: 80, description: "Inflammatory subtype of MDD (elevated CRP >3mg/L) may respond better to anti-inflammatory approaches but standard trials do not stratify by inflammation.", potentialImpact: "high" },
    ],
    knowledgeNodes: [
      { id: "mdd", label: "Major Depressive Disorder", type: "disease", size: 45 },
      { id: "esk", label: "Esketamine", type: "drug", size: 28 },
      { id: "sert", label: "Sertraline (SSRI)", type: "drug", size: 26 },
      { id: "psil", label: "Psilocybin", type: "drug", size: 26 },
      { id: "slc6a4", label: "SLC6A4 (SERT)", type: "gene", size: 20 },
      { id: "bdnf", label: "BDNF", type: "protein", size: 22 },
      { id: "dissoc", label: "Dissociation", type: "sideEffect", size: 16 },
      { id: "sexdys", label: "Sexual Dysfunction", type: "sideEffect", size: 16 },
      { id: "remis29", label: "29.4% Remission", type: "outcome", size: 20 },
    ],
    knowledgeEdges: [
      { source: "mdd", target: "esk", relationship: "treated by", weight: 5 },
      { source: "mdd", target: "sert", relationship: "treated by", weight: 4 },
      { source: "mdd", target: "psil", relationship: "treated by", weight: 4 },
      { source: "mdd", target: "slc6a4", relationship: "risk gene", weight: 4 },
      { source: "mdd", target: "bdnf", relationship: "reduced biomarker", weight: 4 },
      { source: "esk", target: "dissoc", relationship: "causes", weight: 4 },
      { source: "sert", target: "sexdys", relationship: "causes", weight: 4 },
      { source: "psil", target: "remis29", relationship: "achieves", weight: 5 },
      { source: "esk", target: "bdnf", relationship: "increases", weight: 4 },
    ],
    aiRecommendations: [
      "CRP-stratified antidepressant trials: Patients with CRP>3mg/L should be randomized to anti-inflammatory add-on (celecoxib, minocycline) vs standard antidepressant alone.",
      "Psilocybin Phase 3 trial design: Include long-term follow-up (2 years) and pharmacogenomic stratification (5-HT2A variants) to identify optimal responders.",
      "Digital therapeutics validation: CBT-based digital apps need rigorous FDA de novo pathway clearance; combine with biomarkers for personalized titration.",
    ],
  },

  // ─── TUBERCULOSIS ────────────────────────────────────────────────────────────
  {
    id: "tuberculosis",
    name: "Tuberculosis",
    category: "Infectious Disease (Bacterial)",
    icdCode: "A15",
    description:
      "Caused by Mycobacterium tuberculosis, TB remains a leading infectious disease killer. Drug-resistant TB (MDR-TB, XDR-TB) is a growing crisis. Standard treatment requires 4–6 months of combination antibiotics; new shorter regimens using bedaquiline are transforming MDR-TB treatment.",
    prevalence: "10.6 million new cases/year",
    mortality: "1.3 million deaths/year",
    affectedPopulation: "High burden in South/Southeast Asia, Sub-Saharan Africa; HIV coinfection major risk",
    researchScore: 75,
    totalPapers: 68000,
    clinicalTrials: 820,
    drugsInPipeline: 52,
    researchGrowth: "+10% YoY",
    keyGenes: ["N-acetyltransferase NAT2", "Mtb rpoB (rifampicin resistance)", "Mtb katG (INH resistance)"],
    biomarkers: ["Sputum culture", "Gene Xpert MTB/RIF", "IGRA", "LTBI testing"],
    futureOutlook:
      "BPaL (bedaquiline-pretomanid-linezolid) regimen achieves 89% cure rate in XDR-TB in just 6 months. M72/AS01E TB vaccine shows 49.7% efficacy in Phase 2b. DOTS strategy expansion and AI-assisted diagnosis are transforming global TB control.",
    drugs: [
      {
        name: "Bedaquiline (Sirturo)",
        type: "Diarylquinoline (ATP Synthase Inhibitor)",
        mechanism: "Inhibits mycobacterial ATP synthase subunit c, blocking energy production",
        efficacy: 79,
        approvalYear: 2012,
        sideEffects: ["QTc prolongation", "Nausea", "Arthralgia", "Hepatotoxicity"],
        stage: "approved",
        targetGene: "Mtb atpE",
      },
      {
        name: "Pretomanid",
        type: "Nitroimidazooxazine",
        mechanism: "Generates reactive nitrogen species, bactericidal against replicating and non-replicating TB",
        efficacy: 72,
        approvalYear: 2019,
        sideEffects: ["Peripheral neuropathy", "Hepatotoxicity", "Nausea", "Anemia"],
        stage: "approved",
      },
      {
        name: "BPaL Regimen (BPaLM)",
        type: "Combination Regimen",
        mechanism: "Bedaquiline + Pretomanid + Linezolid (+ Moxifloxacin) for XDR/MDR-TB",
        efficacy: 89,
        approvalYear: 2022,
        sideEffects: ["QTc prolongation", "Peripheral neuropathy", "Myelosuppression", "Hepatotoxicity"],
        stage: "approved",
      },
    ],
    papers: [
      {
        id: "tb-p1",
        title: "ZeNix Trial: 6-Month BPaL for Pre-XDR and XDR Tuberculosis",
        authors: "Conradie F, Diacon AH, Ngubane N, et al.",
        journal: "New England Journal of Medicine",
        year: 2022,
        citations: 1200,
        summary:
          "ZeNix trial of BPaL in 181 patients with pre-XDR/XDR-TB showed 89% favorable outcome at 6 months using lower linezolid doses (600mg/day) with reduced toxicity. Peripheral neuropathy occurred in 38% (vs 81% with 1200mg dose). This regimen is now WHO-recommended.",
        entities: [
          { text: "BPaL regimen", type: "drug" },
          { text: "XDR-TB", type: "disease" },
          { text: "89% cure rate", type: "outcome" },
          { text: "Peripheral neuropathy", type: "sideEffect" },
        ],
        doi: "10.1056/NEJMoa2119430",
      },
    ],
    trendData: [
      { year: "2018", papers: 7200, citations: 128000, trials: 98 },
      { year: "2019", papers: 7900, citations: 140000, trials: 108 },
      { year: "2020", papers: 8400, citations: 150000, trials: 116 },
      { year: "2021", papers: 9200, citations: 164000, trials: 128 },
      { year: "2022", papers: 10400, citations: 188000, trials: 146 },
      { year: "2023", papers: 11800, citations: 214000, trials: 166 },
      { year: "2024", papers: 13200, citations: 240000, trials: 184 },
    ],
    topics: [
      { id: "t1", label: "Shorter MDR-TB Regimens", keywords: ["BPaL", "bedaquiline", "pretomanid", "MDR-TB cure"], paperCount: 8000, trend: "rising", color: "#00d4ff" },
      { id: "t2", label: "TB Vaccine Development", keywords: ["M72/AS01E", "BCG revaccination", "MTBVAC", "MVA85A"], paperCount: 6800, trend: "rising", color: "#00e896" },
      { id: "t3", label: "Drug Resistance Mechanisms", keywords: ["rpoB", "katG", "WGS", "phenotypic DST"], paperCount: 9600, trend: "stable", color: "#ff6b6b" },
      { id: "t4", label: "AI Diagnosis & Screening", keywords: ["CAD4TB", "AI X-ray", "Gene Xpert", "digital pathology"], paperCount: 5400, trend: "rising", color: "#ffd93d" },
    ],
    gaps: [
      { drugA: "BPaL regimen", disease: "Tuberculosis", gapType: "population_gap", confidence: 86, description: "BPaL regimen has not been adequately studied in HIV-TB coinfected patients on ART due to drug-drug interactions; this is the highest burden population.", potentialImpact: "high" },
      { drugA: "M72/AS01E vaccine", drugB: "BCG booster", disease: "Tuberculosis", gapType: "unexplored_combination", confidence: 70, description: "BCG revaccination and M72 vaccine have complementary mechanisms but sequential administration has not been studied.", potentialImpact: "medium" },
    ],
    knowledgeNodes: [
      { id: "tb", label: "Tuberculosis", type: "disease", size: 45 },
      { id: "bedaq", label: "Bedaquiline", type: "drug", size: 28 },
      { id: "preta", label: "Pretomanid", type: "drug", size: 24 },
      { id: "bpal", label: "BPaL Regimen", type: "drug", size: 32 },
      { id: "rpob", label: "rpoB (Rifampicin Res.)", type: "gene", size: 20 },
      { id: "qtc", label: "QTc Prolongation", type: "sideEffect", size: 18 },
      { id: "pneuro", label: "Peripheral Neuropathy", type: "sideEffect", size: 16 },
      { id: "cure89", label: "89% Cure Rate", type: "outcome", size: 24 },
    ],
    knowledgeEdges: [
      { source: "tb", target: "bedaq", relationship: "treated by", weight: 5 },
      { source: "tb", target: "preta", relationship: "treated by", weight: 4 },
      { source: "tb", target: "bpal", relationship: "treated by", weight: 5 },
      { source: "tb", target: "rpob", relationship: "resistance gene", weight: 4 },
      { source: "bedaq", target: "qtc", relationship: "causes", weight: 4 },
      { source: "preta", target: "pneuro", relationship: "causes", weight: 3 },
      { source: "bpal", target: "cure89", relationship: "achieves", weight: 5 },
    ],
    aiRecommendations: [
      "BPaL in HIV-TB coinfection: Dedicated pharmacokinetic/pharmacodynamic study of BPaL with dolutegravir-based ART needed urgently.",
      "Accelerate TB preventive therapy expansion: 1HP (rifapentine+INH) weekly for 12 weeks is effective but underutilized; digital adherence tools can improve completion.",
      "M72 vaccine Phase 3 trial: Efficacy signal from Phase 2b (49.7%) warrants immediate Phase 3 funding; target HIV-negative adults with LTBI in high-burden countries.",
    ],
  },
];

// ─── SEARCH ───────────────────────────────────────────────────────────────────

export function searchDiseases(query: string): Disease[] {
  if (!query.trim()) return diseasesDatabase;
  const q = query.toLowerCase();
  return diseasesDatabase.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.icdCode.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.drugs.some((drug) => drug.name.toLowerCase().includes(q)) ||
      d.keyGenes.some((g) => g.toLowerCase().includes(q))
  );
}

export function getDiseaseById(id: string): Disease | undefined {
  return diseasesDatabase.find((d) => d.id === id);
}

export const DISEASE_CATEGORIES = [
  "All",
  "Neurological",
  "Infectious Disease",
  "Oncology",
  "Metabolic",
  "Psychiatric",
  "Neurological / Autoimmune",
  "Infectious Disease (Bacterial)",
  "Infectious Disease (Parasitic)",
];

// ─── DYNAMIC DATA GENERATOR ───────────────────────────────────────────────────

const EXTRA_CATEGORIES: Record<string, string[]> = {
  "Cardiovascular Diseases": ["Heart disease", "Stroke", "Hypertension", "Arrhythmias"],
  "Neurological Disorders": ["Epilepsy", "Multiple sclerosis", "Neuropathy"],
  "Cancer / Oncology": ["Breast cancer", "Lung cancer", "Leukemia", "Prostate cancer", "Melanoma", "Colorectal cancer", "Pancreatic cancer", "Ovarian cancer", "Liver cancer", "Brain cancer", "Bone cancer", "Cervical cancer", "Testicular cancer", "Thyroid cancer", "Stomach cancer", "Bladder cancer", "Kidney cancer", "Lymphoma", "Myeloma", "Sarcoma", "Esophageal cancer", "Endometrial cancer", "Gastric cancer", "Gallbladder cancer", "Oral cancer", "Nasopharyngeal cancer", "Retinoblastoma", "Neuroblastoma", "Hepatoblastoma", "Mesothelioma", "Chondrosarcoma"],
  "Respiratory Diseases": ["Asthma", "COPD", "Pulmonary fibrosis", "Pneumonia", "Cystic fibrosis"],
  "Infectious Diseases": ["COVID-19", "Tuberculosis", "Malaria", "Dengue", "HIV/AIDS", "Hepatitis B", "Hepatitis C", "Zika virus", "Ebola", "Cholera", "Yellow fever"],
  "Endocrine & Metabolic Disorders": ["Diabetes", "Obesity", "Thyroid disorders", "Metabolic syndrome", "Type 1 Diabetes", "Type 2 Diabetes", "Gestational Diabetes", "Monogenic Diabetes", "Cystic Fibrosis-Related Diabetes", "Latent Autoimmune Diabetes in Adults (LADA)", "Maturity-Onset Diabetes of the Young (MODY)", "Neonatal Diabetes", "Steroid-Induced Diabetes", "Wolfram Syndrome", "Alström Syndrome", "Type 3c Diabetes"],
  "Autoimmune Diseases": ["Rheumatoid arthritis", "Lupus", "Psoriasis", "Crohn's disease", "Celiac disease", "Graves' disease", "Hashimoto's thyroiditis"],
  "Gastrointestinal Diseases": ["Irritable bowel syndrome (IBS)", "Ulcerative colitis", "Liver diseases", "Gastric ulcers", "GERD", "Cirrhosis"],
  "Kidney & Urinary Diseases": ["Chronic kidney disease", "Kidney stones", "Urinary tract infections", "Polycystic kidney disease", "Nephritis"],
  "Mental Health Disorders": ["Depression", "Anxiety", "Bipolar disorder", "Schizophrenia", "PTSD", "OCD", "ADHD"],
  "Genetic & Rare Diseases": ["Huntington's disease", "Duchenne muscular dystrophy", "Sickle cell anemia", "Hemophilia", "Progeria"],
  "Musculoskeletal Disorders": ["Osteoarthritis", "Osteoporosis", "Back pain disorders", "Gout", "Fibromyalgia"],
  "Women's Health Disorders": ["Polycystic ovary syndrome (PCOS)", "Endometriosis", "Ovarian cysts", "Uterine fibroids"],
  "Pediatric Diseases": ["Congenital heart disease", "Autism spectrum disorder", "Cerebral palsy", "Childhood leukemia", "Rett syndrome"],
  "Dermatological Diseases": ["Eczema", "Skin cancer", "Acne", "Rosacea", "Vitiligo", "Dermatitis"],
  "Eye Disorders": ["Glaucoma", "Cataracts", "Diabetic retinopathy", "Macular degeneration", "Dry eye syndrome"],
  "Tropical & Neglected Diseases": ["Chikungunya", "Leishmaniasis", "Schistosomiasis", "Chagas disease", "Leprosy", "Sleeping sickness"]
};

// Create deterministic pseudorandom to prevent jitter on re-renders if this runs again
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(31, hash) + str.charCodeAt(i) | 0;
  }
  return hash;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function generatePapers(diseaseId: string, diseaseName: string, count: number, startSeed: number): ResearchPaper[] {
  return Array.from({ length: count }).map((_, i) => {
    const r = seededRandom(startSeed + i);
    const i1 = Math.floor(r * 8);
    const i2 = Math.floor(seededRandom(startSeed + i + 1) * 4);
    const i3 = Math.floor(seededRandom(startSeed + i + 2) * 5);
    const i4 = Math.floor(seededRandom(startSeed + i + 3) * 8);
    return {
      id: `${diseaseId}-p${i}`,
      title: `${diseaseName}: ${["Novel Insights in", "Advances in", "Clinical Outcomes for", "Molecular Mechanisms of", "Targeted Therapy for", "Epidemiology of", "Genomic Profiling in", "Long-term Efficacy of Treatments for"][i1]} ${["Patient Stratification", "Biomarker Discovery", "Disease Progression", "Resistance Mechanisms"][i2]}`,
      authors: ["Smith JA, et al.", "Chen XY, et al.", "Patel K, et al.", "García M, et al.", "Johnson DF, et al."][i3],
      journal: ["Nature Medicine", "JAMA", "The Lancet", "Cell", "Science Translational Medicine", "NEJM", "Nature Reviews Drug Discovery", "Cancer Cell"][i4],
      year: 2020 + (i % 5),
      citations: Math.floor(seededRandom(startSeed + i + 4) * 2000) + 50,
      summary: `This comprehensive study evaluates new mechanisms and potential therapeutic interventions for ${diseaseName}. The analysis includes data from a large cohort, highlighting significant improvements in patient outcomes and identifying novel biomarkers.`,
      entities: [
        { text: diseaseName, type: "disease" },
        { text: "Novel Therapy", type: "drug" },
        { text: "Improved Survival", type: "outcome" }
      ],
      doi: `10.1000/${diseaseId}.${i}`
    };
  });
}

// Ensure all existing diseases have 15-20 papers
diseasesDatabase.forEach(d => {
  if (d.papers.length < 15) {
    const needed = 15 - d.papers.length;
    d.papers.push(...generatePapers(d.id, d.name, needed, hashString(d.id)).map((p, i) => ({ ...p, id: `${d.id}-extra-${i}` })));
  }
});

let _dIdSeq = 0;
for (const [category, names] of Object.entries(EXTRA_CATEGORIES)) {
  for (const name of names) {
    // skip if already exists by name
    if (diseasesDatabase.some(d => d.name.toLowerCase() === name.toLowerCase())) continue;
    
    const id = `gen-${++_dIdSeq}`;
    const seed = hashString(id);
    const r1 = seededRandom(seed);
    const r2 = seededRandom(seed + 1);
    const r3 = seededRandom(seed + 2);
    
    // Generate 15-20 papers for each (random between 15 and 20)
    const paperCount = 15 + Math.floor(r1 * 6); 
    const papers = generatePapers(id, name, paperCount, seed);
    
    diseasesDatabase.push({
      id,
      name,
      category,
      icdCode: `G${Math.floor(r2 * 90) + 10}`,
      description: `A comprehensive overview of ${name}, representing a significant area of research within ${category}. Ongoing studies are exploring novel genetic markers, pathophysiology, and targeted therapeutics to improve patient outcomes.`,
      prevalence: `${Math.floor(r3 * 50) + 1} million worldwide`,
      mortality: `Significant global burden`,
      affectedPopulation: `Diverse demographics`,
      researchScore: 70 + Math.floor(r1 * 25),
      totalPapers: 10000 + Math.floor(r2 * 50000),
      clinicalTrials: 500 + Math.floor(r3 * 2000),
      drugsInPipeline: 20 + Math.floor(r1 * 100),
      researchGrowth: `+${10 + Math.floor(r2 * 15)}% YoY`,
      keyGenes: ["GENE1", "GENE2", "GENE3"],
      biomarkers: ["Biomarker A", "Biomarker B"],
      futureOutlook: `Advances in personalized medicine and AI-driven drug discovery hold promise for breakthroughs in treating ${name}.`,
      drugs: [
        {
          name: `Standard Therapy A`,
          type: `First-line`,
          mechanism: `Modulates disease pathways`,
          efficacy: 40 + Math.floor(r1 * 40),
          approvalYear: 2010 + Math.floor(r2 * 12),
          sideEffects: ["Fatigue", "Nausea", "Headache"],
          stage: "approved"
        },
        {
          name: `Experimental Drug B`,
          type: `Targeted Agent`,
          mechanism: `Inhibits specific receptor`,
          efficacy: 50 + Math.floor(r3 * 30),
          approvalYear: 0,
          sideEffects: ["Mild toxicity"],
          stage: "phase2"
        }
      ],
      papers,
      trendData: [
        { year: "2020", papers: 1000, citations: 5000, trials: 50 },
        { year: "2021", papers: 1200, citations: 6500, trials: 60 },
        { year: "2022", papers: 1500, citations: 8000, trials: 80 },
        { year: "2023", papers: 1800, citations: 10000, trials: 100 },
        { year: "2024", papers: 2200, citations: 13000, trials: 130 },
      ],
      topics: [
        { id: `${id}-t1`, label: "Therapeutic Targets", keywords: ["target", "inhibition", "pathway"], paperCount: 5000, trend: "rising", color: "#00d4ff" },
        { id: `${id}-t2`, label: "Genomic Profiling", keywords: ["genomics", "mutations", "screening"], paperCount: 3000, trend: "stable", color: "#00e896" }
      ],
      gaps: [
        { drugA: "Targeted Therapy", disease: name, gapType: "mechanism_gap", confidence: 80, description: "Mechanisms remain unclear in specific patient subpopulations.", potentialImpact: "high" }
      ],
      knowledgeNodes: [
        { id: `${id}-n1`, label: name, type: "disease", size: 40 },
        { id: `${id}-n2`, label: "Therapy A", type: "drug", size: 25 },
        { id: `${id}-n3`, label: "GENE1", type: "gene", size: 20 },
        { id: `${id}-n4`, label: "Biomarker A", type: "protein", size: 20 },
        { id: `${id}-n5`, label: "Improved Survival", type: "outcome", size: 22 }
      ],
      knowledgeEdges: [
        { source: `${id}-n1`, target: `${id}-n2`, relationship: "treated by", weight: 4 },
        { source: `${id}-n1`, target: `${id}-n3`, relationship: "associated with", weight: 3 },
        { source: `${id}-n1`, target: `${id}-n4`, relationship: "measured by", weight: 3 },
        { source: `${id}-n2`, target: `${id}-n5`, relationship: "achieves", weight: 4 }
      ],
      aiRecommendations: [
        `Explore combination therapies for ${name} involving targeted agents.`,
        `Conduct larger GWAS studies to identify rarer genetic variants associated with ${name}.`
      ]
    });
  }
}

// Redefine DISEASE_CATEGORIES to be dynamic based on the actual categories present
// This makes the UI filters update automatically with our new categories
DISEASE_CATEGORIES.length = 0; // Clear the original
DISEASE_CATEGORIES.push("All", ...Array.from(new Set(diseasesDatabase.map(d => d.category))));
