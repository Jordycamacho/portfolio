import type { ProjectDetail, ProjectSummary } from '@/api/types'
import type { Locale } from '@/i18n/types'

interface ProjectI18n {
  tagline?: string
  summary?: string
  description?: string
  role?: string
  caseStudy?: {
    problem?: string
    solution?: string
    architecture?: string
    highlights?: string[]
  }
  metrics?: Array<{ label: string; value: string }>
}

const enBySlug: Record<string, ProjectI18n> = {
  'jnob-fit': {
    tagline: 'Adaptable training engine: offline-first Android, hexagonal API, and YAML catalogs.',
    summary:
      'Fitness platform where users define exercises, parameters, and sets. Includes a muscle map, execution surfaces (gym, running, timers), tiered routine catalogs, offline mode, and observability. Part of the JNOB ecosystem with Cook and Account.',
    description:
      'End-to-end product: hexagonal Spring Boot 3.5 / Java 21 backend, native Android app (Kotlin, MVVM, Room), and admin panel. PostgreSQL, Redis, Flyway, and Docker on a VPS. The parameter engine is no longer gym-only: duration, distance, choice, and running SEGMENTS surfaces. Official YAML catalog with muscle intensity and SVG silhouette. Dual door: Fit keeps its auth while Cook enters through JnobAccount.',
    role: 'Full-stack developer (sole author)',
    metrics: [
      { label: 'Ecosystem products', value: 'Fit + Cook + Account' },
      { label: 'Platforms', value: 'Android + Web + API' },
      { label: 'YAML catalogs', value: 'Exercises, muscles, routines' },
      { label: 'Cache layers', value: 'Caffeine + Redis' },
    ],
    caseStudy: {
      problem:
        'Fitness apps impose rigid templates (weight and reps only), fail offline, and cannot underpin an ecosystem. I needed a sport-agnostic, measurable engine that could share identity with other products without mixing routines and recipes.',
      solution:
        'I built a training engine: a parameter contract (units, bounds, CHOICE, duration up/down), execution UI by set signature, a YAML exercise catalog with muscleFocus, and installable routines by plan tier. The app is offline-first (Room + WorkManager). Entitlements are per product (FIT/COOK/BODY) via X-Jnob-Product. Fit keeps its auth door; the shared account lives in JnobAccount, which Cook already consumes.',
      architecture:
        'Modular hexagonal monolith (core: auth/body/subscription; FIT product: routines, workouts, exercises, metrics; platform: admin, telemetry). Module boundaries guarded with ArchUnit. Caffeine + Redis cache (Lettuce, hashed JWT blacklist). YAML catalogs. Same PostgreSQL as Account/Cook, separate schemas. Docker Compose + Prometheus/Grafana. Unit, MockMvc, and integration tests.',
      highlights: [
        'Parameter engine with a real contract (units, CHOICE, duration, distance) and execution UI by surface, including running SEGMENTS.',
        'Official YAML catalog: muscle map with intensity, SVG silhouette, and machine notes on the routine — not on the exercise.',
        'Offline-first Android (Room + WorkManager) with ES/EN i18n and subscription limits on backend and client.',
        'Per-product entitlements FIT/COOK/BODY and a dual door: Fit does not give up auth until Cook proves JnobAccount.',
        'Module boundaries with ArchUnit, Redis rate limiting, and unit, MockMvc, and integration tests.',
      ],
    },
  },
  'jnob-cook': {
    tagline: 'Cooking engine: executable recipes, parallel timers, and an Android Compose app.',
    summary:
      'Sibling of JNOB FIT. Food is the vocabulary; the recipe is executed (steps, simultaneous timers, servings). The product client is Android Compose (Home, Kitchen, Diary, Profile). The marketplace installs recipes and the foods stay in your library. Identity and diary live in JnobAccount.',
    description:
      'Product in progress: Spring Boot 4.1 / Java 21 API (cook schema) and a native Android app (Kotlin, Jetpack Compose). Faceted foods, recipes as graphs, guided sessions with readySteps and fire timers, YAML packs, and intake posted to Account as a snapshot. Vite is an API harness, not the client. It never calls Fit.',
    role: 'Full-stack developer (sole author)',
    metrics: [
      { label: 'Domain', value: 'Isolated cook schema' },
      { label: 'Identity', value: 'JnobAccount only' },
      { label: 'Execution', value: 'Graph + parallel timers' },
      { label: 'Client', value: 'Android Compose' },
    ],
    caseStudy: {
      problem:
        'Recipe apps are static catalogs: they do not execute the dish, cannot scale servings with parallel timers, and mix login with the domain. Putting cooking inside Fit would break the training engine boundaries.',
      solution:
        'I split the engine: reusable foods, recipes as step graphs, sessions with cooking timers that can run at once, and packs that copy foods into the pantry. Login, body, and diary go to JnobAccount (JWT, X-Jnob-Product: COOK). Cook only cooks. The Android app (its own violet skin) already covers the loop: sign in, cookbook, cook, log macros.',
      architecture:
        'API on port 8083, PostgreSQL cook schema on the shared JNOB instance. JWT resource server (Account public key, issuer AppFit). user_id from the claim, no FK to account.users and no SQL JOIN to Fit. Caffeine for entitlements; Redis only for rate-limit (jnobcook: prefix). Product client: Android Compose (emulator/dev/local/prod flavors, JWT in EncryptedSharedPreferences). Vite on 5173 is a harness. Unit and Testcontainers integration tests. Next: Google OAuth in the app and recipe/food editing.',
      highlights: [
        'Zero HTTP to Fit: the client talks to Account (login, diary) and to Cook (foods, recipes, session, packs).',
        'Recipe as a graph: readySteps allows parallel fire timers; chopping or dressing has no countdown. Servings scale and spices do not.',
        'YAML packs: install copies foods into the library; the official catalog is not duplicated. Reinstall is idempotent.',
        'Macro snapshot into Account with a text source_id (Cook UUID), no FK across schemas.',
        'Android Compose app with the same information architecture as Fit (Home, Kitchen, Diary, Profile), a violet skin, and encrypted JWT storage.',
      ],
    },
  },
  'jnob-account': {
    tagline: 'Identity microservice that connects Fit and Cook without mixing domains.',
    summary:
      'Shared account for the JNOB ecosystem: login, JWT, Google, profile, measurements, intake diary, and per-product subscription. It stores neither routines nor recipes. Cook (API + Android) already consumes it; Fit will switch doors once the cutover is proven.',
    description:
      'Spring Boot 4.1 / Java 21 API, account schema on the same PostgreSQL. Modules: auth, body, nutrition, and billing, plus admin (overview, grants, audit). Opaque entitlements (limits_json) for FIT, COOK, and BODY. Dual door: Fit keeps public.users until an explicit cutover.',
    role: 'Backend developer (sole author)',
    metrics: [
      { label: 'Role', value: 'Fit ↔ Cook bridge' },
      { label: 'Products', value: 'FIT / COOK / BODY' },
      { label: 'Schemas', value: 'account (no cross FKs)' },
      { label: 'Status', value: 'API ready; Cook already uses it' },
    ],
    caseStudy: {
      problem:
        'Fit and Cook need the same person (login, weight, macros, plan) without sharing gym or kitchen tables. A monolith holding everything would couple engines that must evolve apart.',
      solution:
        'I extracted the account into its own process. Account issues JWTs (issuer AppFit), manages body and hydration, stores the diary as a snapshot, and returns per-product limits. It does not interpret max_routines or max_recipes: each engine does. The diary points at Cook with a text UUID, no foreign key.',
      architecture:
        'account schema (Flyway) on the JNOB Postgres instance. Local port 8081. Redis JWT blacklist in prod; in-memory in dev. Resend SMTP when mail is configured. Cook validates the same PEM. No SQL JOIN account↔cook or account↔fit. Future cutover: migrate Fit users and retire its /api/auth; until then nothing is deleted.',
      highlights: [
        'One account, several products: subscription per (user_id, product) and limits_json that each engine interprets.',
        'Nutritional diary by snapshot: if Cook changes a food, that day’s history does not break.',
        'Same auth error codes as Fit (AUTH_*, EMAIL_*) so clients are not rewritten.',
        'Deliberate dual door: Fit auth stays until Cook has proven the contract.',
        'Body and goals live here; neither Fit nor Cook duplicates weight, hydration, or target kcal.',
      ],
    },
  },
  homelab: {
    tagline: '24/7 self-hosted node: LXC, Cloudflare tunnels, and private services with no open ports.',
    summary:
      'Infrastructure lab on an HP ProDesk: Proxmox VE, one LXC per service, Cloudflare Tunnel + Access, monitoring, and self-hosting (cloud, photos, music, passwords, tasks).',
    description:
      'Design, inventory, networking, DNS, safe exposure, and continuous operation. Own domain with a subdomain per service. Living documentation of the node (inventory, IP map, ops log).',
    role: 'Systems / DevOps (owner)',
    metrics: [
      { label: 'Hypervisor', value: 'Proxmox VE 9' },
      { label: 'Running LXC', value: '8 containers' },
      { label: 'Exposure', value: 'Tunnel, no open ports' },
      { label: 'Uptime', value: '24/7 node' },
    ],
    caseStudy: {
      problem:
        'I needed my own environment to deploy projects, observe systems, and host personal data without opening router ports or mixing it with work.',
      solution:
        'I built a 24/7 Proxmox node with one LXC per service, static IPs, Cloudflare Tunnel (no inbound) and Access on admin panels. Pi-hole on LAN, Grafana/Prometheus/Portainer for ops, Nextcloud, Immich, Navidrome, Vaultwarden, and Vikunja. This portfolio also runs there.',
      architecture:
        'Single-node Proxmox VE host. LAN bridge, LXC for DNS, Docker apps, monitoring, photos, music, cloud, vault, and tasks. Exposure only via Tunnel to Cloudflare; Proxmox and sensitive panels are not published raw. Grafana + Prometheus observability. Documentation lives on the node.',
      highlights: [
        'One LXC per service with a static IP: failure or rebuild stays isolated, no Docker monolith on the host.',
        'No open ports on the router: outbound Cloudflare Tunnel and Access on Grafana, Portainer, and Cockpit.',
        'Real ops stack: Grafana, Prometheus, Portainer, and Cockpit for the node — not only for one app.',
        'Useful self-hosting: cloud, photos, music, password manager, and tasks, plus this portfolio.',
        'Documented inventory and ops log: the lab is run as a system, not a loose experiment.',
      ],
    },
  },
  muthabara: {
    tagline: 'Web and API for a tattoo studio: gallery, original designs, and bookings.',
    summary:
      'Public site for Muthabara studio with gallery by styles (realism, blackwork, geometry), original designs, drawings, and tattoo consultation contact. Spring Boot backend with bookings and role-based security.',
    description:
      'Freelance full-stack project: brand-focused web frontend and Java/Spring Boot backend with REST API, bookings with automatic confirmations, role-based Spring Security, relational persistence, and Docker deployment.',
    role: 'Full Stack Developer (freelance)',
    metrics: [
      { label: 'Type', value: 'Real client freelance' },
      { label: 'Status', value: 'In production' },
      { label: 'Domain', value: 'Tattoo studio' },
    ],
    caseStudy: {
      problem:
        'A tattoo studio needed a serious online presence: show work by category, offer original designs and drawings, and make contact/tattoo consultation easy without relying only on social media.',
      solution:
        'I built a brand website with hero, gallery by styles, original designs and drawings sections, plus contact and consultation flows. On the backend I implemented a Spring Boot REST API, booking system with automatic confirmations, role-based security, and Docker deployment.',
      architecture:
        'Web frontend (landing + gallery + contact) consuming a Spring Boot REST API. Relational persistence, Spring Security roles, and Dockerized cloud deployment (muthabara.cloud).',
      highlights: [
        'Brand website with gallery by styles: realism, blackwork, and geometry.',
        'Original designs and drawings sections to capture leads.',
        'Spring Boot REST API with bookings and automatic confirmations.',
        'Role-based Spring Security and Docker deployment.',
      ],
    },
  },
  'jnobfit-admin': {
    tagline: 'Telemetry, retention, and funnel web dashboard for JNOB FIT.',
    summary:
      'React 19 + TypeScript SPA consuming the admin API: usage metrics, cohort retention, conversion funnels, audit, and system health.',
    description:
      'SPA design and implementation: secure JWT API integration, charts and data tables, and system health views.',
    role: 'Frontend developer',
    caseStudy: {
      problem:
        'I needed to understand how JNOB FIT is used without relying only on third-party tools: which features are used, how many users return, and where the conversion funnel drops.',
      solution:
        'I built a custom panel that reads backend telemetry and presents KPIs, event charts, retention lines, funnels, audit logs, and a system health page backed by Actuator.',
      architecture:
        'React 19 + Vite + TypeScript + Tailwind 4. TanStack Query, Recharts, React Router 7, JWT-protected routes, and custom UI components on Radix.',
    },
  },
  portfolio: {
    tagline: 'Full-stack portfolio with Spring Boot backend and React frontend, data-driven.',
    summary:
      'This portfolio is a living demo: a hexagonal Spring Boot backend that serves projects and contact messages, plus a React + TypeScript frontend.',
    description: 'Design, backend, frontend, and deployment.',
    role: 'Full-stack developer',
    caseStudy: {
      problem:
        'I wanted a portfolio that shows my strength (Java backend) and can grow without rewriting it every time I add a project.',
      solution:
        'Content lives in the database: adding a project is inserting data, not rewriting HTML. The backend reuses the same hexagonal pattern as JNOB FIT, and the contact form sends email via Resend with rate limiting.',
      architecture:
        'Spring Boot 3.5 / Java 21 (hexagonal) + PostgreSQL + Flyway. React 19 + Vite + TypeScript + Tailwind. Deployed with Docker behind a Caddy reverse proxy with automatic HTTPS.',
    },
  },
}

