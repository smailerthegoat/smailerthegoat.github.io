// Everything on the About and Education pages that is not a project.

export const bio = [
  'I came to security from applied mathematics and machine learning. My bachelor at EPFL was data-science oriented (probability, stochastic models, ML), and I am now in the joint Cybersecurity master between EPFL and ETH Zürich.',
  'I like working on both sides of a system: building it, then trying to break it, whether it is a C server, a blockchain or a machine-learning model. Most of what I build ends with a measurement or a benchmark, because a security claim is only as good as the evidence behind it.',
  'Outside coursework I learn by building: an LLM privacy gateway, a multi-agent vulnerability auditor, paper explainers you can operate, and a bounty protocol for AI agent safety claims that I am working on now.',
];

export const education = [
  {
    period: '2025 – 2027',
    degree: 'MSc in Cybersecurity',
    school: 'EPFL & ETH Zürich',
    place: 'Lausanne & Zürich, Switzerland',
    notes: [
      'Joint master between EPFL and ETH Zürich.',
      'Projects so far: a Namecoin-style blockchain in Go, fuzzing libpng with AFL++, and Coercion-Resistant Proof of Personhood with the DEDIS lab.',
    ],
  },
  {
    period: '2022 – 2025',
    degree: 'BSc in Communication Systems',
    school: 'EPFL',
    place: 'Lausanne, Switzerland',
    notes: [
      'Data-science oriented curriculum: probability, statistics, stochastic models, machine learning, NLP.',
      'Bachelor project: Nano4M, multimodal sign-language translation built on the EPFL–Apple 4M architecture.',
      'Class delegate in third year (2024–2025).',
    ],
  },
  {
    period: '2021 – 2022',
    degree: 'French Baccalaureate (general)',
    school: 'Lycée Louis Pasteur',
    place: 'Tunis, Tunisia',
    notes: ['17.43 / 20, highest honours.'],
  },
];

export const coursework = [
  {
    area: 'Security',
    icon: 'lock',
    items: [
      'Information security & privacy',
      'Computer security & privacy',
      'Software security',
      'Advanced networks',
    ],
  },
  {
    area: 'Systems',
    icon: 'terminal',
    items: ['Operating systems', 'Systems programming in C', 'Decentralized systems engineering'],
  },
  {
    area: 'ML & data',
    icon: 'chart',
    items: [
      'Machine learning',
      'Natural language processing',
      'Foundation models (project)',
      'Internet analytics',
      'Data visualization',
    ],
  },
  {
    area: 'Mathematics',
    icon: 'sigma',
    items: ['Probability & statistics', 'Stochastic models', 'Algebra', 'Calculus'],
  },
  {
    area: 'Programming',
    icon: 'code',
    items: [
      'Algorithms & data structures',
      'Object-oriented programming (Java)',
      'Functional programming (Scala)',
      'Software construction',
    ],
  },
];

export const experience = [
  {
    period: 'Ongoing',
    title: 'AI Security Engineer Intern',
    org: 'Logitech',
    place: 'Lausanne, Switzerland',
  },
  {
    period: 'Feb – Jun 2026',
    title: 'Teaching Assistant',
    org: 'EPFL · COM-304 Intelligent Systems: Communications & AI',
    text: 'Supported 100+ students in a project-based course. Responsible for the foundation-models track, run with the VILAB lab: exercise sessions, online support and grading.',
  },
  {
    period: 'Spring 2026',
    title: 'Research project',
    org: 'EPFL · DEDIS lab, Coercion-Resistant Proof of Personhood',
    text: 'Built a git-based sync simulation with privacy rules and a face-redaction toolkit tested against a re-identification attacker.',
    project: 'coercion-resistant-pop',
  },
  {
    period: '2026',
    title: 'Freelance ML engineer',
    org: 'Perceived-age estimation for cosmetic claim validation',
    text: 'Built the leak-free evaluation, calibration and batch inference tool for a perceived-age model.',
    project: 'age-model',
  },
];

export const learnings = [
  {
    period: 'Aug – Sep 2026',
    title: 'AI Security Bootcamp (AISB)',
    text: 'A 7-day intensive on securing AI systems: LLM internals, AI control, jailbreaks and guardrails, backdoors, adversarial ML and infrastructure threat modelling.',
    project: 'aisb',
  },
  {
    period: 'Ongoing',
    title: 'Capture the flag',
    text: 'CTFs online and through the academic ones at EPFL: binary exploitation, reverse engineering, web and applied cryptography.',
  },
  {
    period: 'Ongoing',
    title: 'Blockchain Student Association',
    text: 'I take part in the workshops and the hackathons at EPFL: blockchain, web3 and the engineering around them.',
    link: { href: 'https://www.bsaepfl.ch/', label: 'BSA EPFL' },
  },
  {
    period: 'Ongoing',
    title: 'AI Safety Zurich',
    text: 'I attend the conferences and the sessions on recent AI safety papers and developments.',
    link: { href: 'https://zurich.aisafety.ch/', label: 'AI Safety Zurich' },
  },
  {
    period: 'Ongoing',
    title: 'Technical AI safety with BlueDot',
    text: 'Working through BlueDot Impact\'s technical AI safety material.',
    link: { href: 'https://bluedot.org/', label: 'BlueDot Impact' },
  },
  {
    period: '2026',
    title: 'Reading papers, then explaining them',
    text: 'Turning recent AI safety papers into explainers with figures you can operate.',
    project: 'runthepaper',
  },
];

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'C / C++', 'Go', 'TypeScript', 'JavaScript', 'Java', 'Scala', 'Rust', 'SQL', 'Assembly'],
  },
  {
    group: 'ML & data',
    items: ['PyTorch', 'Hugging Face Transformers', 'NumPy', 'Pandas', 'NetworkX', 'Matplotlib', 'Multimodal foundation models', 'NLP', 'Alignment'],
  },
  {
    group: 'Security',
    items: [
      'AI security & safety',
      'Software security',
      'Information security & privacy',
      'Privacy-enhancing technologies',
      'Applied cryptography',
      'Decentralized systems engineering',
      'Threat modelling',
      'Fuzzing (AFL++, ASan)',
      'CTFs',
    ],
  },
  {
    group: 'AI engineering',
    items: ['LLM APIs (Claude, OpenAI)', 'Agents & tool use', 'MCP', 'LangGraph', 'Hybrid retrieval (pgvector)', 'Evaluation harnesses', 'AI in security'],
  },
  {
    group: 'Tools & infra',
    items: ['Linux', 'Git', 'Docker', 'FastAPI', 'PostgreSQL', 'Slurm (SCITAS)', 'Next.js', 'Astro'],
  },
];

export const spokenLanguages = [
  { name: 'French', level: 'Native' },
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Spanish', level: 'Fluent' },
];

export const interests = [
  { name: 'Basketball', note: 'Ex team leader' },
  { name: 'Guitar', note: '10+ years' },
  { name: 'Chess', note: '1000+ Elo on chess.com' },
];
