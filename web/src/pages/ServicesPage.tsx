import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { services } from '@/data/profile'

const steps = [
  {
    n: '01',
    title: 'Entendemos el problema',
    description: 'Hablamos de tu objetivo, restricciones y plazos. Defino el alcance contigo.',
  },
  {
    n: '02',
    title: 'Diseño la arquitectura',
    description: 'Propongo una solución escalable y mantenible, con decisiones técnicas justificadas.',
  },
  {
    n: '03',
    title: 'Construyo e itero',
    description: 'Desarrollo con entregas incrementales para que veas el avance en todo momento.',
  },
  {
    n: '04',
    title: 'Despliego y monitorizo',
    description: 'Llevo el producto a producción con CI/CD, HTTPS y observabilidad.',
  },
]

export function ServicesPage() {
  return (
    <>
      <Seo
        title="Servicios — Jordy Camacho"
        description="Desarrollo de APIs y backends a medida, arquitectura escalable, apps full-stack y despliegue con observabilidad."
        path="/servicios"
      />

      <Section
        eyebrow="Servicios"
        title="Cómo puedo ayudarte"
        description="Trabajo con startups, empresas y emprendedores que necesitan software backend sólido y productos full-stack."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.title} className="p-6">
              <service.icon className="h-8 w-8 text-[var(--color-primary)]" />
              <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-[var(--color-muted-foreground)]">{service.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Proceso" title="Cómo trabajo" className="pt-0">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.n} className="p-6">
              <span className="font-display text-3xl font-bold text-gradient">{step.n}</span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <Card className="p-10 text-center sm:p-14">
          <h2 className="text-3xl font-bold">¿Empezamos?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--color-muted-foreground)]">
            Cuéntame qué necesitas y te respondo con una propuesta.
          </p>
          <Link to="/contacto" className="mt-8 inline-block">
            <Button size="lg">
              Solicitar presupuesto <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Card>
      </Section>
    </>
  )
}
