import { useMemo, useState } from 'react'

import { useProjects } from '@/api/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { Section } from '@/components/Section'
import { Seo } from '@/components/Seo'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n/I18nProvider'
import { cn } from '@/lib/utils'

export function ProjectsPage() {
  const { t } = useI18n()
  const { data: projects, isLoading, isError } = useProjects(false)
  const [activeTech, setActiveTech] = useState<string | null>(null)

  const allTech = useMemo(() => {
    const set = new Set<string>()
    projects?.forEach((p) => p.tech.forEach((tech) => set.add(tech)))
    return Array.from(set).sort()
  }, [projects])

  const filtered = useMemo(() => {
    if (!projects) return []
    if (!activeTech) return projects
    return projects.filter((p) => p.tech.includes(activeTech))
  }, [projects, activeTech])

  return (
    <>
      <Seo title={t.projects.seoTitle} description={t.projects.seoDescription} path="/proyectos" />
      <Section
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        description={t.projects.description}
      >
        {allTech.length > 0 && (
          <div className="mb-10 flex flex-wrap gap-2">
            <button type="button" onClick={() => setActiveTech(null)}>
              <Badge
                className={cn(
                  'cursor-pointer transition-colors',
                  !activeTech && 'border-[var(--color-primary)] text-[var(--color-foreground)]',
                )}
              >
                {t.common.all}
              </Badge>
            </button>
            {allTech.map((tech) => (
              <button type="button" key={tech} onClick={() => setActiveTech(tech)}>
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

        {isLoading && (
          <p className="text-[var(--color-muted-foreground)]">{t.common.loadingProjects}</p>
        )}
        {isError && (
          <p className="text-[var(--color-muted-foreground)]">{t.common.projectsError}</p>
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
