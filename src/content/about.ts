/** About page copy. Demo content — replace during the Content stage. */

export const aboutContent = {
  hero: {
    eyebrow: "About",
    title: "A small senior team for serious AI work.",
    lead: "Orrery Systems is a studio of engineers and designers who build AI systems and the software around them. We keep the team small so the people you meet are the people who build.",
  },

  story: {
    label: "Why we exist",
    paragraphs: [
      "An orrery is a mechanical model of the solar system: many bodies, each on its own path, all driven by one well-made mechanism. We think good AI systems work the same way — specialised parts, clear relationships and a mechanism you can inspect.",
      "We started the studio to build that kind of system: agents and automations that are scoped to a real job, measured before they launch and understandable after they do.",
    ],
  },

  principles: {
    label: "Principles",
    items: [
      {
        title: "Scope narrowly, then widen",
        body: "A system that reliably does one job is worth more than one that occasionally does ten.",
      },
      {
        title: "Measure everything that matters",
        body: "Evaluation suites, traces and cost dashboards are part of the deliverable, not extras.",
      },
      {
        title: "Write it down",
        body: "Decisions, architecture and operating procedures are documented as we go, so nothing lives only in our heads.",
      },
      {
        title: "Be honest about limits",
        body: "If AI is the wrong tool for the problem, we will say so — and suggest what would work better.",
      },
    ],
  },

  engagements: {
    label: "Ways to work together",
    title: "Engagement models",
    items: [
      {
        title: "Discovery sprint",
        body: "A fixed-scope engagement to map a process, test feasibility with real data and produce a costed plan.",
        fit: "When you have a problem but not yet a plan.",
      },
      {
        title: "Build engagement",
        body: "A defined system built and deployed by our team, with evaluation, documentation and handover included.",
        fit: "When the scope is clear and you want it delivered.",
      },
      {
        title: "Embedded team",
        body: "Our engineers work inside your team on an ongoing basis, sharing your tools, rituals and code review.",
        fit: "When you are building AI capability for the long term.",
      },
    ],
  },

  notFor: {
    label: "What we don't do",
    items: [
      "Promise accuracy figures before testing on your data",
      "Build on proprietary platforms you cannot leave",
      "Ship systems without evaluation or monitoring",
    ],
  },
} as const;
