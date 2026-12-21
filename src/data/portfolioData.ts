export type Lang = "en" | "pt";

export interface ResumeItem {
  id: string;
  roleEn: string;
  rolePt: string;
  focusEn: string;
  focusPt: string;
  fileEn: string;
  filePt: string;
}

export interface ProjectItem {
  id: string;
  categoryEn: string;
  categoryPt: string;
  year: string;
  title: string;
  descriptionEn: string;
  descriptionPt: string;
  tech: string[];
  liveUrl?: string;
  liveLabelEn?: string;
  liveLabelPt?: string;
  codeUrl: string;
  secondaryCodeUrl?: string;
  secondaryLabel?: string;
  previewType: "vantage" | "finai" | "aws" | "pwa";
}

export interface MilestoneItem {
  badge: string;
  tag: string;
  titleEn: string;
  titlePt: string;
  summaryEn: string;
  summaryPt: string;
  tilt: string;
}

export interface SkillGroup {
  titleEn: string;
  titlePt: string;
  items: string[];
}

export const PROFILE_META = {
  name: "Matheus Góes",
  fullName: "Matheus Barbosa Góes",
  email: "mateusg96@hotmail.com",
  phone: "+55 (71) 99286-6218",
  locationEn: "Recife, Brazil · Remote / Hybrid",
  locationPt: "Recife, PE · Remoto / Híbrido",
  githubUsername: "matheusbgoes",
  githubUrl: "https://github.com/matheusbgoes",
  linkedinUrl: "https://www.linkedin.com/in/matheusgoesdev/",
};

// Ready-to-enable LeetCode slot: set `enabled: true` and fill `username` + stats when active.
export const LEETCODE_CONFIG = {
  enabled: false,
  username: "",
  profileUrl: "https://leetcode.com/",
  stats: {
    totalSolved: 0,
    easy: 0,
    medium: 0,
    hard: 0,
    rating: 0,
    globalRank: "-",
    streakDays: 0,
    activeDays: 0,
  },
};

export const RESUMES: ResumeItem[] = [
  {
    id: "backend",
    roleEn: "Backend Developer",
    rolePt: "Desenvolvedor Backend",
    focusEn: "Node.js, Java (Spring Boot), Python, SQL, Docker & Testing",
    focusPt: "Node.js, Java (Spring Boot), Python, SQL, Docker e Testes",
    fileEn: "/resumes/CV_Matheus_Goes_Backend_EN.pdf",
    filePt: "/resumes/CV_Matheus_Goes_Backend.pdf",
  },
  {
    id: "data",
    roleEn: "Data Analyst / Data Engineer",
    rolePt: "Analista / Engenheiro de Dados",
    focusEn: "Python (Pandas), MySQL 8, PostgreSQL, ETL, Power BI & AWS",
    focusPt: "Python (Pandas), MySQL 8, PostgreSQL, ETL, Power BI e AWS",
    fileEn: "/resumes/CV_Matheus_Goes_Data_Engineering_EN.pdf",
    filePt: "/resumes/CV_Matheus_Goes_Engenharia_Dados.pdf",
  },
  {
    id: "ai",
    roleEn: "AI & Cloud Engineer",
    rolePt: "Engenheiro de IA & Cloud",
    focusEn: "RAG, LLMs (Claude, Gemini, MCP), FastAPI, AWS Lambda & Docker",
    focusPt: "RAG, LLMs (Claude, Gemini, MCP), FastAPI, AWS Lambda e Docker",
    fileEn: "/resumes/CV_Matheus_Goes_AI_Cloud_EN.pdf",
    filePt: "/resumes/CV_Matheus_Goes_IA_Cloud.pdf",
  },
];

export const HERO_PHRASES = {
  en: [
    "REST APIs & Node.js",
    "Java 21 & Spring Boot",
    "AWS Lambda & Step Functions",
    "Python, RAG & LLMs",
    "Offline-First PWAs",
  ],
  pt: [
    "APIs REST & Node.js",
    "Java 21 & Spring Boot",
    "AWS Lambda & Step Functions",
    "Python, RAG & LLMs",
    "PWAs Offline-First",
  ],
};

