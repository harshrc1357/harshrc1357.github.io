export const LINKS = {
  email: "harshchauhan1357@gmail.com",
  github: "https://github.com/harshrc1357",
  linkedin: "https://www.linkedin.com/in/harshrchauhan/",
  resume: "/resume.pdf",
} as const;

export const PORTRAIT_SRC = "/profile.jpg";

export type Tone = "cyan" | "violet" | "amber" | "rose";

export interface Project {
  category: string;
  metric?: string;
  label?: string;
  title: string;
  description: string;
  details: string[];
  stack: string[];
  tone: Tone;
  note?: string;
  experienceId?: string;
  href?: string;
  demo?: string;
}

// The type of each result. The tag shows on the left of the result sentence.
export type HighlightKind = "Improved" | "Added" | "Fixed" | "Shipped" | "Secured";

export interface Highlight {
  kind: HighlightKind;
  // One short line. The full sentence replaces it when the visitor opens the line. The first line of a role is always full.
  short: string;
  text: string;
}

export interface Experience {
  id: string;
  status: "Shipped" | "Active";
  period: string;
  setting: string;
  role: string;
  company: string;
  summary: string;
  highlights: Highlight[];
  tags: string[];
  tone: SkillTone;
}

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "900+", label: "active users on a production agent" },
  { value: "0.92", label: "RAGAS context precision, up from 0.68" },
  { value: "89%", label: "lower monthly infrastructure cost" },
  { value: "97%", label: "clinical model accuracy on 39K records" },
];

export const projects: Project[] = [
  {
    category: "Production AI",
    metric: "Sub-2s",
    label: "retrieval latency",
    title: "Agentic Financial Assistant",
    description:
      "Production LangGraph assistant combining RAG with tool-calling across finance, news, stocks, web search, and crypto data.",
    details: ["Multi-stage retrieval with MMR and re-ranking", "Async REST and SSE streaming", "Token-bucket rate limiting for ingestion"],
    stack: ["LLM evaluation", "LangGraph", "RAG", "Tool calling", "RAGAS", "FastAPI", "MongoDB Atlas", "GCP Cloud Run"],
    note: "Private case study",
    experienceId: "exp-ticker",
    tone: "cyan",
  },
  {
    category: "Applied ML",
    metric: "40+",
    label: "clinical features",
    title: "Clinical Caries Risk Model",
    description:
      "Clinical classification system for patient records, paired with explainable predictions and clinician-facing analysis.",
    details: ["Moved from BioClinicalBERT to XGBoost with SHAP-guided feature selection", "Streamlit dashboard with patient-level SHAP views", "HIPAA Safe Harbor de-identification"],
    stack: ["Explainable AI", "XGBoost", "SHAP", "BioClinicalBERT", "Feature engineering", "Python", "Streamlit", "Azure AI Foundry"],
    note: "Private case study",
    experienceId: "exp-iu",
    tone: "violet",
  },
  {
    category: "Full-Stack AI",
    title: "Job Application System",
    description:
      "A self-hosted system that tracks applications, tailors a resume and cover letter for each job, and autofills application forms through a Chrome extension.",
    details: [
      "Deterministic field mapper first, grounded LLM fallback second",
      "Greenhouse, Lever, Ashby, Workday, and generic ATS forms",
      "Per-job resume PDF, cover letter, and tailoring analysis",
    ],
    stack: ["LLM workflows", "Python", "FastAPI", "Next.js", "SQLite", "Chrome MV3", "LangSmith", "pytest"],
    href: "https://github.com/harshrc1357/job-app-system",
    tone: "amber",
  },
  {
    category: "AI Pipeline",
    title: "Job Tracker",
    description:
      "A full-stack tracker that reads a Gmail inbox, classifies job emails with an LLM, and groups them into applications with Telegram reminders.",
    details: [
      "Three-stage linker: thread, employer + role, then employer",
      "Ambiguous matches go to a review queue, not a guess",
      "Linker built test-first against 51 defined scenarios",
      "Read-only Gmail with an encrypted refresh token",
    ],
    stack: ["Human-in-the-loop", "Next.js", "React", "TypeScript", "PostgreSQL", "Gmail API", "Google OAuth", "LangSmith", "Vitest"],
    href: "https://github.com/harshrc1357/job-tracker",
    tone: "rose",
  },
];

export type SkillTone = "cyan" | "green" | "violet" | "rose" | "amber" | "blue";

// A plain name renders as one pill. A name with details renders as a two-line pill (for example a cloud provider and its services).
export type SkillItem = string | { name: string; details: string[] };

