import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useProjects } from '@/api/projects'
import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { ProjectCard } from '@/components/ProjectCard'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { profile, skillGroups } from '@/data/profile'
import { getSiteUrl } from '@/lib/utils'

export function HomePage() {
  const { data: featured } = useProjects(true)

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: getSiteUrl(),
    email: `mailto:${profile.email}`,
    knowsAbout: ['Java', 'Spring Boot', 'Arquitectura Hexagonal', 'PostgreSQL', 'Android', 'React'],
  }

  return (
    <>
      <Seo
        title="Jordy Camacho — Desarrollador Backend (Java / Spring Boot)"
        description={profile.headline}
        path="/"
        jsonLd={personJsonLd}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
          <div className="max-w-3xl animate-fade-up">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border-solid)] bg-[var(--color-muted)] px-4 py-1.5 text-sm text-[var(--color-muted-foreground)]">
              <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
              {profile.availability}
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-6xl">
              Backend <span className="text-gradient">Java / Spring Boot</span> con productos
              full-stack de principio a fin.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[var(--color-muted-foreground)]">
              {profile.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/proyectos">
                <Button size="lg">
                  Ver proyectos <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contacto">
                <Button size="lg" variant="outline">
                  Contactar
                </Button>
              </Link>
              <a href="/cv-jordy-camacho.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="ghost">
                  <Download className="h-4 w-4" /> Descargar CV
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills rápidas */}
      <Section
        eyebrow="Stack"
        title="Tecnologías con las que trabajo"
        description="Especializado en backend Java/Spring, pero capaz de llevar un producto de extremo a extremo."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <Card key={group.title} className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <group.icon className="h-5 w-5 text-[var(--color-primary)]" />
                <h3 className="font-semibold">{group.title}</h3>
              </div>
              <ul className="space-y-1 text-sm text-[var(--color-muted-foreground)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Proyectos destacados */}
      <Section
        eyebrow="Trabajo seleccionado"
        title="Proyectos destacados"
        description="Casos reales en producción. Entra a cada uno para ver el detalle técnico y las decisiones de arquitectura."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(featured ?? []).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-10">
          <Link to="/proyectos">
            <Button variant="outline">
              Ver todos los proyectos <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Section>

      {/* CTA final */}
      <Section>
        <Card className="overflow-hidden border-[var(--color-primary)]/30 bg-gradient-to-br from-[var(--color-card)] to-[var(--color-surface)] p-10 text-center sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">¿Tienes un proyecto en mente?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-muted-foreground)]">
            Ya sea un backend desde cero, una API o un producto full-stack completo, podemos hablarlo.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/contacto">
              <Button size="lg">
                Hablemos <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </Section>
    </>
  )
}
