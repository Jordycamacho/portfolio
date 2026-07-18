import type { LucideIcon } from 'lucide-react'
import {
  Boxes,
  Cloud,
  Code2,
  Database,
  Gauge,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

export const profile = {
  name: 'Jordy Camacho',
  fullName: 'Jordi Camacho Castillo',
  role: 'Desarrollador Backend · Java / Spring Boot',
  headline: 'Backend Java/Spring Boot con experiencia en APIs, seguridad y despliegue en producción.',
  intro:
    'Desarrollador Backend especializado en Java y Spring Boot, con experiencia en APIs REST, seguridad, bases de datos relacionales y despliegue con Docker. He trabajado en proyectos empresariales y freelance construyendo soluciones escalables orientadas al negocio. En paralelo desarrollo JNOB FIT, una plataforma full-stack propia.',
  location: 'Madrid, España',
  email: 'jordycamacho225@gmail.com',
  phone: '+34 653 559 544',
  availability: 'Disponible para proyectos freelance y oportunidades full-time',
  social: {
    github: 'https://github.com/Jordycamacho',
    linkedin: 'https://www.linkedin.com/in/jordy-camacho-8268b920a',
    jnobfit: 'https://jnobfit.online',
    muthabara: 'https://muthabara.cloud/Muthabara',
  },
}

export interface SkillGroup {
  title: string
  icon: LucideIcon
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    icon: Code2,
    items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'Maven'],
  },
  {
    title: 'Arquitectura',
    icon: Layers,
    items: ['Hexagonal / capas', 'MVC', 'Dependency Injection', 'Builder'],
  },
  {
    title: 'Datos',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'JPA / Hibernate'],
  },
  {
    title: 'Seguridad',
    icon: ShieldCheck,
    items: ['JWT', 'Spring Security', 'Roles / permisos', 'Token blacklist'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    items: ['Kotlin', 'Android', 'MVVM', 'Room', 'Retrofit'],
  },
  {
    title: 'Frontend',
    icon: Boxes,
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'DevOps & herramientas',
    icon: Cloud,
    items: ['Docker', 'Git', 'Jira', 'Postman', 'GitHub Actions'],
  },
  {
    title: 'Calidad',
    icon: Gauge,
    items: ['JUnit', 'Mockito', 'OpenAPI', 'JavaDoc'],
  },
]

export interface Service {
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    title: 'APIs y backend a medida',
    description:
      'Diseño e implementación de APIs REST con Spring Boot: seguridad, validación, persistencia y documentación OpenAPI.',
    icon: Code2,
  },
  {
    title: 'Arquitectura escalable',
    description:
      'Sistemas pensados para crecer: capas claras, caché (Redis), seguridad robusta y código mantenible.',
    icon: Layers,
  },
  {
    title: 'Apps full-stack',
    description:
      'Producto de extremo a extremo: backend Java, web React y app Android nativa (como JNOB FIT).',
    icon: Smartphone,
  },
  {
    title: 'Despliegue y soporte',
    description:
      'Dockerización, despliegue, resolución de incidencias en producción y evolución continua del sistema.',
    icon: Cloud,
  },
]

export interface TimelineItem {
  period: string
  title: string
  company: string
  location?: string
  description: string
  bullets?: string[]
}

export const timeline: TimelineItem[] = [
  {
    period: 'Mayo 2026 — Actualidad',
    title: 'Desarrollador Full Stack',
    company: 'Ilustre Colegio Oficial de Gestores Administrativos de Madrid',
    location: 'Madrid, España',
    description:
      'Desarrollo, mantenimiento y soporte de aplicaciones para el Colegio. Integraciones con servicios externos y almacenamiento en la nube.',
    bullets: [
      'Resolución de incidencias y soporte funcional',
      'Desarrollo de nuevas funcionalidades y mantenimiento correctivo',
      'Comunicación de servicios OEGAM con DGT y Hacienda',
      'Integración con Amazon S3',
    ],
  },
  {
    period: 'Junio 2025 — Abril 2026',
    title: 'Desarrollador Backend',
    company: 'MAS Ingeniería',
    location: 'Madrid, España',
    description:
      'Desarrollo y mantenimiento de plataforma de vending multi-tienda de alta concurrencia.',
    bullets: [
      'Redis para gestión temporal de reservas de stock',
      'Blacklist de tokens expirados para reforzar autenticación',
      'Evolución de endpoints backend y resolución de incidencias',
      'Seguimiento de tareas en Jira y apoyo en pruebas funcionales',
    ],
  },
  {
    period: 'Marzo 2025 — Mayo 2025',
    title: 'Desarrollador Full Stack',
    company: 'Freelance — Muthabara (estudio de tatuajes)',
    location: 'Madrid, España',
    description:
      'Web y API para el estudio Muthabara: galería de trabajos, diseños propios, contacto y sistema de reservas. En producción en muthabara.cloud.',
    bullets: [
      'Landing y galería por estilos (realismo, blackwork, geometría)',
      'API REST con Spring Boot y reservas con confirmaciones automáticas',
      'Seguridad basada en roles con Spring Security',
      'Persistencia relacional y despliegue con Docker',
    ],
  },
  {
    period: 'Marzo 2024 — Febrero 2025',
    title: 'Desarrollador Backend',
    company: 'Ditay Media',
    location: 'Madrid, Las Tablas',
    description:
      'Procesos backend para tratamiento automático de datos, validaciones y mejora de consultas en producción.',
    bullets: [
      'Validaciones y mejora de consultas / almacenamiento',
      'Resolución de incidencias y bugs en producción',
      'Seguimiento técnico con Jira',
    ],
  },
]

export interface EducationItem {
  period: string
  title: string
  school: string
  location?: string
}

export const education: EducationItem[] = [
  {
    period: '2025 — 2026',
    title: 'Certificación Java OCP',
    school: 'Tokyo School',
    location: 'Madrid, España',
  },
  {
    period: '2022 — 2024',
    title: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma',
    school: 'Teide IV',
    location: 'Madrid, España',
  },
]

export const languages = ['Español (nativo)', 'Inglés (B1)']
