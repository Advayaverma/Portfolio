import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "./portfolio";

export type ProjectItem = (typeof projects)[number];
export type CertificationItem = (typeof certifications)[number];
export type ExperienceItem = (typeof experience)[number];
export type EducationItem = (typeof education)[number];
export type SkillCategory = keyof typeof skills;

export type StampInk =
  | "crimson"
  | "marigold"
  | "terracotta"
  | "cobalt"
  | "emerald";

export type StampShape =
  | "circle"
  | "scalloped"
  | "hexagon"
  | "shield"
  | "triangle";

export type StampMotif =
  | "medical"
  | "graph"
  | "database"
  | "book"
  | "search"
  | "layers"
  | "scan"
  | "chart"
  | "flask"
  | "award"
  | "nodes"
  | "trophy"
  | "cube";

export type PastelCardTone = "ice" | "lilac" | "butter" | "mint" | "rose";

export interface ArchwayHighlight {
  rank: number;
  shortLabel: string;
  subLabel: string;
  tone: PastelCardTone;
  tiltDeg: number;
  project: ProjectItem;
}

export interface PassportStamp {
  id: string;
  index: number;
  spreadIndex: 0 | 1 | 2;
  stampTitle: string;
  stampSub: string;
  caption: string;
  ink: StampInk;
  shape: StampShape;
  motif: StampMotif;
  tiltDeg: number;
  kind: "project" | "certification";
  project?: ProjectItem;
  certification?: CertificationItem;
}

export interface StoryChapter {
  id:
    | "archway"
    | "cover"
    | "identity"
    | "stamps-1"
    | "stamps-2"
    | "stamps-3"
    | "record"
    | "summary"
    | "outro";
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle?: string;
  theme: "light" | "dark";
  passportMode: "none" | "cover" | "open";
}

function getProjectAt(idx: number): ProjectItem {
  const item = projects[idx];
  if (!item) {
    throw new Error(`Missing project at index ${idx} in src/data/portfolio.ts`);
  }
  return item;
}

function getCertificationAt(idx: number): CertificationItem {
  const item = certifications[idx];
  if (!item) {
    throw new Error(`Missing certification at index ${idx} in src/data/portfolio.ts`);
  }
  return item;
}

export const ARCHWAY_HIGHLIGHTS: readonly ArchwayHighlight[] = [
  {
    rank: 1,
    shortLabel: "AI-CDSS",
    subLabel: "Clinical Multimodal AI",
    tone: "ice",
    tiltDeg: -8,
    project: getProjectAt(0),
  },
  {
    rank: 2,
    shortLabel: "GraphMind",
    subLabel: "MLH Hacktober 3rd",
    tone: "lilac",
    tiltDeg: -11,
    project: getProjectAt(1),
  },
  {
    rank: 3,
    shortLabel: "Lakehouse",
    subLabel: "Medallion ETL · 105k+",
    tone: "butter",
    tiltDeg: 5,
    project: getProjectAt(2),
  },
  {
    rank: 4,
    shortLabel: "Cloud Library",
    subLabel: "React 18 · Supabase",
    tone: "mint",
    tiltDeg: 14,
    project: getProjectAt(3),
  },
  {
    rank: 5,
    shortLabel: "Semantic Search",
    subLabel: "FAISS · Sub-100ms",
    tone: "rose",
    tiltDeg: 7,
    project: getProjectAt(4),
  },
];

