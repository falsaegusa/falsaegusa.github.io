/**
 * Site content. Edit these arrays to update the portfolio — no component
 * changes needed. Projects are anonymized case studies of real client / SaaS
 * work (no client names or private links).
 */

export const profile = {
  name: 'Dean Albert M. Jadormeo',
  shortName: 'Dean Jadormeo',
  role: 'Full-Stack Developer',
  tagline: 'I build web apps top to bottom — from the database to the pixel.',
  intro:
    "I'm a 21-year-old full-stack developer who ships production web applications end to end: React and TypeScript on the front, Laravel and PHP on the back, and everything in between. I care about clean architecture, small honest diffs, and interfaces people actually enjoy using.",
  intro2:
    "I live on the terminal — every machine I own runs Arch Linux — and I develop AI-first, pairing with coding agents to move faster without letting quality slip. I treat AI as a power tool: great leverage in the hands of someone who knows exactly what they want the code to do.",
  intro3:
    "Off the clock I run my own home lab: a self-hosted Linux server where I stand up dev environments, host tooling, and keep AI agents running on hardware I control end to end. If it plugs in, I'd rather own the whole stack.",
  location: 'Philippines',
  // Public-facing links. LinkedIn is a placeholder — swap in your real URL.
  links: {
    github: 'https://github.com/falsaegusa',
    linkedin: 'https://www.linkedin.com/in/your-linkedin-handle',
    // Drop your CV at public/dean-jadormeo-cv.pdf to enable the download button.
    cv: '/dean-jadormeo-cv.pdf',
  },
}

export type Project = {
  title: string
  blurb: string
  description: string
  tags: string[]
  highlights: string[]
  kind: string
}

export const projects: Project[] = [
  {
    title: 'Multi-Tenant Accounting SaaS',
    kind: 'Client · SaaS platform',
    blurb:
      'A full accounting suite — invoicing, quotes, credit notes, bank reconciliation and financial reporting for small businesses.',
    description:
      'Led front-end development on a large multi-tenant accounting platform. Built dozens of complex flows: invoice / quote / credit-note lifecycles, bank reconciliation, aged receivables & payables, and rich financial reports with PDF and Excel export. Integrated a third-party accounting API for two-way sync.',
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'TanStack Query', 'Zustand', 'Laravel', 'MariaDB', 'Redis'],
    highlights: [
      'Reusable data-table, modal and form primitives on Radix / shadcn',
      'Schema-validated forms with React Hook Form + Zod',
      'Client-side PDF & spreadsheet generation for statements and reports',
    ],
  },
  {
    title: 'Practice Management Platform',
    kind: 'Client · Companion app',
    blurb:
      'A companion workspace for accounting practices — scheduling, task tracking and real-time collaboration across teams.',
    description:
      'Built the management-facing companion to the accounting SaaS, sharing a component and design system with it. Added real-time updates over WebSockets so team members see changes live, plus reporting dashboards and document generation.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Laravel Echo', 'Pusher', 'Recharts', 'Laravel', 'PHP'],
    highlights: [
      'Live updates via Laravel Echo + Pusher',
      'Interactive dashboards and charts',
      'Shared UI kit kept in sync with the sibling product',
    ],
  },
  {
    title: 'Organization & Community Web App',
    kind: 'Client · Web app + CI/CD',
    blurb:
      'A management portal for a community organization — member records, rich content editing and self-serve admin.',
    description:
      'Delivered a server-rendered React app on Laravel + Inertia, from member and organization management to a rich-text content editor. Owned the deploy pipeline: pushes to main auto-deploy to production via GitHub Actions.',
    tags: ['Laravel', 'Inertia', 'React', 'TypeScript', 'Tailwind', 'TipTap', 'GitHub Actions'],
    highlights: [
      'SSR-style UX with Inertia — no separate API layer to maintain',
      'TipTap rich-text editing for admin content',
      'Zero-touch production deploys on push to main',
    ],
  },
  {
    title: 'Cross-Platform Mobile App',
    kind: 'Side project',
    blurb:
      'A mobile application exploring native-feeling UX from a single shared codebase.',
    description:
      'A personal project extending my full-stack work onto mobile — sharing types and API contracts with a web backend and focusing on smooth, native-feeling interactions.',
    tags: ['React', 'TypeScript', 'Mobile'],
    highlights: [
      'Shared types and API contracts with the backend',
      'Focus on performance and native-feeling motion',
    ],
  },
]

export type SkillGroup = { label: string; skills: string[] }

export const skillGroups: SkillGroup[] = [
  {
    label: 'Front-End',
    skills: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix / shadcn', 'TanStack Query', 'Zustand', 'React Hook Form', 'Zod'],
  },
  {
    label: 'Back-End',
    skills: ['Laravel', 'PHP', 'Inertia', 'REST APIs', 'MariaDB / MySQL', 'Redis', 'WebSockets'],
  },
  {
    label: 'Tooling & Ops',
    skills: ['Arch Linux', 'Self-hosting / Home lab', 'Git', 'GitHub Actions', 'Docker', 'CI/CD', 'Bash'],
  },
  {
    label: 'AI-Augmented Dev',
    skills: ['Claude Code', 'AI pair-programming', 'Agentic workflows', 'Prompt engineering', 'LLM tooling'],
  },
]

export const stats: Array<{ value: string; label: string }> = [
  { value: '4+', label: 'Production apps shipped' },
  { value: 'Full', label: 'Stack, top to bottom' },
  { value: '21', label: 'And already shipping' },
]
