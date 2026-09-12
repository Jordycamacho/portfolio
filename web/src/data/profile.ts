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

/** Datos de identidad (no dependen del idioma). */
export const profileIdentity = {
  name: 'Jordy Camacho',
  fullName: 'Jordi Camacho Castillo',
  email: 'jordycamacho225@gmail.com',
  phone: '+34 653 559 544',
  social: {
    github: 'https://github.com/Jordycamacho',
    linkedin: 'https://www.linkedin.com/in/jordy-camacho-8268b920a',
    jnobfit: 'https://jnobfit.online',
    muthabara: 'https://muthabara.cloud/Muthabara',
  },
}

export const skillIcons: Record<string, LucideIcon> = {
  backend: Code2,
  architecture: Layers,
  data: Database,
  security: ShieldCheck,
  mobile: Smartphone,
  frontend: Boxes,
  devops: Cloud,
  quality: Gauge,
}

export const serviceIcons: Record<string, LucideIcon> = {
  apis: Code2,
  architecture: Layers,
  fullstack: Smartphone,
  deploy: Cloud,
}