export const MILESTONES: MilestoneItem[] = [
  {
    badge: "Hemobrás.",
    tag: "PRODUCTION · JUL 2026 – PRESENT",
    titleEn: "IT Systems Modernization",
    titlePt: "Modernização de Sistemas",
    summaryEn:
      "Collaborating with the IT team (GTIC) to migrate a 56-table legacy Java/Servlets platform to Node.js, TypeScript, MySQL 8 & Next.js with JWT/RBAC, 60+ API/E2E checks and Docker/Nginx TLS.",
    summaryPt:
      "Atuação junto à equipe de TI (GTIC) na migração de legado Java/Servlets (56 tabelas ACID) para Node.js, TypeScript, MySQL 8 e Next.js com JWT/RBAC, 60+ testes API/E2E e Docker/Nginx TLS.",
    tilt: "-rotate-2",
  },
  {
    badge: "Anthropic.",
    tag: "18 OFFICIAL COURSES · 2026",
    titleEn: "Claude API & MCP",
    titlePt: "Claude API & MCP",
    summaryEn:
      "Completed Anthropic's official 18-course curriculum covering Claude API, Model Context Protocol (MCP) servers/clients, Claude Code, Amazon Bedrock & Google Vertex AI.",
    summaryPt:
      "Conclusão da trilha oficial completa da Anthropic (18 certificações): Claude API, Model Context Protocol (MCP), Claude Code, Amazon Bedrock e Google Vertex AI.",
    tilt: "rotate-2",
  },
  {
    badge: "Google AI.",
    tag: "CERTIFICATE -> PRODUCTION · 2026",
    titleEn: "Applied GenAI & RAG",
    titlePt: "IA Generativa & RAG",
    summaryEn:
      "Translated Google AI Professional Certificate prompt governance directly into FinAI—a live Gemini RAG conversational app with guardrails and session bounds.",
    summaryPt:
      "Certificado Profissional Google IA aplicado diretamente no FinAI — assistente financeiro com RAG local, Google Gemini, guardrails e deploy ativo.",
    tilt: "-rotate-1",
  },
  {
    badge: "AWS.",
    tag: "SERVERLESS & DATA · 2026",
    titleEn: "Cloud & ETL Bootcamps",
    titlePt: "Cloud & Dados",
    summaryEn:
      "AWS Cloud Fundamentals (GFT/AWS) & Python for Data Analysis (Accenture) turned into event-driven S3 + Lambda + Step Functions pipelines with CloudFormation & unittest CI.",
    summaryPt:
      "Bootcamps DIO/AWS e Accenture transformados em pipelines event-driven com AWS Lambda, S3, Step Functions, CloudFormation e testes unitários no CI.",
    tilt: "rotate-2",
  },
  {
    badge: "Top Light.",
    tag: "9 YEARS LEADERSHIP -> CODE",
    titleEn: "Operations to Engineering",
    titlePt: "Da Gestão ao Código",
    summaryEn:
      "Started programming in commercial management—automating 50k+ rows/month in Python (-65% reporting time), MySQL credit analytics (+18% approvals) and REST billing sync.",
    summaryPt:
      "Início na programação dentro da gestão comercial: scripts Python (+50k registros/mês, -65% tempo), queries MySQL (+18% aprovações PJ) e conciliação via API REST.",
    tilt: "-rotate-2",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vantage-erp",
    categoryEn: "Full Stack & AI Prediction",
    categoryPt: "Full Stack & IA Preditiva",
    year: "2026",
    title: "Vantage ERP (Vantage AI)",
    descriptionEn:
      "Full-stack inventory platform pairing a Java 21 / Spring Boot REST API (immutable Java Records, Swagger/OpenAPI, @RestControllerAdvice, security headers) and PostgreSQL/Supabase with a React + Tailwind UI and Vantage AI stockout horizon alerts, validated by Maven/JUnit GitHub Actions CI.",
    descriptionPt:
      "Plataforma Full Stack de estoque unindo API REST em Java 21 / Spring Boot (Java Records imutáveis, Swagger/OpenAPI, @RestControllerAdvice, headers de segurança) e PostgreSQL/Supabase a uma interface React + Tailwind com alertas preditivos Vantage AI e CI Maven/JUnit.",
    tech: ["Java 21", "Spring Boot", "PostgreSQL", "React", "Docker", "GitHub Actions CI"],
    liveUrl: "https://vantage-erp-backend.onrender.com/",
    liveLabelEn: "Live Demo",
    liveLabelPt: "Demo ao Vivo",
    codeUrl: "https://github.com/matheusbgoes/vantage-erp",
    previewType: "vantage",
  },
  {
    id: "finai",
    categoryEn: "Applied GenAI / RAG",
    categoryPt: "IA Aplicada / RAG",
    year: "2026",
    title: "FinAI Financial Agent",
    descriptionEn:
      "Conversational AI assistant built in Python & Streamlit integrated with Google Gemini API using local RAG over curated fixed-income material, strict prompt guardrails, environment/secret key isolation, and per-session prompt rate protection.",
    descriptionPt:
      "Assistente conversacional em Python e Streamlit integrado à API do Google Gemini usando RAG local sobre base estruturada, guardrails contra alucinação, isolamento de chaves via variáveis de ambiente e limite por sessão.",
    tech: ["Python", "Google Gemini API", "Local RAG", "Streamlit", "Guardrails"],
    liveUrl: "https://finai-matheusgoes.streamlit.app/",
    liveLabelEn: "Live App",
    liveLabelPt: "App ao Vivo",
    codeUrl: "https://github.com/matheusbgoes/FinAI-Agente-de-Inteligencia-Financeira",
    previewType: "finai",
  },
  {
    id: "aws-serverless",
    categoryEn: "Cloud & Serverless Data",
    categoryPt: "Cloud & Dados Serverless",
    year: "2026",
    title: "AWS S3 + Lambda & Step Functions",
    descriptionEn:
      "Event-driven Python pipeline triggered by Amazon S3 uploads into AWS Lambda under least-privilege IAM roles, emitting structured JSON logs to CloudWatch with automated unittest CI—paired with declarative ASL Step Functions state machines and CloudFormation IaC.",
    descriptionPt:
      "Pipeline serverless event-driven em Python conectando gatilhos do Amazon S3 a funções AWS Lambda com logs JSON estruturados no CloudWatch e testes unittest no CI — integrado à orquestração ASL no Step Functions e bucket via CloudFormation.",
    tech: ["Python", "AWS Lambda", "Amazon S3", "Step Functions", "CloudFormation", "unittest"],
    codeUrl: "https://github.com/matheusbgoes/aws-lambda-s3-automation",
    secondaryCodeUrl: "https://github.com/matheusbgoes/meu-workflow-aws-step-functions",
    secondaryLabel: "Step Functions Repo",
    previewType: "aws",
  },
  {
    id: "project-concurso",
    categoryEn: "Offline-First Web App (PWA)",
    categoryPt: "Web App Offline-First (PWA)",
    year: "2026",
    title: "ProjectConcurso (Study PWA)",
    descriptionEn:
      "Zero-backend Progressive Web App featuring a network-first Service Worker (sw.js), isolated localStorage learner profiles, error-driven review modes, weekly performance charts, and a built-in AI prompt pipeline for importing custom .json question packs.",
    descriptionPt:
      "Progressive Web App zero-backend com Service Worker network-first (sw.js), perfis locais isolados, modos focados em revisão de erros, gráficos semanais de acerto e gerador de prompts de IA para importar simulados em .json.",
    tech: ["HTML5", "JavaScript", "PWA", "Service Worker", "localStorage", "JSON Schema"],
    liveUrl: "https://matheusbgoes.github.io/ProjectConcurso/",
    liveLabelEn: "Live PWA",
    liveLabelPt: "Abrir PWA",
    codeUrl: "https://github.com/matheusbgoes/ProjectConcurso",
    previewType: "pwa",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    titleEn: "Backend & APIs",
    titlePt: "Backend & APIs",
    items: [
      "Node.js",
      "TypeScript",
      "Java 21",
      "Spring Boot",
      "Python",
      "Express",
      "FastAPI",
      "Swagger / OpenAPI",
      "JWT & RBAC",
    ],
  },
  {
    titleEn: "Databases & ORM",
    titlePt: "Bancos de Dados & ORM",
    items: [
      "MySQL 8",
      "PostgreSQL",
      "Supabase",
      "Sequelize ORM",
      "JPA / Hibernate",
      "ACID Transactions",
      "FULLTEXT Search",
      "Window Functions & CTEs",
    ],
  },
  {
    titleEn: "Data & Applied AI",
    titlePt: "Dados & IA Aplicada",
    items: [
      "Pandas",
      "ETL Pipelines",
      "Power BI",
      "RAG",
      "Claude API",
      "Google Gemini API",
      "Model Context Protocol (MCP)",
      "Amazon Bedrock",
      "Vertex AI",
    ],
  },
  {
    titleEn: "Cloud & DevOps",
    titlePt: "Cloud & DevOps",
    items: [
      "AWS Lambda",
      "Amazon S3",
      "Step Functions (ASL)",
      "CloudFormation",
      "CloudWatch",
      "Docker & Compose",
      "Nginx (TLS)",
      "GitHub Actions CI",
      "Linux",
    ],
  },
  {
    titleEn: "Frontend & Quality",
    titlePt: "Frontend & Qualidade",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "Streamlit",
      "PWA / Service Worker",
      "JUnit",
      "Jest & unittest",
      "API / E2E Testing",
    ],
  },
];