export function localizeProjectSummary(
  project: ProjectSummary,
  locale: Locale,
): ProjectSummary {
  if (locale === 'es') return project
  const tr = enBySlug[project.slug]
  if (!tr) return project
  return {
    ...project,
    tagline: tr.tagline ?? project.tagline,
    summary: tr.summary ?? project.summary,
    role: tr.role ?? project.role,
  }
}

export function localizeProjectDetail(
  project: ProjectDetail,
  locale: Locale,
): ProjectDetail {
  if (locale === 'es') return project
  const tr = enBySlug[project.slug]
  if (!tr) return project
  return {
    ...project,
    tagline: tr.tagline ?? project.tagline,
    summary: tr.summary ?? project.summary,
    description: tr.description ?? project.description,
    role: tr.role ?? project.role,
    metrics: tr.metrics ?? project.metrics,
    caseStudy: tr.caseStudy
      ? {
          problem: tr.caseStudy.problem ?? project.caseStudy?.problem ?? null,
          solution: tr.caseStudy.solution ?? project.caseStudy?.solution ?? null,
          architecture: tr.caseStudy.architecture ?? project.caseStudy?.architecture ?? null,
          highlights: tr.caseStudy.highlights ?? project.caseStudy?.highlights ?? [],
        }
      : project.caseStudy,
  }
}
