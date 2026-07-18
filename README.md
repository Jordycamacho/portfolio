# Portafolio — Jordy Camacho

Portafolio full-stack y escalable: **backend Spring Boot (arquitectura hexagonal)** que sirve los
proyectos y recibe los mensajes de contacto, y **frontend React + TypeScript**. El contenido vive en
base de datos, así que añadir un proyecto nuevo es insertar datos, no reescribir HTML.

## Stack

| Capa | Tecnología |
|------|-----------|
| Backend | Java 21 · Spring Boot 3.5 · Arquitectura Hexagonal |
| Datos | PostgreSQL · Flyway · Caffeine (cache) |
| Mail | Resend (SMTP) para el formulario de contacto |
| Frontend | React 19 · Vite · TypeScript · Tailwind CSS · TanStack Query |
| Deploy | Docker Compose · Caddy (HTTPS automático) · GitHub Actions |

## Estructura

```
portfolio/
├── backend/        # Spring Boot hexagonal (project, contact, analytics)
├── web/            # React + Vite + TS + Tailwind
├── deploy/         # Caddyfile (reverse proxy + TLS)
├── docker-compose.yml
└── .github/workflows/deploy.yml
```

El backend sigue el patrón **puertos y adaptadores** por módulo:
`domain` (modelo puro) · `aplication` (casos de uso, ports, DTOs) · `infrastructure` (controllers, JPA, mail).

## Desarrollo local

### Backend

```bash
cd backend
cp .env.example .env            # configura DB y Resend
# levanta una Postgres local (o usa docker)
docker run --name portfolio-pg -e POSTGRES_DB=portfolio \
  -e POSTGRES_USER=portfolio -e POSTGRES_PASSWORD=portfolio \
  -p 5432:5432 -d postgres:17-alpine
mvn spring-boot:run
```

- API: `http://localhost:8080`
- Swagger (solo perfil por defecto): `http://localhost:8080/swagger-ui.html`

### Frontend

```bash
cd web
cp .env.example .env            # VITE_API_URL=http://localhost:8080
npm install
npm run dev
```

- Web: `http://localhost:5174`

## Endpoints principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/projects` | Lista de proyectos (`?featured=true` para destacados) |
| GET | `/api/projects/{slug}` | Detalle / caso de estudio |
| POST | `/api/contact` | Enviar mensaje de contacto (rate-limited + honeypot) |
| POST | `/api/analytics/events` | Registrar evento de analítica |

## Añadir un proyecto nuevo

Crea una migración `backend/src/main/resources/db/migration/V{N}__add_xxx.sql` insertando en
`projects` (+ `project_tech`, `project_metric`, `project_case_highlight`). Al desplegar, Flyway la
aplica automáticamente. No hace falta tocar el frontend.

## Despliegue (VPS)

1. En el VPS: clona el repo y crea `backend/.env`.
2. Apunta los DNS `jordycamacho.dev`, `www` y `api` al VPS.
3. `cd portfolio && docker compose up -d --build` (Caddy emite los certificados solo).

CI/CD: cada push a `main` que toque `portfolio/**` ejecuta build + tests y despliega por SSH.
Secrets requeridos en GitHub: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `PORTFOLIO_PATH`.