export const UI_COPY = {
  en: {
    nav: {
      about: "About",
      milestones: "Milestones",
      metrics: "GitHub & Impact",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      role: "BACKEND · DATA ENGINEERING · APPLIED AI",
      ctaResume: "Download Resume",
      ctaProjects: "Selected Work",
    },
    about: {
      eyebrow: "GET TO KNOW ME",
      title: "About Me",
      taglineStart: "I automate. I architect.",
      taglineAccent: "I ship.",
      p1: "Software Developer working in production systems at Hemobrás (GTIC IT Team) while completing my B.S. in Systems Analysis & Development (UNINTER, 2027).",
      p2: "My path into engineering began during 9 years in commercial leadership at Top Light, where I started writing Python scripts, analytical MySQL queries, and REST API syncs to eliminate operational bottlenecks. Today I pair that business context with tested backend services, containers, AWS serverless pipelines, and applied LLM workflows.",
      badges: [
        "Backend Engineer",
        "Data & ETL Pipelines",
        "AWS Serverless",
        "Applied GenAI & RAG",
      ],
      cards: [
        {
          label: "EDUCATION",
          title: "B.S. Systems Analysis & Development",
          sub: "UNINTER University · Expected 2027 · Fluent English (C1)",
        },
        {
          label: "BACKGROUND & EXPERIENCE",
          title: "Hemobrás (IT Intern) · Top Light",
          sub: "Production APIs, 56-table SQL modernization, Docker & commercial Python/SQL automation",
        },
        {
          label: "CURRENT FOCUS",
          title: "Resilient APIs, Data & AI Agents",
          sub: "Node.js, Java/Spring Boot, AWS Lambda/S3, GitHub Actions CI & LLM/MCP workflows",
        },
      ],
    },
    milestones: {
      eyebrow: "CERTIFICATIONS & MILESTONES",
      title: "Every step counts.",
      hint: "Scroll to follow the path",
      endTitle: "Built with discipline.",
      endSub: "THE JOURNEY CONTINUES.",
    },
    metrics: {
      tabGithub: "GitHub",
      tabImpact: "Experience & Impact",
      tabLeetcode: "LeetCode",
      eyebrowGithub: "GITHUB & OPEN SOURCE",
      titleGithub: "GitHub",
      subGithub: "Live repository snapshot and pinned production deliverables.",
      eyebrowImpact: "PRODUCTION TRACK RECORD",
      titleImpact: "Experience & Impact",
      subImpact: "Concrete engineering metrics across corporate IT and prior operations.",
      eyebrowLeetcode: "ALGORITHMS & DSA",
      titleLeetcode: "LeetCode",
      subLeetcode: "Reserved slot ready to connect problem-solving stats once active.",
      heatmapTitle: "Engineering & Commit Cadence",
      heatmapCaption: "Active 2026 shipped deliverables · CI verified",
      switchToImpact: "Impact Breakdown →",
      switchToGithub: "← GitHub Metrics",
      viewGithub: "GitHub Profile",
      pinnedHeading: "Pinned Repositories (5)",
      quoteGithub: '"Code. Test. Ship."',
      quoteImpact: '"Measure what matters."',
      statsLabels: {
        repos: "Public Repositories",
        pinned: "Pinned 2026 Systems",
        demos: "Always-On Live Demos",
        ci: "CI-Validated Pipelines",
      },
    },
    projects: {
      eyebrow: "FEATURED WORK",
      title: "Selected Projects",
      sub: "Deployed applications, cloud automations, and verifiable engineering systems.",
      viewCode: "View Code",
      quote: '"Build. Verify. Iterate."',
    },
    skills: {
      eyebrow: "TOOLS & STACK",
      title: "Skills",
      sub: "Core production technologies I build, test, and deploy with.",
      quote: '"Simple tools, solid systems."',
    },
    contact: {
      eyebrow: "GET IN TOUCH",
      title: "Let's Build Something.",
      sub: "Open to Backend, Data Engineering & Applied AI opportunities (Remote or Hybrid).",
      nameLabel: "Name",
      namePh: "Your name",
      emailLabel: "Email",
      emailPh: "you@company.com",
      subjectLabel: "Subject",
      subjectPh: "Backend / Data / AI opportunity",
      msgLabel: "Message",
      msgPh: "Tell me about the team, stack, or role...",
      sendBtn: "Send Message",
      sendingBtn: "Sending...",
      sentTitle: "Message sent!",
      sentSub: "Thanks for reaching out—I'll reply soon at",
      errorNote: "Direct form blocked by browser? Copy email below or open your mail client.",
      copyHint: "click to copy or mail",
      copied: "Copied to clipboard!",
      quote: '"Good Engineering. Clear Impact."',
      footer: "Created & Developed by Matheus Góes © 2026",
      resumeBtn: "RESUME",
    },
    resumeModal: {
      title: "Select Target Resume",
      sub: "Single-page ATS-calibrated PDFs tailored by track (EN & PT-BR).",
      enBadge: "English (US / Global)",
      ptBadge: "Português (BR)",
      close: "Close",
    },
  },
  pt: {
    nav: {
      about: "Sobre",
      milestones: "Marcos",
      metrics: "GitHub & Impacto",
      projects: "Projetos",
      skills: "Skills",
      contact: "Contato",
    },
    hero: {
      role: "BACKEND · ENGENHARIA DE DADOS · IA APLICADA",
      ctaResume: "Baixar Currículo",
      ctaProjects: "Ver Projetos",
    },
    about: {
      eyebrow: "CONHEÇA MINHA TRAJETÓRIA",
      title: "Sobre Mim",
      taglineStart: "Automatizo. Projeto.",
      taglineAccent: "Entrego.",
      p1: "Desenvolvedor atuando em sistemas em produção na Hemobrás (equipe de TI — GTIC) enquanto concluo a graduação em Análise e Desenvolvimento de Sistemas (UNINTER, 2027).",
      p2: "Minha entrada na tecnologia começou ao longo de 9 anos em liderança comercial na Top Light, criando scripts em Python, consultas analíticas em MySQL e integrações REST para eliminar gargalos operacionais. Hoje uno essa visão de negócio a APIs testadas, containers, pipelines serverless na AWS e sistemas com LLMs.",
      badges: [
        "Desenvolvedor Backend",
        "Dados & Pipelines ETL",
        "Cloud AWS Serverless",
        "IA Aplicada & RAG",
      ],
      cards: [
        {
          label: "FORMAÇÃO",
          title: "Análise e Desenvolvimento de Sistemas",
          sub: "Universidade UNINTER · Conclusão 2027 · Inglês Fluente (C1)",
        },
        {
          label: "EXPERIÊNCIA",
          title: "Hemobrás (Estágio TI) · Top Light",
          sub: "APIs em produção, modernização SQL em 56 tabelas, Docker e automação comercial Python/SQL",
        },
        {
          label: "FOCO ATUAL",
          title: "APIs Resilientes, Dados & Agentes IA",
          sub: "Node.js, Java/Spring Boot, AWS Lambda/S3, GitHub Actions CI e fluxos LLM/MCP",
        },
      ],
    },
    milestones: {
      eyebrow: "CERTIFICAÇÕES & MARCOS",
      title: "Cada passo conta.",
      hint: "Role para acompanhar o caminho",
      endTitle: "Construído com disciplina.",
      endSub: "A JORNADA CONTINUA.",
    },
    metrics: {
      tabGithub: "GitHub",
      tabImpact: "Experiência & Impacto",
      tabLeetcode: "LeetCode",
      eyebrowGithub: "GITHUB & CÓDIGO ABERTO",
      titleGithub: "GitHub",
      subGithub: "Resumo em tempo real do perfil e entregas pinadas de 2026.",
      eyebrowImpact: "RESULTADOS EM PRODUÇÃO",
      titleImpact: "Experiência & Impacto",
      subImpact: "Entregas mensuráveis em TI corporativa e automação operacional.",
      eyebrowLeetcode: "ALGORITMOS & ESTRUTURAS DE DADOS",
      titleLeetcode: "LeetCode",
      subLeetcode: "Espaço reservado pronto para conectar suas estatísticas quando ativar.",
      heatmapTitle: "Cadência de Engenharia & Commits",
      heatmapCaption: "Entregas ativas em 2026 · CI verificado",
      switchToImpact: "Ver Impacto →",
      switchToGithub: "← Métricas GitHub",
      viewGithub: "Perfil no GitHub",
      pinnedHeading: "Repositórios Pinados (5)",
      quoteGithub: '"Código. Teste. Entrega."',
      quoteImpact: '"Meça o que gera impacto."',
      statsLabels: {
        repos: "Repositórios Públicos",
        pinned: "Sistemas Pinados (2026)",
        demos: "Demos Ativas Online",
        ci: "Pipelines com CI Verde",
      },
    },
    projects: {
      eyebrow: "PROJETOS EM DESTAQUE",
      title: "Projetos Selecionados",
      sub: "Aplicações publicadas, automações em nuvem e sistemas com testes automatizados.",
      viewCode: "Ver Código",
      quote: '"Construir. Validar. Evoluir."',
    },
    skills: {
      eyebrow: "FERRAMENTAS & STACK",
      title: "Habilidades",
      sub: "Tecnologias centrais com as quais desenvolvo, testo e coloco sistemas no ar.",
      quote: '"Ferramentas sólidas, entregas reais."',
    },
    contact: {
      eyebrow: "VAMOS CONVERSAR",
      title: "Vamos Construir Algo.",
      sub: "Disponível para oportunidades em Backend, Engenharia de Dados e IA Aplicada (Remoto ou Híbrido).",
      nameLabel: "Nome",
      namePh: "Seu nome",
      emailLabel: "E-mail",
      emailPh: "voce@empresa.com",
      subjectLabel: "Assunto",
      subjectPh: "Oportunidade Backend / Dados / IA",
      msgLabel: "Mensagem",
      msgPh: "Conte sobre a equipe, stack ou vaga...",
      sendBtn: "Enviar Mensagem",
      sendingBtn: "Enviando...",
      sentTitle: "Mensagem enviada!",
      sentSub: "Obrigado pelo contato — responderei em breve via",
      errorNote: "Formulário bloqueado? Copie o e-mail abaixo ou envie diretamente.",
      copyHint: "clique para copiar ou abrir e-mail",
      copied: "Copiado para a área de transferência!",
      quote: '"Boa Engenharia. Impacto Real."',
      footer: "Criado e desenvolvido por Matheus Góes © 2026",
      resumeBtn: "CURRÍCULO",
    },
    resumeModal: {
      title: "Escolha o Currículo Ideal",
      sub: "PDFs de 1 página calibrados para ATS por trilha (Inglês e Português).",
      enBadge: "Inglês (Internacional)",
      ptBadge: "Português (BR)",
      close: "Fechar",
    },
  },
} as const;