export interface SkillStage {
  step: string;
  title: string;
  summary: string;
  tone: SkillTone;
  items: SkillItem[];
}

export interface SkillGroup {
  label: string;
  tone: SkillTone;
  items: SkillItem[];
}

// The five stages of the skills pipeline, in order.
export const skillStages: SkillStage[] = [
  {
    step: "01",
    title: "Orchestrate",
    summary: "Agents plan, call tools, and hand off work.",
    tone: "cyan",
    items: ["Agentic AI", "AI agents", "Agentic workflows", "LangGraph", "LangChain", "CrewAI", "Multi-agent orchestration", "MCP", "Tool calling"],
  },
  {
    step: "02",
    title: "Retrieve",
    summary: "Store data and ground every answer in context.",
    tone: "green",
    items: ["RAG", "SentenceTransformers", "Qdrant", "Pinecone", "FAISS", "MongoDB Atlas", "PostgreSQL", "SQLite"],
  },
  {
    step: "03",
    title: "Model",
    summary: "LLMs for language, classical ML for structure.",
    tone: "violet",
    items: ["Azure OpenAI", "AWS Bedrock", "Hugging Face Transformers", "PyTorch", "XGBoost", "scikit-learn", "spaCy", "Pandas", "NumPy"],
  },
  {
    step: "04",
    title: "Evaluate",
    summary: "Measure quality before and after it ships.",
    tone: "rose",
    items: [
      { name: "RAGAS", details: ["Context precision", "Context recall", "Faithfulness", "Answer relevancy"] },
      { name: "LangSmith + Langfuse", details: ["Tracing", "P50 / P99 latency"] },
      { name: "ML metrics", details: ["Accuracy", "Precision / Recall", "F1", "ROC-AUC", "Cross-validation"] },
      { name: "SHAP", details: ["Feature attribution"] },
    ],
  },
  {
    step: "05",
    title: "Ship",
    summary: "Async APIs, containers, and CI/CD.",
    tone: "amber",
    items: ["FastAPI", "asyncio", "Pydantic", "Caching", "Docker", "GCP Cloud Run", "GitHub Actions (CI/CD)"],
  },
];

// The groups in the band under the pipeline.
export const skillGroups: SkillGroup[] = [
  { label: "Interfaces", tone: "blue", items: ["React", "Next.js", "Chrome Extension (MV3)", "Streamlit", "Gradio"] },
  {
    label: "Cloud",
    tone: "amber",
    items: [
      { name: "AWS", details: ["S3", "EC2", "SageMaker", "Bedrock"] },
      { name: "GCP", details: ["Cloud Run", "Cloud SQL", "Artifact Registry"] },
      { name: "Azure", details: ["AI Foundry", "Azure OpenAI Service"] },
    ],
  },
  { label: "Languages", tone: "rose", items: ["Python", "SQL", "JavaScript", "HTML/CSS", "YAML"] },
  { label: "Built with", tone: "cyan", items: ["Claude Code", "OpenAI Codex", "Cursor", "GitHub Copilot", "Git"] },
];

