-- ════════════════════════════════════════════════════════════════════════════
-- JNOB FIT — proyecto estrella
-- ════════════════════════════════════════════════════════════════════════════
INSERT INTO projects (slug, title, tagline, summary, description, role, status, featured, sort_order, published, project_year, repo_url, demo_url, cover_image, case_problem, case_solution, case_architecture)
VALUES (
    'jnob-fit',
    'JNOB FIT',
    'Plataforma full-stack de seguimiento fitness con app Android y backend Spring Boot.',
    'Motor de entrenamiento personalizable: el usuario define ejercicios, parámetros y series. Incluye modo offline, sincronización en segundo plano, métricas y observabilidad completa.',
    'Diseño de producto, arquitectura backend (hexagonal), app Android nativa y panel de administración web. Backend Spring Boot 3.5 con Java 21, PostgreSQL, Redis y despliegue en VPS con Docker.',
    'Desarrollador full-stack (autor único)',
    'BETA',
    TRUE,
    1,
    TRUE,
    2026,
    NULL,
    'https://jnobfit.online',
    NULL,
    'Las apps de fitness genéricas imponen plantillas y parámetros rígidos (solo peso y reps) y dependen de conexión. Quien entrena con un método propio no tiene una herramienta que se adapte, registre métricas personalizadas y funcione sin red en el gimnasio.',
    'Construí un motor donde el usuario crea rutinas, define parámetros personalizados por ejercicio (peso, tiempo, distancia, unidades) y ejecuta sesiones en vivo. La app Android es offline-first: persiste en Room y sincroniza con un WorkManager cuando hay red. El backend expone una API REST segura (JWT + OAuth2 Google) y un panel web de administración con telemetría, retención y embudos.',
    'Backend en Arquitectura Hexagonal (puertos y adaptadores) modularizado por dominio (auth, workout, metrics, routine, sport, suscripción, admin). Cada módulo separa domain / aplication / infrastructure. Capa de caché en dos niveles (Caffeine + Redis), migraciones con Flyway, rate limiting propio, blacklist de tokens en Redis y observabilidad con Micrometer + Prometheus + Grafana. Todo desplegado con Docker Compose en un VPS (PostgreSQL, Redis, app, Prometheus, Grafana) detrás de un reverse proxy con HTTPS.'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Java 21', 0),
    ('Spring Boot 3.5', 1),
    ('Arquitectura Hexagonal', 2),
    ('PostgreSQL', 3),
    ('Redis', 4),
    ('Flyway', 5),
    ('Spring Security / JWT', 6),
    ('OAuth2', 7),
    ('Kotlin / Android', 8),
    ('Room', 9),
    ('Docker', 10),
    ('Prometheus / Grafana', 11)
) AS t(tech, pos)
WHERE projects.slug = 'jnob-fit';

INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Módulos de dominio', '8+', 0),
    ('Servicios en producción', '6 contenedores Docker', 1),
    ('Plataformas', 'Android + Web + API', 2),
    ('Capas de caché', 'Caffeine + Redis', 3)
) AS m(label, value, pos)
WHERE projects.slug = 'jnob-fit';

INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Arquitectura hexagonal real: el dominio no conoce JPA, Redis ni HTTP; todo entra por puertos y adaptadores.', 0),
    ('Offline-first en Android con Room + WorkManager: el usuario entrena sin conexión y la sesión se sincroniza sola.', 1),
    ('Seguridad con JWT firmado con RSA, login social con Google y blacklist de tokens en Redis para logout real.', 2),
    ('Observabilidad de extremo a extremo: métricas Micrometer expuestas a Prometheus y visualizadas en Grafana.', 3),
    ('Panel de administración con telemetría, retención de usuarios y embudos de conversión propios.', 4)
) AS h(highlight, pos)
WHERE projects.slug = 'jnob-fit';

