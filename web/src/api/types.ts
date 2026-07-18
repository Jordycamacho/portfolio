export type ProjectStatus = 'LIVE' | 'BETA' | 'WIP' | 'ARCHIVED'

export interface ProjectSummary {
  slug: string
  title: string
  tagline: string | null
  summary: string | null
  role: string | null
  status: ProjectStatus
  featured: boolean
  year: number | null
  repoUrl: string | null
  demoUrl: string | null
  coverImage: string | null
  tech: string[]
}

export interface Metric {
  label: string
  value: string
}

export interface CaseStudy {
  problem: string | null
  solution: string | null
  architecture: string | null
  highlights: string[]
}

export interface ProjectDetail extends ProjectSummary {
  description: string | null
  metrics: Metric[]
  caseStudy: CaseStudy | null
}

export interface ContactPayload {
  name: string
  email: string
  company?: string
  message: string
  website?: string
}

export interface ContactResponse {
  ok: boolean
  message: string
}

export interface ApiErrorBody {
  status?: number
  error?: string
  message?: string
  fields?: Record<string, string>
}