// Text between ** markers renders in bold, so each metric stands out inside its sentence.
export const experiences: Experience[] = [
  {
    id: "exp-ticker",
    status: "Shipped",
    period: "Aug 2025 – May 2026",
    setting: "Venture-backed fintech AI startup · Remote, US",
    role: "Founding AI Engineer",
    company: "Ticker Inc.",
    summary:
      "Took a conversational agentic assistant from prototype to production for 900+ active users, and owned the retrieval, ingestion, and deployment systems behind it.",
    highlights: [
      { kind: "Improved", short: "RAGAS context precision **0.68 → 0.92** at **sub-2s** latency", text: "Raised RAGAS context precision from **0.68 to 0.92** on a 60-query evaluation set with a multi-stage LangGraph retrieval system (MMR, re-ranking), at **sub-2s** end-to-end latency." },
      { kind: "Improved", short: "**89%** lower monthly infrastructure cost", text: "Cut monthly infrastructure cost by **89%** by migrating vector storage from Qdrant and Cloud SQL to MongoDB Atlas." },
      { kind: "Fixed", short: "**40%** less irrelevant retrieval; failures **12% → under 1%**", text: "Cut irrelevant chunk retrieval by **40%** with semantic chunking and asyncio ingestion, and cut ingestion failures from **about 12% to under 1%** with token-bucket rate limiting." },
      { kind: "Shipped", short: "FastAPI + LangGraph backend on GCP Cloud Run, with CI/CD", text: "Deployed the FastAPI + LangGraph backend on GCP Cloud Run with async REST and SSE streaming, with tests and deploys automated in GitHub Actions." },
    ],
    tags: ["Agentic AI", "LLM evaluation", "LangGraph", "LangSmith", "RAG", "Tool calling", "RAGAS", "FastAPI", "GCP Cloud Run", "GitHub Actions"],
    tone: "cyan",
  },
  {
    id: "exp-iu",
    status: "Active",
    period: "Jan 2025 – Present",
    setting: "Dental Healthcare Organization · Remote, US",
    role: "AI/ML Research Assistant",
    company: "Indiana University School of Dentistry",
    summary: "Build explainable clinical machine-learning models and LLM pipelines for a dental research team.",
    highlights: [
      { kind: "Improved", short: "Accuracy **69% → 97%** on **39K** patient records", text: "Raised cross-validated accuracy from **69% to 97%** on **39K** patient records by moving from BioClinicalBERT to XGBoost with SHAP-guided feature selection." },
      { kind: "Added", short: "**40+** clinical features, checked with expert review", text: "Engineered **40+** clinical features and validated them with error analysis, learning curves, and expert-in-the-loop review." },
      { kind: "Shipped", short: "Azure OpenAI pipeline with guardrails, gated by **30** tests", text: "Built an Azure OpenAI pipeline for synthetic-data generation and caries-risk classification, with rule-based guardrails, rollback, and audit logging, gated by a **30-test** suite." },
      { kind: "Secured", short: "**18** PHI field types masked for HIPAA Safe Harbor", text: "Masked **18** PHI field types across the patient records with a SQL de-identification pipeline for HIPAA Safe Harbor compliance." },
    ],
    tags: ["Human-in-the-loop", "Explainable AI", "XGBoost", "SHAP", "Azure AI Foundry", "Langfuse", "LLM guardrails", "Python", "SQL", "Streamlit", "HIPAA"],
    tone: "violet",
  },
  {
    id: "exp-buzz",
    status: "Shipped",
    period: "May 2022 – Jun 2023",
    setting: "Digital marketing agency · India",
    role: "Data Science Intern",
    company: "Buzz Makers",
    summary: "Applied clustering and NLP to audience and content data for the content and marketing teams.",
    highlights: [
      { kind: "Added", short: "**5** behavioral segments from **50K+** engagement events", text: "Built **5** behavioral segments from **50K+** user engagement events with K-Means clustering to guide content targeting." },
      { kind: "Added", short: "LDA content-gap analysis; **15%** more organic traffic", text: "Found content gaps across **10K+** articles with LDA topic modeling, contributing to a **15%** increase in organic traffic." },
      { kind: "Improved", short: "**50%** less reporting effort with an automated pipeline", text: "Cut reporting effort by **50%** with a BeautifulSoup and Google Search Console pipeline." },
    ],
    tags: ["K-Means", "LDA", "NLP", "Python", "BeautifulSoup", "Google Search Console"],
    tone: "green",
  },
];

export interface Education {
  period: string;
  gpa: string;
  // The picture in the white square beside the school name.
  logo: string;
  school: string;
  degree: string;
  location: string;
  coursework: string[];
}

export const education: Education[] = [
  {
    period: "Aug 2023 – May 2025",
    gpa: "3.8 / 4.0",
    logo: "/iu-trident.svg",
    school: "Indiana University",
    degree: "M.S. in Data Science",
    location: "Indiana, United States",
    coursework: [
      "Applied Machine Learning",
      "Data Mining",
      "Big Data Applications",
      "Applied Database Technologies",
      "Image Processing for Medical Applications",
      "Introduction to Statistics",
      "Information Visualization",
      "Social Media Informatics",
    ],
  },
  {
    period: "Aug 2019 – May 2023",
    gpa: "3.8 / 4.0",
    logo: "/rajabai-clock-tower.svg",
    school: "University of Mumbai",
    degree: "B.E. in Information Technology",
    location: "Maharashtra, India",
    coursework: [
      "Artificial Intelligence and Data Science I & II",
      "Information Retrieval Systems",
      "Data Mining and Business Intelligence",
      "Big Data Analytics",
      "Data Structures and Analysis",
      "Database Management Systems",
      "Cloud Computing",
      "Software Engineering",
      "Software Testing and Quality Assurance",
      "DevOps",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "AWS" },
  { name: "Introduction to Model Context Protocol", issuer: "Claude Academy" },
  { name: "Natural Language Processing with Python", issuer: "DataCamp" },
];
