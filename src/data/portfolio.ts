export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  levelCode: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  highlights: string[];
  architecture: string[];
  metrics: ProjectMetric[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  accent: "mint" | "pink" | "violet";
}

export interface SkillGroup {
  id: string;
  title: string;
  weaponClass: string;
  accent: "mint" | "pink" | "violet" | "gold";
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badgeCode: string;
  summary: string;
  accent: "mint" | "pink" | "violet" | "gold";
}

export const SITE_CONFIG = {
  name: "Karina Deshmukh",
  shortHandle: "KD.SYS",
  role: "Software Developer | Java, Spring Boot & Full-Stack",
  tagline: "Backend Systems, AI Infrastructure & Full-Stack Engineering",
  location: "Pune, India",
  email: "karinavd294@gmail.com",
  github: "https://github.com/karinadeshmukh",
  linkedin: "https://linkedin.com/in/karina-deshmukh",
  website: "https://karinadeshmukh.github.io/Portfolio",
  cgpa: "8.37 / 10",
  university: "MIT ADT University, Pune",
  degree: "B.Tech in Computer Science",
  studyPeriod: "Aug 2023 – Present",
  availability: "Open to SDE / Backend & AI Infra Roles",
  summary:
    "B.Tech Computer Science student (CGPA 8.37/10) building production-style backend and AI-integrated systems with Java, Spring Boot, Spring Cloud Gateway, FastAPI, PostgreSQL, Redis, and MongoDB. Built an LLM gateway with per-tenant rate limits, monthly token budgets, semantic caching, and model fallback; an AI pull-request risk analyzer integrated with GitHub webhooks; and a multi-tenant hiring platform with hybrid resume matching.",
};

