/** Home page copy. Presentation lives in src/components/sections. */

export const homeContent = {
  hero: {
    eyebrow: "AI engineering & software design studio",
    titleLead: "AI systems that do",
    titleEmphasis: "real work",
    titleTail: "inside real operations.",
    lead: "We design and build agentic AI, multi-agent architectures and the software around them — scoped to one job, evaluated before launch and observable once it runs.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "See what we build", href: "/services" },
  },

  statement: {
    label: "The gap we close",
    body: "Demos are easy. The hard part is an AI system that handles messy inputs, respects permissions, explains its decisions and keeps working after the model is updated.",
    emphasis: "That is the part we build.",
  },

  servicesIntro: {
    label: "Services",
    title: "Four ways we help",
    body: "Most engagements combine two or more. We will recommend the smallest scope that solves the problem.",
  },

  architecture: {
    label: "Architecture",
    title: "How a multi-agent system runs",
    body: "An orchestrator divides a request between specialist agents, checks their work and asks a person before anything consequential happens. Every step is traced.",
    steps: [
      {
        id: "request",
        title: "Request",
        body: "A ticket, email or API call arrives with a goal and context.",
      },
      {
        id: "orchestrator",
        title: "Orchestrator",
        body: "Plans the work, assigns it to specialists and enforces budgets and timeouts.",
      },
      {
        id: "agents",
        title: "Specialist agents",
        body: "Research, tool-use and drafting agents work in parallel through typed contracts.",
      },
      {
        id: "review",
        title: "Review",
        body: "A checking agent validates outputs against rules and evaluation criteria.",
      },
      {
        id: "approval",
        title: "Human approval",
        body: "Consequential actions wait for a person. Low-risk actions proceed automatically.",
      },
      {
        id: "systems",
        title: "Systems of record",
        body: "Results are written back to your CRM, ERP or data store with a full audit trail.",
      },
    ],
  },

  process: {
    label: "Process",
    title: "From first conversation to production",
    steps: [
      {
        title: "Discovery",
        body: "We map the process, collect real examples and agree what success looks like in measurable terms.",
        output: "Written scope and evaluation criteria",
      },
      {
        title: "Prototype",
        body: "We build the riskiest part first and test it against your examples before committing to the full build.",
        output: "Working prototype and evaluation results",
      },
      {
        title: "Build",
        body: "Short increments, shared repository, weekly demos. Evaluation and observability are built in from the start.",
        output: "Production system in your environment",
      },
      {
        title: "Operate & hand over",
        body: "Supported rollout, tuning from real usage, then a documented handover to your team.",
        output: "Runbooks, dashboards and trained owners",
      },
    ],
  },

  capabilities: {
    label: "Technical capabilities",
    title: "The stack behind the work",
    groups: [
      {
        title: "Models",
        items: ["Frontier and open-weight LLMs", "Embeddings and rerankers", "Vision and document models"],
      },
      {
        title: "Orchestration",
        items: ["Tool use and MCP servers", "Supervisor and graph patterns", "Durable workflows"],
      },
      {
        title: "Data",
        items: ["Retrieval pipelines", "Postgres and pgvector", "Permission-aware search"],
      },
      {
        title: "Quality",
        items: ["Evaluation suites", "Tracing and cost monitoring", "Red-team testing"],
      },
      {
        title: "Software",
        items: ["TypeScript, Next.js, React", "Node.js and Python services", "Docker and CI/CD"],
      },
      {
        title: "Safety",
        items: ["Approval workflows", "Input and output validation", "Audit logging"],
      },
    ],
  },

  principles: {
    label: "How we work",
    items: [
      {
        title: "Evaluation before opinion",
        body: "We decide with test results, not impressions from a demo.",
      },
      {
        title: "The smallest system that works",
        body: "Fewer agents, fewer dependencies, fewer surprises.",
      },
      {
        title: "You own everything",
        body: "Code, prompts, evaluation data and documentation live in your accounts.",
      },
    ],
  },
} as const;
