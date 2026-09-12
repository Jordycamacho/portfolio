import type { Messages } from '@/i18n/messages'

export const es: Messages = {
  nav: {
    home: 'Inicio',
    projects: 'Proyectos',
    about: 'Sobre mí',
    services: 'Servicios',
    contact: 'Contacto',
    cta: 'Hablemos',
    openMenu: 'Abrir menú',
  },
  footer: {
    builtWith: 'Construido con Spring Boot y React.',
    howBuilt: 'Cómo está hecho este sitio',
  },
  status: {
    LIVE: 'En producción',
    BETA: 'Beta',
    WIP: 'En desarrollo',
    ARCHIVED: 'Archivado',
  },
  common: {
    all: 'Todos',
    loadingProjects: 'Cargando proyectos…',
    projectsError: 'No se pudieron cargar los proyectos. Inténtalo de nuevo más tarde.',
    loadingProject: 'Cargando proyecto…',
    projectNotFound: 'Proyecto no encontrado',
    backToProjects: 'Volver a proyectos',
    demo: 'Ver en vivo',
    code: 'Código',
    myRole: 'Mi rol',
    problem: 'El problema',
    solution: 'La solución',
    architecture: 'Arquitectura',
    highlights: 'Puntos técnicos clave',
    wantSimilar: '¿Quieres algo parecido para tu proyecto?',
    downloadCv: 'Descargar CV',
    writeMe: 'Escríbeme',
    caseStudy: 'Caso de estudio',
  },
  home: {
    seoTitle: 'Jordy Camacho — Desarrollador Backend (Java / Spring Boot)',
    seoDescription:
      'Backend Java/Spring Boot: ecosistema JNOB (Fit, Cook, Account), APIs, microservicios y homelab en producción.',
    heroTitleBefore: 'Backend ',
    heroTitleHighlight: 'Java / Spring Boot',
    heroTitleAfter: ' con productos full-stack de principio a fin.',
    viewProjects: 'Ver proyectos',
    contact: 'Contactar',
    stackEyebrow: 'Stack',
    stackTitle: 'Tecnologías con las que trabajo',
    stackDescription:
      'Especializado en backend Java/Spring y microservicios, capaz de llevar un producto de extremo a extremo — incluido el laboratorio donde corre.',
    featuredEyebrow: 'Trabajo seleccionado',
    featuredTitle: 'Proyectos destacados',
    featuredDescription:
      'Ecosistema JNOB, cliente real y laboratorio propio. Entra a cada uno para ver el detalle técnico y las decisiones de arquitectura.',
    viewAllProjects: 'Ver todos los proyectos',
    ctaTitle: '¿Tienes un proyecto en mente?',
    ctaDescription:
      'Ya sea un backend desde cero, una API o un producto full-stack completo, podemos hablarlo.',
    ctaButton: 'Hablemos',
  },
  projects: {
    seoTitle: 'Proyectos — Jordy Camacho',
    seoDescription:
      'Catálogo: ecosistema JNOB (Fit, Cook, Account), cliente freelance, homelab Proxmox y este portafolio.',
    eyebrow: 'Portafolio',
    title: 'Proyectos',
    description:
      'Una selección de lo que he construido. Filtra por tecnología para encontrar lo que te interesa.',
  },
  about: {
    seoTitle: 'Sobre mí — Jordy Camacho',
    seoDescription:
      'Backend Java/Spring Boot. Ecosistema JNOB, homelab Proxmox, stack técnico y trayectoria.',
    eyebrow: 'Sobre mí',
    bodyExtra:
      'Me gusta el trabajo bien hecho a nivel de ingeniería: arquitectura clara, fronteras de dominio, seguridad real y sistemas que siguen en marcha. Combino experiencia empresarial con el ecosistema JNOB (Fit, Cook y el microservicio Account) y un homelab Proxmox que opero 24/7.',
    stackEyebrow: 'Stack',
    stackTitle: 'Habilidades técnicas',
    experienceEyebrow: 'Trayectoria',
    experienceTitle: 'Experiencia profesional',
    educationEyebrow: 'Formación',
    educationTitle: 'Educación',
  },
  services: {
    seoTitle: 'Servicios — Jordy Camacho',
    seoDescription:
      'Desarrollo de APIs y backends a medida, arquitectura escalable, apps full-stack y despliegue.',
    eyebrow: 'Servicios',
    title: 'Cómo puedo ayudarte',
    description:
      'Trabajo con startups, empresas y emprendedores que necesitan software backend sólido y productos full-stack.',
    processEyebrow: 'Proceso',
    processTitle: 'Cómo trabajo',
    ctaTitle: '¿Empezamos?',
    ctaDescription: 'Cuéntame qué necesitas y te respondo con una propuesta.',
    ctaButton: 'Solicitar presupuesto',
  },
  contact: {
    seoTitle: 'Contacto — Jordy Camacho',
    seoDescription: '¿Tienes un proyecto o una oportunidad? Escríbeme y te respondo lo antes posible.',
    eyebrow: 'Contacto',
    title: 'Hablemos',
    description:
      'Cuéntame sobre tu proyecto o la oportunidad. Suelo responder en menos de 48 horas.',
    emailTitle: 'Email directo',
    successTitle: '¡Mensaje enviado!',
    successFallback: 'Gracias por escribir. Te responderé pronto.',
    name: 'Nombre *',
    namePlaceholder: 'Tu nombre',
    email: 'Email *',
    emailPlaceholder: 'tu@email.com',
    company: 'Empresa (opcional)',
    companyPlaceholder: 'Tu empresa',
    message: 'Mensaje *',
    messagePlaceholder: 'Cuéntame en qué puedo ayudarte…',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    errorFallback: 'No se pudo enviar el mensaje.',
  },
  notFound: {
    seoTitle: 'Página no encontrada — Jordy Camacho',
    title: 'Página no encontrada',
    description: 'La página que buscas no existe o se ha movido.',
    backHome: 'Volver al inicio',
  },
  profile: {
    role: 'Desarrollador Backend · Java / Spring Boot',
    headline:
      'Backend Java/Spring Boot: APIs, microservicios, productos propios y sistemas en producción.',
    intro:
      'Desarrollador Backend especializado en Java y Spring Boot: APIs REST, seguridad, PostgreSQL y despliegue con Docker. Combino trabajo en empresa y freelance con un ecosistema propio — JNOB FIT, JNOB Cook y el microservicio JnobAccount que los comunica — y un homelab Proxmox en operación continua.',
    location: 'Madrid, España',
    availability: 'Disponible para proyectos freelance y oportunidades full-time',
    languages: ['Español (nativo)', 'Inglés (B1)'],
  },
  skills: [
    { key: 'backend', title: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'Maven'] },
    { key: 'architecture', title: 'Arquitectura', items: ['Hexagonal / capas', 'Microservicios', 'Bounded contexts', 'MVC'] },
    { key: 'data', title: 'Datos', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'JPA / Hibernate'] },
    { key: 'security', title: 'Seguridad', items: ['JWT', 'Spring Security', 'Roles / permisos', 'Token blacklist'] },
    { key: 'mobile', title: 'Mobile', items: ['Kotlin', 'Android', 'Jetpack Compose', 'MVVM', 'Room'] },
    { key: 'frontend', title: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
    { key: 'devops', title: 'DevOps & herramientas', items: ['Docker', 'Proxmox', 'Cloudflare Tunnel', 'Git', 'GitHub Actions'] },
    { key: 'quality', title: 'Calidad', items: ['JUnit', 'Mockito', 'Testcontainers', 'OpenAPI'] },
  ],
  servicesList: [
    {
      key: 'apis',
      title: 'APIs y backend a medida',
      description:
        'Diseño e implementación de APIs REST con Spring Boot: seguridad, validación, persistencia y documentación OpenAPI.',
    },
    {
      key: 'architecture',
      title: 'Arquitectura escalable',
      description:
        'Sistemas pensados para crecer: capas claras, microservicios con fronteras de dominio, caché (Redis) y código mantenible.',
    },
    {
      key: 'fullstack',
      title: 'Apps full-stack',
      description:
        'Producto de extremo a extremo: backend Java, web React y apps Android (JNOB FIT y JNOB Cook en Compose, con Account compartido).',
    },
    {
      key: 'deploy',
      title: 'Despliegue y soporte',
      description:
        'Docker, VPS, homelab Proxmox, túneles Cloudflare, observabilidad y evolución continua en producción.',
    },
  ],
  steps: [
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
  ],
  timeline: [
    {
      id: 'colegio',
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
      id: 'homelab',
      period: 'Julio 2026 — Actualidad',
      title: 'Infraestructura y DevOps',
      company: 'Homelab propio — Proxmox VE',
      location: 'Madrid, España',
      description:
        'Nodo 24/7 self-hosted: hipervisor Proxmox, un LXC por servicio, Cloudflare Tunnel (sin puertos abiertos) y operación continua de nube, fotos, música, contraseñas, DNS y monitorización.',
      bullets: [
        'Proxmox VE 9 en hardware dedicado, 8 contenedores LXC en marcha',
        'Exposición segura con Cloudflare Tunnel y Access en paneles de admin',
        'Observabilidad con Grafana, Prometheus, Portainer y Cockpit',
        'Self-hosting: Nextcloud, Immich, Navidrome, Vaultwarden, Vikunja y Pi-hole',
      ],
    },
    {
      id: 'mas',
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
      id: 'muthabara',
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
      id: 'ditay',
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
  ],
  education: [
    {
      id: 'ocp',
      period: '2025 — 2026',
      title: 'Certificación Java OCP',
      school: 'Tokyo School',
      location: 'Madrid, España',
    },
    {
      id: 'dam',
      period: '2022 — 2024',
      title: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma',
      school: 'Teide IV',
      location: 'Madrid, España',
    },
  ],
}