export const HERO_STATS = [
  { label: "B.Tech CGPA", value: "8.37/10", note: "MIT ADT Pune" },
  { label: "AI & Backend Systems", value: "3", note: "Dockerized Flagships" },
  { label: "Semantic Cache Hit", value: "35%", note: "200 Test Prompts" },
  { label: "Resume Match Speed", value: "~82ms", note: "Hybrid TF-IDF + MiniLM" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "llm-gateway",
    levelCode: "BOSS 01",
    title: "LLM Gateway with Token Budgets",
    subtitle: "Multi-Tenant AI Governance Platform",
    category: "AI Infrastructure & Distributed Backend",
    summary:
      "Multi-tenant gateway in front of 3 LLM providers built with Spring Cloud Gateway and Spring Security, issuing hashed API keys per tenant with real-time quota enforcement and semantic caching.",
    highlights: [
      "Built a multi-tenant gateway in front of 3 LLM providers using Spring Cloud Gateway and Spring Security, issuing hashed API keys per tenant and isolating usage, quotas, and logs across 5 test tenants.",
      "Enforced per-tenant rate limits (Redis token bucket, 60 req/min) and monthly token budgets with real-time metering—returning HTTP 429 before any model cost is incurred.",
      "Added a semantic cache (Redis / pgvector, cosine similarity ≥ 0.92) answering repeated prompts without calling a model, achieving a 35% cache hit rate on 200 test prompts.",
      "Configured Resilience4j circuit breaker, retry, and timeout with automatic fallback across 3 models when one fails, plus a Micrometer, Prometheus, and Grafana observability dashboard across 5 Docker Compose services.",
    ],
    architecture: [
      "Spring Cloud Gateway + Spring Security (Hashed Tenant API Keys)",
      "Redis Token Bucket (60 RPM) + Monthly Token Budget Guard (HTTP 429)",
      "Semantic Cache (Redis / pgvector ≥ 0.92 cosine similarity)",
      "Resilience4j Circuit Breaker + 3-Provider Model Fallback",
      "Micrometer → Prometheus → Grafana Telemetry (5 Docker Services)",
    ],
    metrics: [
      { label: "Cache Hit Rate", value: "35%" },
      { label: "Rate Limit", value: "60 RPM" },
      { label: "LLM Providers", value: "3 Models" },
      { label: "Docker Services", value: "5" },
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Spring Cloud Gateway",
      "Spring Security",
      "Resilience4j",
      "Redis",
      "pgvector",
      "PostgreSQL",
      "Micrometer",
      "Prometheus",
      "Grafana",
      "Docker",
    ],
    githubUrl: "https://github.com/karinadeshmukh",
    accent: "mint",
  },
  {
    id: "pr-risk-analyzer",
    levelCode: "BOSS 02",
    title: "PR Risk Analyzer",
    subtitle: "AI-Powered Pull Request Security & Risk Review",
    category: "DevSecOps & AI Code Intelligence",
    summary:
      "Automated pull request analysis platform using Spring Boot, Spring AI, and Gemini API to scan GitHub code diffs for security vulnerabilities, code quality issues, and bugs.",
    highlights: [
      "Developed an AI pull request analysis platform with Spring Boot, Spring AI, and Gemini API reviewing code diffs for 3 issue types: security vulnerabilities, code quality issues, and potential bugs.",
      "Integrated GitHub REST API and webhooks to detect pull request events automatically, fetch code diffs, and post AI-generated review comments with risk descriptions and recommended fixes.",
      "Implemented automated risk scoring (0–100) with 4 severity levels (Critical, High, Medium, Low) tested on 25 sample PRs, backed by 8 REST endpoints and a PostgreSQL schema via Spring Data JPA.",
      "Added Redis caching keyed by commit SHA to skip unchanged diffs, request validation, centralized exception handling, and 3-service Docker Compose orchestration.",
    ],
    architecture: [
      "GitHub Webhooks + REST API Diff Ingestion",
      "Spring AI + Gemini API (Security, Quality & Bug Review)",
      "Risk Scoring Engine (0–100) across 4 Severity Tiers",
      "Redis Commit-SHA Cache + 8 REST Endpoints (PostgreSQL / JPA)",
    ],
    metrics: [
      { label: "Risk Scale", value: "0–100" },
      { label: "Sample PRs", value: "25 Tested" },
      { label: "REST Endpoints", value: "8" },
      { label: "Docker Services", value: "3" },
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "Gemini API",
      "PostgreSQL",
      "Redis",
      "GitHub REST API",
      "Spring Data JPA",
      "Docker",
    ],
    githubUrl: "https://github.com/karinadeshmukh",
    accent: "pink",
  },
  {
    id: "autorecruit-ai",
    levelCode: "BOSS 03",
    title: "AutoRecruit AI",
    subtitle: "Multi-Tenant Recruitment & ATS Platform",
    category: "Full-Stack Next.js 15 & NLP Matching",
    summary:
      "Multi-tenant hiring and ATS platform combining Next.js 15 RBAC with a FastAPI NLP engine that parses PDF/DOCX resumes and ranks candidates in ~82 ms.",
    highlights: [
      "Built a multi-tenant hiring platform with tenant-scoped data and role-based access for 4 user roles (Auth.js JWT and Next.js middleware), tested with 12 companies, 19 jobs, and 24 applications.",
      "Developed a FastAPI REST API parsing PDF and DOCX resumes and ranking candidates with hybrid TF-IDF + MiniLM cosine similarity matching in ~82 ms per request (8 test resumes).",
      "Designed a 3-provider LLM layer with automatic fallback and an 8-stage hiring pipeline featuring 4 auto-graded quizzes to automate candidate screening.",
      "Containerized 3 services (Next.js web app, FastAPI matching API, and MongoDB) with Docker Compose and deployed the frontend on Vercel.",
    ],
    architecture: [
      "Next.js 15 + TypeScript + Auth.js JWT Middleware (4 RBAC Roles)",
      "FastAPI Resume Parser (PDF/DOCX) + TF-IDF & MiniLM Hybrid Scorer",
      "3-Provider LLM Layer + 8-Stage Pipeline with 4 Auto-Graded Quizzes",
      "MongoDB + Docker Compose (3 Services) + Vercel Deployment",
    ],
    metrics: [
      { label: "Match Latency", value: "~82 ms" },
      { label: "User Roles", value: "4 RBAC" },
      { label: "Hiring Stages", value: "8 Stages" },
      { label: "Test Dataset", value: "12 Cos / 19 Jobs" },
    ],
    tech: [
      "Next.js 15",
      "TypeScript",
      "MongoDB",
      "Auth.js",
      "Python",
      "FastAPI",
      "Sentence-Transformers",
      "Docker",
    ],
    githubUrl: "https://github.com/karinadeshmukh",
    accent: "violet",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    weaponClass: "PRIMARY WEAPONS",
    accent: "mint",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    weaponClass: "CORE ENGINE",
    accent: "pink",
    items: [
      "Spring Boot",
      "Spring Security",
      "Spring Cloud Gateway",
      "Spring Data JPA",
      "Spring AI",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "JWT",
      "Auth.js",
      "RBAC",
    ],
  },
  {
    id: "ai-data",
    title: "AI, NLP & Databases",
    weaponClass: "ARCANE TECH",
    accent: "violet",
    items: [
      "Gemini API",
      "Semantic Caching",
      "Sentence-Transformers",
      "scikit-learn",
      "TF-IDF",
      "Cosine Similarity",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "pgvector",
      "Mongoose",
    ],
  },
  {
    id: "reliability",
    title: "Reliability, Frontend & Ops",
    weaponClass: "ARMOR & SHIELD",
    accent: "gold",
    items: [
      "Resilience4j",
      "Rate Limiting",
      "Circuit Breaker",
      "Micrometer",
      "Prometheus",
      "Grafana",
      "Multi-Tenancy",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Docker",
      "Docker Compose",
      "GitHub Webhooks",
      "Postman",
      "Vercel",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "gcp-genai-leader",
    title: "Generative AI Leader",
    issuer: "Google Cloud",
    badgeCode: "GCP-01",
    summary:
      "Generative AI fundamentals, LLM capabilities, prompt design, and responsible AI deployment in enterprise workflows.",
    accent: "mint",
  },
  {
    id: "google-ai-essentials",
    title: "Google AI Essentials",
    issuer: "Google",
    badgeCode: "GGL-02",
    summary:
      "Applied AI tooling, structured prompt engineering, and responsible AI practices for software productivity.",
    accent: "pink",
  },
  {
    id: "ibm-docker",
    title: "Introduction to Containers with Docker",
    issuer: "IBM",
    badgeCode: "IBM-03",
    summary:
      "Container architecture, multi-stage Dockerfiles, image optimization, and containerized microservice workflows.",
    accent: "violet",
  },
  {
    id: "ibm-java",
    title: "Java Programming Fundamentals",
    issuer: "IBM",
    badgeCode: "IBM-04",
    summary:
      "Core Java syntax, control flow, methods, classes, and object-oriented software engineering principles.",
    accent: "gold",
  },
];
