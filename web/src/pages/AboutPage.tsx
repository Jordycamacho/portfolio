import { Download, Mail, MapPin, Phone } from 'lucide-react'

import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { education, languages, profile, skillGroups, timeline } from '@/data/profile'

export function AboutPage() {
  return (
    <>
      <Seo
        title="Sobre mí — Jordy Camacho"
        description="Desarrollador Backend Java/Spring Boot. Experiencia, stack técnico y trayectoria profesional."
        path="/sobre-mi"
      />

      <Section eyebrow="Sobre mí" title={profile.headline}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              {profile.intro}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              Me gusta el trabajo bien hecho a nivel de ingeniería: arquitectura clara, código
              mantenible, seguridad real y sistemas en producción. Combino experiencia empresarial
              con proyectos propios como JNOB FIT.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/cv-jordy-camacho.pdf" target="_blank" rel="noopener noreferrer">
                <Button>
                  <Download className="h-4 w-4" /> Descargar CV
                </Button>
              </a>
              <a href={`mailto:${profile.email}`}>
                <Button variant="outline">
                  <Mail className="h-4 w-4" /> Escríbeme
                </Button>
              </a>
            </div>
          </div>

          <Card className="h-fit p-6">
            <div className="space-y-4 text-sm">
              <p className="font-semibold">{profile.fullName}</p>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <a href={`mailto:${profile.email}`} className="hover:text-[var(--color-foreground)]">
                  {profile.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="hover:text-[var(--color-foreground)]"
                >
                  {profile.phone}
                </a>
              </div>
              <div className="rounded-lg bg-[var(--color-warning)] p-3 text-[var(--color-accent)]">
                {profile.availability}
              </div>
              <p className="text-[var(--color-muted-foreground)]">{languages.join(' · ')}</p>
            </div>
          </Card>
        </div>
      </Section>

      <Section eyebrow="Stack" title="Habilidades técnicas" className="pt-0">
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

      <Section eyebrow="Trayectoria" title="Experiencia profesional" className="pt-0">
        <div className="space-y-6">
          {timeline.map((item) => (
            <Card key={`${item.company}-${item.period}`} className="p-6">
              <p className="text-sm font-medium text-[var(--color-accent)]">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="mt-0.5 text-sm text-[var(--color-muted-foreground)]">
                {item.company}
                {item.location ? ` · ${item.location}` : ''}
              </p>
              <p className="mt-3 text-[var(--color-muted-foreground)]">{item.description}</p>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Formación" title="Educación" className="pt-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <Card key={item.title} className="p-6">
              <p className="text-sm font-medium text-[var(--color-accent)]">{item.period}</p>
              <h3 className="mt-1 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
                {item.school}
                {item.location ? ` · ${item.location}` : ''}
              </p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
