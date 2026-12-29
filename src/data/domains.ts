// The domains projects are filtered by. `id` is what goes in the URL
// (/projects?domain=ai-security) and in each project's `domains` frontmatter.
export const domains = [
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    icon: 'lock',
    blurb: 'Software security, fuzzing, vulnerability discovery and privacy engineering.',
  },
  {
    id: 'ai-security',
    label: 'AI Security & Safety',
    icon: 'shield',
    blurb: 'Attacking and defending LLM systems: prompt injection, privacy leakage, agent guardrails and adversarial ML.',
  },
  {
    id: 'ai-engineering',
    label: 'AI Engineering',
    icon: 'sparkles',
    blurb: 'LLM applications built to be measured: agentic retrieval, evaluation harnesses and tool use.',
  },
  {
    id: 'ml-engineering',
    label: 'ML Engineering',
    icon: 'chart',
    blurb: 'Training, evaluating and calibrating models: multimodal foundation models, vision and differential privacy.',
  },
  {
    id: 'decentralized',
    label: 'Decentralized Systems',
    icon: 'nodes',
    blurb: 'Blockchains, consensus, peer-to-peer sync and proof-of-personhood.',
  },
  {
    id: 'systems',
    label: 'Systems Programming',
    icon: 'terminal',
    blurb: 'Low-level C: storage formats, sockets, HTTP servers and memory safety.',
  },
  {
    id: 'functional-programming',
    label: 'Functional Programming',
    icon: 'sigma',
    blurb:
      'Immutable state and pure transitions: effects returned as values and interpreted later, with algebraic data types the compiler checks exhaustively.',
  },
  {
    id: 'web',
    label: 'Interactive Web',
    icon: 'cursor',
    blurb: 'Hand-written front-end interaction: canvas, scroll systems and pointer physics, no frameworks.',
  },
] as const;

export type DomainId = (typeof domains)[number]['id'];

export const domainIds = domains.map((d) => d.id) as [DomainId, ...DomainId[]];

export const domainById = Object.fromEntries(domains.map((d) => [d.id, d])) as Record<
  DomainId,
  (typeof domains)[number]
>;

export const projectTypes = {
  personal: 'Personal',
  academic: 'Academic',
  research: 'Research',
  freelance: 'Freelance',
  bootcamp: 'Bootcamp',
} as const;

export type ProjectType = keyof typeof projectTypes;

// When exactly one domain is selected (filter chip or home tab), these
// projects come first, in this order; the rest keep their usual order.
// Values are project file names from src/content/projects/ (without .md).
export const pinnedByDomain: Partial<Record<DomainId, string[]>> = {
  cybersecurity: ['namecoin', 'coercion-resistant-pop', 'imagefuzzer', 'aisb'],
  'ai-security': ['aisb', 'cirs-redteam', 'vulnscan', 'interlock', 'privguard', 'tripwire'],
};