-- ════════════════════════════════════════════════════════════════════════════
-- JNOB FIT ADMIN — panel de analítica
-- ════════════════════════════════════════════════════════════════════════════
INSERT INTO projects (slug, title, tagline, summary, description, role, status, featured, sort_order, published, project_year, repo_url, demo_url, cover_image, case_problem, case_solution, case_architecture)
VALUES (
    'jnobfit-admin',
    'JNOB FIT — Panel de Administración',
    'Dashboard web de telemetría, retención y embudos para el producto JNOB FIT.',
    'SPA en React 19 + TypeScript que consume la API de administración: métricas de uso, retención por cohortes, embudos de conversión, auditoría y estado del sistema.',
    'Diseño e implementación del panel: arquitectura de la SPA, integración con la API segura por JWT, gráficos y tablas de datos, y vistas de salud del sistema.',
    'Desarrollador frontend',
    'LIVE',
    TRUE,
    2,
    TRUE,
    2026,
    NULL,
    'https://admin.jnobfit.online',
    NULL,
    'Necesitaba entender cómo se usa JNOB FIT sin depender solo de herramientas de terceros: qué funciones se usan, cuánta gente vuelve y dónde se cae el embudo de conversión.',
    'Desarrollé un panel propio que lee la telemetría del backend y la presenta en dashboards: tarjetas de KPIs, gráficos de eventos, líneas de retención por cohortes, embudos, auditoría y una página de salud del sistema que consulta Actuator.',
    'React 19 + Vite + TypeScript + Tailwind 4. Datos con TanStack Query, gráficos con Recharts, routing con React Router 7 y autenticación por JWT con rutas protegidas. Componentes UI propios sobre Radix.'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('React 19', 0),
    ('TypeScript', 1),
    ('Vite', 2),
    ('Tailwind CSS 4', 3),
    ('TanStack Query', 4),
    ('Recharts', 5),
    ('React Router 7', 6)
) AS t(tech, pos)
WHERE projects.slug = 'jnobfit-admin';

INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Dashboards', 'Telemetría, retención, embudos', 0),
    ('Stack', 'React 19 + TS', 1)
) AS m(label, value, pos)
WHERE projects.slug = 'jnobfit-admin';

-- ════════════════════════════════════════════════════════════════════════════
-- PORTAFOLIO — este mismo sitio
-- ════════════════════════════════════════════════════════════════════════════
INSERT INTO projects (slug, title, tagline, summary, description, role, status, featured, sort_order, published, project_year, repo_url, demo_url, cover_image, case_problem, case_solution, case_architecture)
VALUES (
    'portfolio',
    'Este portafolio',
    'Portafolio full-stack con backend Spring Boot y frontend React, gestionado por datos.',
    'El propio portafolio es una demo viva: backend hexagonal en Spring Boot que sirve los proyectos y recibe los mensajes de contacto, y frontend en React + TypeScript.',
    'Diseño, backend, frontend y despliegue.',
    'Desarrollador full-stack',
    'LIVE',
    FALSE,
    3,
    TRUE,
    2026,
    NULL,
    'https://jordycamacho.dev',
    NULL,
    'Quería un portafolio que demostrara mi fuerte (backend Java) y que pudiera ampliar sin reescribirlo cada vez que añado un proyecto.',
    'El contenido vive en base de datos: añadir un proyecto es insertar datos, no reescribir HTML. El backend reutiliza el mismo patrón hexagonal de JNOB FIT y el formulario de contacto envía correos vía Resend con rate limiting anti-spam.',
    'Backend Spring Boot 3.5 / Java 21 (hexagonal) + PostgreSQL + Flyway. Frontend React 19 + Vite + TypeScript + Tailwind. Desplegado con Docker tras un reverse proxy Caddy con HTTPS automático.'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Java 21', 0),
    ('Spring Boot 3.5', 1),
    ('PostgreSQL', 2),
    ('React 19', 3),
    ('TypeScript', 4),
    ('Tailwind CSS', 5),
    ('Docker', 6),
    ('Caddy', 7)
) AS t(tech, pos)
WHERE projects.slug = 'portfolio';
