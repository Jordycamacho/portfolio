import { useMemo, useState } from 'react'

import { useProjects } from '@/api/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { Section } from '@/components/Section'
import { Seo } from '@/components/Seo'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function ProjectsPage() {
  const { data: projects, isLoading, isError } = useProjects(false)
  const [activeTech, setActiveTech] = useState<string | null>(null)

  const allTech = useMemo(() => {
    const set = new Set<string>()
    projects?.forEach((p) => p.tech.forEach((t) => set.add(t)))
    return Array.from(set).sort()
  }, [projects])

  const filtered = useMemo(() => {
    if (!projects) return []
    if (!activeTech) return projects
    return projects.filter((p) => p.tech.includes(activeTech))
  }, [projects, activeTech])

  return (
    <>
      <Seo
        title="Proyectos — Jordy Camacho"
        description="Catálogo de proyectos full-stack: backend Java/Spring, apps Android y frontends en React. Casos de estudio con detalle técnico."
        path="/proyectos"
      />
      <Section
        eyebrow="Portafolio"
        title="Proyectos"
        description="Una selección de lo que he construido. Filtra por tecnología para encontrar lo que te interesa."
      >
        {allTech.length > 0 && (
          <div className="mb-10 flex flex-wrap gap-2">
            <button onClick={() => setActiveTech(null)}>
              <Badge
                className={cn(
                  'cursor-pointer transition-colors',
                  !activeTech && 'border-[var(--color-primary)] text-[var(--color-foreground)]',
                )}
              >
                Todos
              </Badge>
            </button>
            {allTech.map((tech) => (
              <button key={tech} onClick={() => setActiveTech(tech)}>
                <Badge
                  className={cn(
                    'cursor-pointer transition-colors',
                    activeTech === tech &&
                      'border-[var(--color-primary)] text-[var(--color-foreground)]',
                  )}
                >
                  {tech}
                </Badge>
              </button>
            ))}
          </div>
        )}

        {isLoading && <p className="text-[var(--color-muted-foreground)]">Cargando proyectos…</p>}
        {isError && (
          <p className="text-[var(--color-muted-foreground)]">
            No se pudieron cargar los proyectos. Inténtalo de nuevo más tarde.
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>
    </>
  )
}
