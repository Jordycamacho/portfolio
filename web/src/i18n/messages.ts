import type { Locale } from '@/i18n/types'

export interface Messages {
  nav: {
    home: string
    projects: string
    about: string
    services: string
    contact: string
    cta: string
    openMenu: string
  }
  footer: {
    builtWith: string
    howBuilt: string
  }
  status: {
    LIVE: string
    BETA: string
    WIP: string
    ARCHIVED: string
  }
  common: {
    all: string
    loadingProjects: string
    projectsError: string
    loadingProject: string
    projectNotFound: string
    backToProjects: string
    demo: string
    code: string
    myRole: string
    problem: string
    solution: string
    architecture: string
    highlights: string
    wantSimilar: string
    downloadCv: string
    writeMe: string
    caseStudy: string
  }
  home: {
    seoTitle: string
    seoDescription: string
    heroTitleBefore: string
    heroTitleHighlight: string
    heroTitleAfter: string
    viewProjects: string
    contact: string
    stackEyebrow: string
    stackTitle: string
    stackDescription: string
    featuredEyebrow: string
    featuredTitle: string
    featuredDescription: string
    viewAllProjects: string
    ctaTitle: string
    ctaDescription: string
    ctaButton: string
  }
  projects: {
    seoTitle: string
    seoDescription: string
    eyebrow: string
    title: string
    description: string
  }
  about: {
    seoTitle: string
    seoDescription: string
    eyebrow: string
    bodyExtra: string
    stackEyebrow: string
    stackTitle: string
    experienceEyebrow: string
    experienceTitle: string
    educationEyebrow: string
    educationTitle: string
  }
  services: {
    seoTitle: string
    seoDescription: string
    eyebrow: string
    title: string
    description: string
    processEyebrow: string
    processTitle: string
    ctaTitle: string
    ctaDescription: string
    ctaButton: string
  }
  contact: {
    seoTitle: string
    seoDescription: string
    eyebrow: string
    title: string
    description: string
    emailTitle: string
    successTitle: string
    successFallback: string
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    company: string
    companyPlaceholder: string
    message: string
    messagePlaceholder: string
    send: string
    sending: string
    errorFallback: string
  }
  notFound: {
    seoTitle: string
    title: string
    description: string
    backHome: string
  }
  profile: {
    role: string
    headline: string
    intro: string
    location: string
    availability: string
    languages: string[]
  }
  skills: Array<{
    key: string
    title: string
    items: string[]
  }>
  servicesList: Array<{
    key: string
    title: string
    description: string
  }>
  steps: Array<{
    n: string
    title: string
    description: string
  }>
  timeline: Array<{
    id: string
    period: string
    title: string
    company: string
    location?: string
    description: string
    bullets: string[]
  }>
  education: Array<{
    id: string
    period: string
    title: string
    school: string
    location?: string
  }>
}

export type MessagesByLocale = Record<Locale, Messages>
