import type { Messages } from '@/i18n/messages'

export const en: Messages = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    services: 'Services',
    contact: 'Contact',
    cta: "Let's talk",
    openMenu: 'Open menu',
  },
  footer: {
    builtWith: 'Built with Spring Boot and React.',
    howBuilt: 'How this site is built',
  },
  status: {
    LIVE: 'Live',
    BETA: 'Beta',
    WIP: 'In progress',
    ARCHIVED: 'Archived',
  },
  common: {
    all: 'All',
    loadingProjects: 'Loading projects…',
    projectsError: 'Could not load projects. Please try again later.',
    loadingProject: 'Loading project…',
    projectNotFound: 'Project not found',
    backToProjects: 'Back to projects',
    demo: 'Live demo',
    code: 'Code',
    myRole: 'My role',
    problem: 'The problem',
    solution: 'The solution',
    architecture: 'Architecture',
    highlights: 'Key technical points',
    wantSimilar: 'Want something similar for your project?',
    downloadCv: 'Download CV',
    writeMe: 'Email me',
    caseStudy: 'Case study',
  },
  home: {
    seoTitle: 'Jordy Camacho — Backend Developer (Java / Spring Boot)',
    seoDescription:
      'Java/Spring Boot backend: JNOB ecosystem (Fit, Cook, Account), APIs, microservices, and a production homelab.',
    heroTitleBefore: 'Backend ',
    heroTitleHighlight: 'Java / Spring Boot',
    heroTitleAfter: ' with end-to-end full-stack products.',
    viewProjects: 'View projects',
    contact: 'Contact',
    stackEyebrow: 'Stack',
    stackTitle: 'Technologies I work with',
    stackDescription:
      'Focused on Java/Spring backends and microservices, while able to take a product from idea to production — including the lab it runs on.',
    featuredEyebrow: 'Selected work',
    featuredTitle: 'Featured projects',
    featuredDescription:
      'The JNOB ecosystem, a real client, and my own lab. Open each one for technical detail and architecture decisions.',
    viewAllProjects: 'View all projects',
    ctaTitle: 'Have a project in mind?',
    ctaDescription:
      'Whether you need a backend from scratch, an API, or a full-stack product — let’s talk.',
    ctaButton: "Let's talk",
  },
  projects: {
    seoTitle: 'Projects — Jordy Camacho',
    seoDescription:
      'Catalog: JNOB ecosystem (Fit, Cook, Account), freelance client work, Proxmox homelab, and this portfolio.',
    eyebrow: 'Portfolio',
    title: 'Projects',
    description: 'A selection of what I have built. Filter by technology to find what matters to you.',
  },
  about: {
    seoTitle: 'About — Jordy Camacho',
    seoDescription:
      'Java/Spring Boot backend developer. JNOB ecosystem, Proxmox homelab, stack, and career path.',
    eyebrow: 'About',
    bodyExtra:
      'I care about solid engineering: clear architecture, domain boundaries, real security, and systems that stay up. I combine company experience with the JNOB ecosystem (Fit, Cook, and the Account microservice) and a Proxmox homelab I run 24/7.',
    stackEyebrow: 'Stack',
    stackTitle: 'Technical skills',
    experienceEyebrow: 'Career',
    experienceTitle: 'Professional experience',
    educationEyebrow: 'Education',
    educationTitle: 'Education',
  },
  services: {
    seoTitle: 'Services — Jordy Camacho',
    seoDescription:
      'Custom APIs and backends, scalable architecture, full-stack apps, and deployment support.',
    eyebrow: 'Services',
    title: 'How I can help',
    description:
      'I work with startups, companies, and founders who need solid backend software and full-stack products.',
    processEyebrow: 'Process',
    processTitle: 'How I work',
    ctaTitle: 'Shall we start?',
    ctaDescription: 'Tell me what you need and I will reply with a proposal.',
    ctaButton: 'Request a quote',
  },
  contact: {
    seoTitle: 'Contact — Jordy Camacho',
    seoDescription: 'Have a project or opportunity? Write to me and I will get back soon.',
    eyebrow: 'Contact',
    title: "Let's talk",
    description: 'Tell me about your project or opportunity. I usually reply within 48 hours.',
    emailTitle: 'Direct email',
    successTitle: 'Message sent!',
    successFallback: 'Thanks for writing. I will reply soon.',
    name: 'Name *',
    namePlaceholder: 'Your name',
    email: 'Email *',
    emailPlaceholder: 'you@email.com',
    company: 'Company (optional)',
    companyPlaceholder: 'Your company',
    message: 'Message *',
    messagePlaceholder: 'Tell me how I can help…',
    send: 'Send message',
    sending: 'Sending…',
    errorFallback: 'Could not send the message.',
  },
  notFound: {
    seoTitle: 'Page not found — Jordy Camacho',
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has moved.',
    backHome: 'Back to home',
  },
  profile: {
    role: 'Backend Developer · Java / Spring Boot',
    headline:
      'Java/Spring Boot backend: APIs, microservices, own products, and production systems.',
    intro:
      'Backend developer specialized in Java and Spring Boot: REST APIs, security, PostgreSQL, and Docker deployments. I combine company and freelance work with my own ecosystem — JNOB FIT, JNOB Cook, and the JnobAccount microservice that connects them — plus a Proxmox homelab running around the clock.',
    location: 'Madrid, Spain',
    availability: 'Open to freelance work and full-time opportunities',
    languages: ['Spanish (native)', 'English (B1)'],
  },
  skills: [
    { key: 'backend', title: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'Maven'] },
    { key: 'architecture', title: 'Architecture', items: ['Hexagonal / layered', 'Microservices', 'Bounded contexts', 'MVC'] },
    { key: 'data', title: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'JPA / Hibernate'] },
    { key: 'security', title: 'Security', items: ['JWT', 'Spring Security', 'Roles / permissions', 'Token blacklist'] },
    { key: 'mobile', title: 'Mobile', items: ['Kotlin', 'Android', 'Jetpack Compose', 'MVVM', 'Room'] },
    { key: 'frontend', title: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
    { key: 'devops', title: 'DevOps & tools', items: ['Docker', 'Proxmox', 'Cloudflare Tunnel', 'Git', 'GitHub Actions'] },
    { key: 'quality', title: 'Quality', items: ['JUnit', 'Mockito', 'Testcontainers', 'OpenAPI'] },
  ],
  servicesList: [
    {
      key: 'apis',
      title: 'Custom APIs & backends',
      description:
        'Design and implementation of REST APIs with Spring Boot: security, validation, persistence, and OpenAPI docs.',
    },
    {
      key: 'architecture',
      title: 'Scalable architecture',
      description:
        'Systems built to grow: clear layers, microservices with domain boundaries, caching (Redis), and maintainable code.',
    },
    {
      key: 'fullstack',
      title: 'Full-stack apps',
      description:
        'End-to-end products: Java backend, React web, and Android apps (JNOB FIT and JNOB Cook in Compose, with a shared Account).',
    },
    {
      key: 'deploy',
      title: 'Deployment & support',
      description:
        'Docker, VPS, Proxmox homelab, Cloudflare tunnels, observability, and continuous production evolution.',
    },
  ],
  steps: [
    {
      n: '01',
      title: 'Understand the problem',
      description: 'We discuss goals, constraints, and timelines. I define the scope with you.',
    },
    {
      n: '02',
      title: 'Design the architecture',
      description: 'I propose a scalable, maintainable solution with clear technical decisions.',
    },
    {
      n: '03',
      title: 'Build and iterate',
      description: 'I develop in incremental deliveries so you can see progress at every step.',
    },
    {
      n: '04',
      title: 'Deploy and monitor',
      description: 'I ship to production with CI/CD, HTTPS, and observability.',
    },
  ],
  timeline: [
    {
      id: 'colegio',
      period: 'May 2026 — Present',
      title: 'Full Stack Developer',
      company: 'Ilustre Colegio Oficial de Gestores Administrativos de Madrid',
      location: 'Madrid, Spain',
      description:
        'Development, maintenance, and support of applications for the College. Integrations with external services and cloud storage.',
      bullets: [
        'Incident resolution and functional support',
        'New features and corrective maintenance',
        'OEGAM service communication with DGT and Tax Agency',
        'Amazon S3 integration',
      ],
    },
    {
      id: 'homelab',
      period: 'July 2026 — Present',
      title: 'Infrastructure & DevOps',
      company: 'Personal homelab — Proxmox VE',
      location: 'Madrid, Spain',
      description:
        '24/7 self-hosted node: Proxmox hypervisor, one LXC per service, Cloudflare Tunnel (no open ports), and continuous operation of cloud, photos, music, passwords, DNS, and monitoring.',
      bullets: [
        'Proxmox VE 9 on dedicated hardware, 8 running LXC containers',
        'Safe exposure with Cloudflare Tunnel and Access on admin panels',
        'Observability with Grafana, Prometheus, Portainer, and Cockpit',
        'Self-hosting: Nextcloud, Immich, Navidrome, Vaultwarden, Vikunja, and Pi-hole',
      ],
    },
    {
      id: 'mas',
      period: 'June 2025 — April 2026',
      title: 'Backend Developer',
      company: 'MAS Ingeniería',
      location: 'Madrid, Spain',
      description:
        'Development and maintenance of a high-concurrency multi-store vending platform.',
      bullets: [
        'Redis for temporary stock reservation management',
        'Expired token blacklist to strengthen authentication',
        'Backend endpoint evolution and incident resolution',
        'Jira task tracking and functional testing support',
      ],
    },
    {
      id: 'muthabara',
      period: 'March 2025 — May 2025',
      title: 'Full Stack Developer',
      company: 'Freelance — Muthabara (tattoo studio)',
      location: 'Madrid, Spain',
      description:
        'Web and API for the Muthabara studio: work gallery, original designs, contact, and booking system. Live at muthabara.cloud.',
      bullets: [
        'Landing and gallery by styles (realism, blackwork, geometry)',
        'Spring Boot REST API with bookings and automatic confirmations',
        'Role-based security with Spring Security',
        'Relational persistence and Docker deployment',
      ],
    },
    {
      id: 'ditay',
      period: 'March 2024 — February 2025',
      title: 'Backend Developer',
      company: 'Ditay Media',
      location: 'Madrid, Las Tablas',
      description:
        'Backend processes for automatic data handling, validations, and query improvements in production.',
      bullets: [
        'Validations and query / storage improvements',
        'Production incident and bug resolution',
        'Technical tracking with Jira',
      ],
    },
  ],
  education: [
    {
      id: 'ocp',
      period: '2025 — 2026',
      title: 'Java OCP Certification',
      school: 'Tokyo School',
      location: 'Madrid, Spain',
    },
    {
      id: 'dam',
      period: '2022 — 2024',
      title: 'Higher Technician in Multiplatform Application Development',
      school: 'Teide IV',
      location: 'Madrid, Spain',
    },
  ],
}
