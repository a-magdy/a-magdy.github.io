// Single source for the site's content.

export const person = {
  name: "Ahmed Magdy",
  handle: "ahmed@cph",
  location: "Copenhagen, Denmark",
  positioning:
    "I build developer tools and agent workflows that take the repetitive work off engineering teams.",
};

export const now = {
  updated: "2026-11",
  items: [
    "Agent skills shared between Claude Code and Copilot CLI.",
    "A reproducible Mac setup: desired state vs observed state.",
    "A small VS Code extension.",
  ],
};

export type Project = {
  name: string;
  language: string;
  summary: string;
  url: string;
  note?: string;
};

const gh = (repo: string) => `https://github.com/a-magdy/${repo}`;

export const projects: Project[] = [
  {
    name: "vscode-minimal-file-path",
    language: "TypeScript",
    summary: "Zero-dependency active file path and diff indicator for the status bar.",
    url: gh("vscode-minimal-file-path"),
  },
  {
    name: "skills",
    language: "Shell",
    summary: "Agent skills for long, multi-day sessions, shipped as one plugin to Claude Code and Copilot CLI.",
    url: gh("skills"),
  },
  {
    name: "actions-reusable",
    language: "Shell",
    summary: "Reusable GitHub Actions workflows.",
    url: gh("actions-reusable"),
  },
  {
    name: "mcp-demo",
    language: "Go",
    summary: "A minimal Model Context Protocol server.",
    url: gh("mcp-demo"),
  },
  {
    name: "nginx-reverse-proxy-docker",
    language: "Docker",
    summary: "Companion code for an article.",
    url: gh("nginx-reverse-proxy-docker"),
    note: "2021 · ★9",
  },
];

export const teaching: Project[] = [
  {
    name: "copilot-advanced-training",
    language: "TypeScript",
    summary: "Hands-on GitHub Copilot workshop, advanced track.",
    url: gh("copilot-advanced-training"),
  },
  {
    name: "copilot-intermediate-training",
    language: "TypeScript",
    summary: "Hands-on GitHub Copilot workshop, intermediate track.",
    url: gh("copilot-intermediate-training"),
  },
];

export const contact: { label: string; url: string }[] = [
  { label: "GitHub", url: "https://github.com/a-magdy" },
];