export const PASSPORT_STAMPS: readonly PassportStamp[] = [
  {
    id: "ai-cdss",
    index: 1,
    spreadIndex: 0,
    stampTitle: "AI-CDSS",
    stampSub: "MULTIMODAL",
    caption: "Clinical decision platform across EHR, ECG & MRI",
    ink: "crimson",
    shape: "circle",
    motif: "medical",
    tiltDeg: -6,
    kind: "project",
    project: getProjectAt(0),
  },
  {
    id: "graphmind",
    index: 2,
    spreadIndex: 0,
    stampTitle: "GRAPHMIND",
    stampSub: "3RD PLACE",
    caption: "Grounded knowledge-graph Q&A with BFS citations",
    ink: "marigold",
    shape: "scalloped",
    motif: "graph",
    tiltDeg: 5,
    kind: "project",
    project: getProjectAt(1),
  },
  {
    id: "retail-lakehouse",
    index: 3,
    spreadIndex: 0,
    stampTitle: "LAKEHOUSE",
    stampSub: "MEDALLION",
    caption: "PySpark & Delta Lake ETL across 105k+ records",
    ink: "terracotta",
    shape: "hexagon",
    motif: "database",
    tiltDeg: -4,
    kind: "project",
    project: getProjectAt(2),
  },
  {
    id: "digital-library",
    index: 4,
    spreadIndex: 0,
    stampTitle: "CLOUD LIB",
    stampSub: "ACID RBAC",
    caption: "React 18 & Supabase library with RLS concurrency",
    ink: "cobalt",
    shape: "shield",
    motif: "book",
    tiltDeg: 6,
    kind: "project",
    project: getProjectAt(3),
  },
  {
    id: "semantic-search",
    index: 5,
    spreadIndex: 1,
    stampTitle: "SEMANTIC",
    stampSub: "SUB-100MS",
    caption: "FAISS & GMM fuzzy clustering over 18k+ docs",
    ink: "emerald",
    shape: "triangle",
    motif: "search",
    tiltDeg: -5,
    kind: "project",
    project: getProjectAt(4),
  },
  {
    id: "rag-assistant",
    index: 6,
    spreadIndex: 1,
    stampTitle: "HYBRID RAG",
    stampSub: "RERANKED",
    caption: "Dense FAISS + BM25Okapi + Cross-Encoder QA",
    ink: "crimson",
    shape: "circle",
    motif: "layers",
    tiltDeg: 4,
    kind: "project",
    project: getProjectAt(5),
  },
  {
    id: "content-analyzer",
    index: 7,
    spreadIndex: 1,
    stampTitle: "OCR ANALYZER",
    stampSub: "PYMUPDF",
    caption: "PDF & image OCR readability and hook scoring",
    ink: "marigold",
    shape: "scalloped",
    motif: "scan",
    tiltDeg: -6,
    kind: "project",
    project: getProjectAt(6),
  },
  {
    id: "stock-predictor",
    index: 8,
    spreadIndex: 1,
    stampTitle: "MARKET ML",
    stampSub: "OHLCV",
    caption: "Technical indicators & model benchmarking suite",
    ink: "cobalt",
    shape: "hexagon",
    motif: "chart",
    tiltDeg: 5,
    kind: "project",
    project: getProjectAt(7),
  },
  {
    id: "chemical-risk",
    index: 9,
    spreadIndex: 2,
    stampTitle: "CHEM RISK",
    stampSub: "FSSAI / CDSCO",
    caption: "Regulatory ingredient scanner & safety grades A–F",
    ink: "terracotta",
    shape: "shield",
    motif: "flask",
    tiltDeg: -5,
    kind: "project",
    project: getProjectAt(8),
  },
  {
    id: "3d-portfolio",
    index: 10,
    spreadIndex: 2,
    stampTitle: "3D WORLD",
    stampSub: "THREE.JS",
    caption: "Interactive 3D Radiator Springs portfolio & Classic View",
    ink: "cobalt",
    shape: "triangle",
    motif: "cube",
    tiltDeg: 5,
    kind: "project",
    project: getProjectAt(9),
  },
  {
    id: "cert-oracle-genai",
    index: 11,
    spreadIndex: 2,
    stampTitle: "ORACLE GENAI",
    stampSub: "OCT 2025",
    caption: "OCI 2025 Certified Generative AI Professional",
    ink: "marigold",
    shape: "circle",
    motif: "award",
    tiltDeg: -4,
    kind: "certification",
    certification: getCertificationAt(0),
  },
  {
    id: "cert-hashgraph",
    index: 12,
    spreadIndex: 2,
    stampTitle: "HASHGRAPH",
    stampSub: "MAR 2026",
    caption: "Hashgraph Developer Course — Certified",
    ink: "emerald",
    shape: "hexagon",
    motif: "nodes",
    tiltDeg: 4,
    kind: "certification",
    certification: getCertificationAt(1),
  },
  {
    id: "cert-hacktoberfest",
    index: 13,
    spreadIndex: 2,
    stampTitle: "HACKTOBER 26",
    stampSub: "WINNER",
    caption: "Hacktoberfest Hack Day Amaravati — GraphMind",
    ink: "crimson",
    shape: "scalloped",
    motif: "trophy",
    tiltDeg: -5,
    kind: "certification",
    certification: getCertificationAt(2),
  },
];

export const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    id: "cover",
    eyebrow: "PORTFOLIO 2026",
    headlineLine1: "Advaya Verma,",
    headlineLine2: "on record",
    theme: "light",
    passportMode: "cover",
  },
  {
    id: "identity",
    eyebrow: "PASSPORT · DOSSIER",
    headlineLine1: "Profile and",
    headlineLine2: "core stack",
    theme: "light",
    passportMode: "open",
  },
  {
    id: "archway",
    eyebrow: "HIGHLIGHTS",
    headlineLine1: "Five flagship",
    headlineLine2: "builds shipped",
    subtitle: profile.tagline,
    theme: "light",
    passportMode: "none",
  },
  {
    id: "stamps-1",
    eyebrow: "PASSPORT STAMPS",
    headlineLine1: "13 of 13",
    headlineLine2: "stamped · I",
    theme: "light",
    passportMode: "open",
  },
  {
    id: "stamps-2",
    eyebrow: "PASSPORT STAMPS",
    headlineLine1: "13 of 13",
    headlineLine2: "stamped · II",
    theme: "light",
    passportMode: "open",
  },
  {
    id: "stamps-3",
    eyebrow: "PROJECTS & CERTS",
    headlineLine1: "13 of 13",
    headlineLine2: "stamped · III",
    theme: "light",
    passportMode: "open",
  },
  {
    id: "record",
    eyebrow: "TRACK RECORD",
    headlineLine1: "Experience and",
    headlineLine2: "education",
    theme: "light",
    passportMode: "open",
  },
  {
    id: "summary",
    eyebrow: "PORTFOLIO ARCHIVE",
    headlineLine1: "Complete record,",
    headlineLine2: "ready to inspect",
    theme: "light",
    passportMode: "open",
  },
  {
    id: "outro",
    eyebrow: "NEXT CHAPTER",
    headlineLine1: "Open to SWE,",
    headlineLine2: "Data & ML roles",
    subtitle: "Reach out to collaborate or download the full resume.",
    theme: "light",
    passportMode: "none",
  },
];

export const SKILL_CATEGORIES = Object.keys(skills) as SkillCategory[];

export const PASSPORT_IDENTITY_META = {
  fullName: profile.name,
  issuedAt: experience[0]?.location ?? "Faridabad, Haryana",
  tenureLabel: education[0]?.period ?? "2023 – 2027",
  cgpaLabel: education[0]?.details ?? "CGPA: 8.1",
  degreeLabel: education[0]?.degree ?? "B. Tech, CSE",
};
