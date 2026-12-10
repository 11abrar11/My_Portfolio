export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  logoSrc: string;
  logoAlt: string;
  badgeSuffix?: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  logoSrc: string;
  logoAlt: string;
  period: string;
  metric: string;
}

export interface CredentialEntry {
  id: string;
  title: string;
  issuer: string;
  logoSrc: string;
  logoAlt: string;
  detailLabel: string;
  detailValue: string;
  verifyUrl?: string;
}

export const WORK_EXPERIENCE: ExperienceEntry[] = [
  {
    id: "pp5-ai-intern",
    role: "Artificial Intelligence Intern",
    company: "PP5 Media Solutions",
    logoSrc: "/logos/pp5.png",
    logoAlt: "PP5 Media Solutions logo",
    badgeSuffix: "Media Solutions",
    period: "Jun 2026 – Dec 2026",
    highlights: [
      "Engineered full-stack software, internal workflow systems, and AI business automation using Python, FastAPI, Next.js, TypeScript, and PostgreSQL.",
      "Authored Product Requirements Documents (PRDs), Technical Requirements Documents (TRDs), application flow diagrams, and relational database schemas.",
      "Built and deployed the PP5 Media Solutions website (Next.js, TypeScript, EmailJS, Netlify) along with SMTP international client outreach automation.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Netlify"],
  },
  {
    id: "prinston-ds-intern",
    role: "Data Science Intern",
    company: "Prinston Smart Engineers",
    logoSrc: "/logos/prinston.png",
    logoAlt: "Prinston Smart Engineers logo",
    period: "Jan 2026 – May 2026",
    highlights: [
      "Led a 5-intern engineering team building Startup Success Prediction on ~900 U.S. Kaggle startup records.",
      "Built Python data preprocessing pipelines and evaluated XGBoost, Random Forest, and SVM classifiers.",
      "Co-developed an interactive Streamlit web application for live inference and model evaluation.",
    ],
    stack: ["Python", "XGBoost", "Random Forest", "SVM", "Scikit-learn", "Streamlit"],
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: "btech-cse",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "HKBK College of Engineering · VTU, Bengaluru",
    logoSrc: "/logos/hkbk.jpeg",
    logoAlt: "HKBK College of Engineering logo",
    period: "2022 – 2026",
    metric: "CGPA: 8.13",
  },
  {
    id: "puc-pcmc",
    degree: "Pre-University (PCMC)",
    institution: "Falcon PU College",
    logoSrc: "/logos/falcon.webp",
    logoAlt: "Falcon Group of Institutions logo",
    period: "2020 – 2022",
    metric: "Score: 84%",
  },
  {
    id: "sslc",
    degree: "Secondary Education (SSLC)",
    institution: "New Noble English High School",
    logoSrc: "/logos/new-noble.jpg",
    logoAlt: "New Noble High School logo",
    period: "Completed 2020",
    metric: "Score: 86.56%",
  },
];

export const VERIFIED_CREDENTIALS: CredentialEntry[] = [
  {
    id: "google-ai-cert",
    title: "Google AI Professional Certificate",
    issuer: "Google",
    logoSrc: "/logos/google.svg",
    logoAlt: "Google logo",
    detailLabel: "Credential ID",
    detailValue: "072FTPFQ5F2G",
    verifyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/072FTPFQ5F2G",
  },
  {
    id: "ibm-rag-agentic-cert",
    title: "IBM RAG and Agentic AI Professional Certificate",
    issuer: "IBM",
    logoSrc: "/logos/ibm.svg",
    logoAlt: "IBM logo",
    detailLabel: "Credential ID",
    detailValue: "7UWVUXOW6YJM",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/7UWVUXOW6YJM",
  },
  {
    id: "duolingo-english",
    title: "Duolingo English Test",
    issuer: "Duolingo",
    logoSrc: "/logos/duolingo.svg",
    logoAlt: "Duolingo logo",
    detailLabel: "Verified Score",
    detailValue: "130",
  },
];
