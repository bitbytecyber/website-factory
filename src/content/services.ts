/**
 * Service content. Pages under /services/[slug] are generated from this list,
 * so adding a service is a content change, not a code change.
 *
 * Content rules (see agents/copywriter-agent.md): no invented clients, metrics,
 * awards or testimonials. Describe what we do, how, and what the client owns.
 */

export type ServiceSlug = "agentic-ai" | "multi-agent-systems" | "ai-automation" | "software-engineering";

export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  /** Heading for the closing call-to-action band. */
  ctaTitle: string;
  /** One sentence used on listing pages and as the meta description. */
  summary: string;
  headline: string;
  intro: string;
  signals: string[];
  deliverables: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  stack: string[];
  handover: string[];
  faqs: { question: string; answer: string }[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "agentic-ai",
    index: "01",
    title: "Agentic AI solutions",
    shortTitle: "Agentic AI",
    ctaTitle: "Have a job an agent should own?",
    summary:
      "AI agents that plan, use your tools and complete multi-step work — built with the guardrails, evaluation and observability that production demands.",
    headline: "Agents that finish the job, not just answer the question.",
    intro:
      "An agent is useful when it can take a goal, break it into steps, call the right systems and know when to stop or ask. We design agents around a specific job in your operation, wire them into the tools that job already uses, and make every decision they take inspectable.",
    signals: [
      "Your team spends hours moving information between systems that each have an API.",
      "A chatbot pilot answered questions well but could not actually do anything.",
      "You need an AI workflow that a compliance or security reviewer can sign off on.",
      "Prototype agents work in demos but fail unpredictably on real inputs.",
    ],
    deliverables: [
      {
        title: "Task and tool design",
        body: "A written specification of the agent's job, the tools it may call, the permissions each tool needs and the points where a person must approve.",
      },
      {
        title: "Production agent service",
        body: "The agent runtime, tool integrations and memory, deployed in your environment with structured logs for every step it takes.",
      },
      {
        title: "Evaluation harness",
        body: "A repeatable test suite of real and synthetic cases, so model or prompt changes are measured before they reach users.",
      },
      {
        title: "Guardrails and fallbacks",
        body: "Input and output validation, spending and rate limits, and clear escalation paths when the agent is uncertain.",
      },
    ],
    approach: [
      {
        title: "Map the job",
        body: "We sit with the people who do the work today and document inputs, decisions, systems and failure modes.",
      },
      {
        title: "Prove the hard step",
        body: "Before building the full system, we prototype the step most likely to fail and test it against real examples.",
      },
      {
        title: "Build with evaluation first",
        body: "The evaluation suite is written alongside the agent, and every iteration is scored against it.",
      },
      {
        title: "Ship behind controls",
        body: "Rollout starts in shadow or approval mode and widens only as the logs support it.",
      },
    ],
    stack: [
      "Claude, GPT and open-weight models",
      "Model Context Protocol (MCP)",
      "TypeScript and Python agent runtimes",
      "Postgres, pgvector and object storage",
      "OpenTelemetry tracing",
    ],
    handover: [
      "Source code in your repository",
      "Architecture and runbook documentation",
      "The evaluation suite and its datasets",
      "Dashboards for cost, latency and outcomes",
    ],
    faqs: [
      {
        question: "Which model do you use?",
        answer:
          "Whichever performs best on your evaluation suite within your cost, latency and data-residency constraints. Agents are built so the model can be swapped without rewriting the system.",
      },
      {
        question: "Can the agent act without human approval?",
        answer:
          "Only where you decide it should. We define approval points per action, and most systems start with a person approving every consequential step.",
      },
      {
        question: "Where does our data go?",
        answer:
          "That is decided in the first week and documented. We can deploy inside your cloud account, use providers with zero-retention agreements, or run open-weight models on your infrastructure.",
      },
    ],
    related: ["multi-agent-systems", "ai-automation"],
  },
  {
    slug: "multi-agent-systems",
    index: "02",
    title: "Multi-agent systems",
    shortTitle: "Multi-agent",
    ctaTitle: "Planning a multi-agent system?",
    summary:
      "Architectures where specialised agents divide complex work — with an orchestrator, explicit contracts between agents and traceable handoffs.",
    headline: "Specialists that coordinate, with a conductor you can audit.",
    intro:
      "Some work is too broad for one agent: research, drafting, checking and filing each need different context and tools. A multi-agent system splits that work across specialised agents with typed handoffs, so each part can be tested, improved and replaced on its own.",
    signals: [
      "A single agent's prompt has grown into an unmaintainable wall of instructions.",
      "The work naturally divides into stages owned by different teams.",
      "You need parallel research or review across many documents or sources.",
      "Quality depends on one agent checking another's output.",
    ],
    deliverables: [
      {
        title: "System architecture",
        body: "Agent roles, the orchestration pattern (pipeline, supervisor or graph), shared state and the contracts between agents.",
      },
      {
        title: "Orchestrator and agents",
        body: "The coordinating service and each specialised agent, with retries, timeouts and budget limits at every handoff.",
      },
      {
        title: "Trace explorer",
        body: "A view of every run showing which agent did what, with which inputs, so failures can be located in minutes.",
      },
      {
        title: "Per-agent evaluations",
        body: "Tests for each role and for the system end to end, so an improvement in one agent never silently breaks another.",
      },
    ],
    approach: [
      {
        title: "Decompose the work",
        body: "We split the process into roles only where the split earns its complexity; fewer agents is usually better.",
      },
      {
        title: "Define the contracts",
        body: "Each handoff gets a schema. Agents exchange structured data, not free text, wherever possible.",
      },
      {
        title: "Build the conductor",
        body: "The orchestrator owns sequencing, state, budgets and escalation, and is deliberately the simplest part of the system.",
      },
      {
        title: "Observe and tune",
        body: "With tracing in place, we tune the slowest and least reliable roles first, using evaluation data rather than intuition.",
      },
    ],
    stack: [
      "Supervisor, pipeline and graph orchestration",
      "Typed agent contracts (JSON Schema, Zod, Pydantic)",
      "Durable workflow engines",
      "Queue-based parallelism",
      "Distributed tracing",
    ],
    handover: [
      "Architecture decision records",
      "Agent role specifications",
      "Trace explorer and alerting",
      "End-to-end and per-agent test suites",
    ],
    faqs: [
      {
        question: "When is a multi-agent system the wrong choice?",
        answer:
          "When one well-tooled agent can do the job. Every extra agent adds latency, cost and failure points, so we recommend the smallest system that meets the requirement.",
      },
      {
        question: "Which framework do you build on?",
        answer:
          "We choose per project and often use a thin orchestration layer of our own on top of a durable workflow engine, so you are not locked into a fast-moving framework.",
      },
    ],
    related: ["agentic-ai", "software-engineering"],
  },
  {
    slug: "ai-automation",
    index: "03",
    title: "AI workflow automation",
    shortTitle: "AI automation",
    ctaTitle: "Which process should run itself first?",
    summary:
      "Automation for document-heavy, judgement-heavy processes — intake, classification, extraction, routing and drafting — connected to the systems you already run.",
    headline: "Take the repetitive judgement out of everyday operations.",
    intro:
      "Many processes are almost automatable: the steps are clear, but each one needs someone to read a document, make a small decision and type it somewhere else. We automate those steps with language models and conventional code, keeping people in the loop where the decision matters.",
    signals: [
      "Emails, PDFs or forms are re-keyed into a CRM, ERP or ticketing system.",
      "Requests are triaged by hand before anyone can work on them.",
      "Teams write similar documents from the same sources every week.",
      "Previous rule-based automation broke on real-world variation.",
    ],
    deliverables: [
      {
        title: "Process map and automation plan",
        body: "Which steps to automate, which to assist and which to leave alone, with the reasoning written down.",
      },
      {
        title: "Integrated workflows",
        body: "Production pipelines connected to your inbox, document stores and business systems through their official APIs.",
      },
      {
        title: "Review interface",
        body: "A simple queue where people approve, correct or reject automated work — and where those corrections improve the system.",
      },
      {
        title: "Operational reporting",
        body: "Volumes, exception rates and processing times, so you can see what the automation is doing.",
      },
    ],
    approach: [
      {
        title: "Observe the process",
        body: "We collect real samples, including the awkward ones, before deciding what to automate.",
      },
      {
        title: "Automate the boring core",
        body: "We start with the highest-volume, lowest-risk step and put it into production quickly.",
      },
      {
        title: "Widen with evidence",
        body: "Exception data tells us which step to tackle next.",
      },
    ],
    stack: [
      "Document parsing and OCR",
      "Structured extraction with schema validation",
      "Workflow orchestration and queues",
      "CRM, ERP and helpdesk APIs",
      "Human-in-the-loop review queues",
    ],
    handover: [
      "Workflow source and configuration",
      "Exception-handling playbook",
      "Reporting dashboard",
      "Training session for the operating team",
    ],
    faqs: [
      {
        question: "Do we need to replace our existing systems?",
        answer:
          "No. Automation is built around the systems you already use. If a system has no usable API, we will tell you early and propose an alternative.",
      },
      {
        question: "What happens when the model is unsure?",
        answer:
          "Low-confidence items go to the review queue instead of being processed automatically. You choose the thresholds.",
      },
    ],
    related: ["agentic-ai", "software-engineering"],
  },
  {
    slug: "software-engineering",
    index: "04",
    title: "Custom software engineering",
    shortTitle: "Software engineering",
    ctaTitle: "Need the software around the AI?",
    summary:
      "The product, platform and integration engineering around AI systems — web applications, APIs and data pipelines built to be maintained by your team.",
    headline: "The software that makes AI usable, maintainable and safe.",
    intro:
      "A model is a small part of a working AI product. Most of the effort sits in the application, the integrations, the data and the operational tooling around it. We build that software with the same standards we would expect to inherit ourselves.",
    signals: [
      "You need a customer-facing or internal application around an AI capability.",
      "Your AI prototype needs authentication, permissions, billing or audit trails.",
      "Systems need integrating before any AI work can start.",
      "You want a senior team that leaves behind code your engineers are happy to own.",
    ],
    deliverables: [
      {
        title: "Web applications",
        body: "Fast, accessible interfaces built with Next.js, React and TypeScript.",
      },
      {
        title: "APIs and services",
        body: "Well-documented services with tests, typed contracts and sensible failure handling.",
      },
      {
        title: "Data pipelines",
        body: "Ingestion, transformation and retrieval pipelines that keep AI systems supplied with current, permissioned data.",
      },
      {
        title: "Delivery infrastructure",
        body: "CI/CD, infrastructure as code, containerised deployment and monitoring.",
      },
    ],
    approach: [
      {
        title: "Small, frequent releases",
        body: "Working software in front of users early, then improved in short increments.",
      },
      {
        title: "Readable over clever",
        body: "Code is written for the engineers who will maintain it after we leave.",
      },
      {
        title: "Automated quality gates",
        body: "Type checking, linting, tests and accessibility checks run on every change.",
      },
    ],
    stack: [
      "TypeScript, Next.js and React",
      "Node.js and Python services",
      "Postgres and Redis",
      "Docker and infrastructure as code",
      "GitHub Actions CI/CD",
    ],
    handover: [
      "Repository with full history",
      "Architecture overview and onboarding guide",
      "Automated test and deployment pipelines",
      "A paired handover with your engineers",
    ],
    faqs: [
      {
        question: "Do you work alongside our engineers?",
        answer:
          "Yes, and we prefer it. Shared repositories, code review and pairing make the handover gradual rather than a single event.",
      },
      {
        question: "Can you take over an existing codebase?",
        answer:
          "Yes. We start with a short technical review and a written assessment before proposing changes.",
      },
    ],
    related: ["ai-automation", "agentic-ai"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
