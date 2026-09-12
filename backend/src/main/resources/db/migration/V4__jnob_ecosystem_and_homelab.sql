-- Ecosistema JNOB (Cook + Account), actualización de Fit y homelab Proxmox.

-- ── Reordenar existentes ─────────────────────────────────────────────────────
UPDATE projects SET sort_order = 1, featured = TRUE WHERE slug = 'jnob-fit';
UPDATE projects SET sort_order = 4, featured = TRUE WHERE slug = 'muthabara';
UPDATE projects SET sort_order = 6, featured = FALSE WHERE slug = 'jnobfit-admin';
UPDATE projects SET sort_order = 7, featured = FALSE WHERE slug = 'portfolio';

-- ════════════════════════════════════════════════════════════════════════════
-- JNOB FIT — actualizar caso de estudio con el motor, catálogos y ecosistema
-- ════════════════════════════════════════════════════════════════════════════
UPDATE projects SET
    tagline = 'Motor de entrenamiento adaptable: Android offline-first, API hexagonal y catálogos YAML.',
    summary = 'Plataforma fitness donde el usuario define ejercicios, parámetros y series. Incluye mapa muscular, ejecución por superficies (gym, running, timers), catálogo de rutinas por plan, modo offline y observabilidad. Forma parte del ecosistema JNOB junto a Cook y Account.',
    description = 'Producto propio de extremo a extremo: backend hexagonal Spring Boot 3.5 / Java 21, app Android nativa (Kotlin, MVVM, Room) y panel admin. PostgreSQL, Redis, Flyway y Docker en VPS. El motor de parámetros ya no es solo gym: surfaces de duración, distancia, choices y SEGMENTS para running. Catálogo oficial YAML con músculo + intensidad y silueta SVG. Dual door: Fit conserva su auth mientras Cook entra por JnobAccount.',
    case_problem = 'Las apps de fitness imponen plantillas rígidas (solo peso y reps), fallan sin red y no sirven como base de un ecosistema. Hacía falta un motor deporte-agnóstico, medible y listo para compartir identidad con otros productos sin mezclar rutinas y recetas.',
    case_solution = 'Construí un motor de entrenamiento: parámetros con contrato (unidades, bounds, CHOICE, duración ↑/↓), UI de ejecución por firma del set, catálogo YAML de ejercicios con muscleFocus y rutinas instalables por tier. La app es offline-first (Room + WorkManager). Entitlements por producto (FIT/COOK/BODY) vía X-Jnob-Product. Fit sigue con su puerta de auth; la cuenta compartida vive en JnobAccount, que Cook ya consume.',
    case_architecture = 'Monolito modular hexagonal (core: auth/body/suscripción; producto FIT: rutinas, workouts, ejercicios, métricas; plataforma: admin, telemetría). Fronteras vigiladas con ArchUnit. Caché Caffeine + Redis (Lettuce, blacklist JWT hasheada). Catálogos YAML (ejercicios, músculos, rutinas, packs). Mismo PostgreSQL que Account/Cook, schemas separados. Despliegue Docker Compose + Prometheus/Grafana. Tests de unidad, MockMvc e integración.'
WHERE slug = 'jnob-fit';

DELETE FROM project_tech WHERE project_id = (SELECT id FROM projects WHERE slug = 'jnob-fit');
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
    ('Prometheus / Grafana', 11),
    ('Testcontainers', 12),
    ('ArchUnit', 13)
) AS t(tech, pos)
WHERE projects.slug = 'jnob-fit';

DELETE FROM project_metric WHERE project_id = (SELECT id FROM projects WHERE slug = 'jnob-fit');
INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Productos del ecosistema', 'Fit + Cook + Account', 0),
    ('Plataformas', 'Android + Web + API', 1),
    ('Catálogos YAML', 'Ejercicios, músculos, rutinas', 2),
    ('Capas de caché', 'Caffeine + Redis', 3)
) AS m(label, value, pos)
WHERE projects.slug = 'jnob-fit';

DELETE FROM project_case_highlight WHERE project_id = (SELECT id FROM projects WHERE slug = 'jnob-fit');
INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Motor de parámetros con contrato (unidades, CHOICE, duración, distancia) y UI de ejecución por superficie, incluido running SEGMENTS.', 0),
    ('Catálogo oficial YAML: mapa muscular con intensidad, silueta SVG y notas de máquina en la rutina, no en el ejercicio.', 1),
    ('Offline-first Android (Room + WorkManager) con i18n ES/EN y límites de suscripción en backend y cliente.', 2),
    ('Entitlements por producto FIT/COOK/BODY y dual door: Fit no cede su auth hasta que Cook compruebe JnobAccount.', 3),
    ('Fronteras de módulo con ArchUnit, rate limiting Redis y tests de unidad, MockMvc e integración.', 4)
) AS h(highlight, pos)
WHERE projects.slug = 'jnob-fit';

-- ════════════════════════════════════════════════════════════════════════════
-- JNOB COOK — motor de cocina (nuevo producto)
-- ════════════════════════════════════════════════════════════════════════════
INSERT INTO projects (
    slug, title, tagline, summary, description, role, status, featured, sort_order, published,
    project_year, repo_url, demo_url, cover_image,
    case_problem, case_solution, case_architecture
)
VALUES (
    'jnob-cook',
    'JNOB Cook',
    'Motor de cocina: recetas ejecutables, timers en paralelo y despensa propia.',
    'Hermano de JNOB FIT. El alimento es el vocabulario; la receta se ejecuta (pasos, timers simultáneos, porciones). El marketplace instala recetas y los alimentos se quedan en tu biblioteca. Identidad y diario viven en JnobAccount.',
    'Producto en desarrollo: API Spring Boot 4.1 / Java 21 (schema cook) y cliente web Vite. Alimentos con facetas, recetas como grafo, sesión guiada con readySteps, packs YAML e ingesta enviada a Account como snapshot. No llama a Fit.',
    'Desarrollador full-stack (autor único)',
    'WIP',
    TRUE,
    2,
    TRUE,
    2026,
    NULL,
    NULL,
    NULL,
    'Las apps de recetas son catálogos estáticos: no ejecutan el plato, no escalan porciones con timers en paralelo y mezclan login con el dominio. Meter cocina dentro de Fit rompería las fronteras del motor de entrenamiento.',
    'Separé el motor: alimentos reusables, receta como grafo de pasos, sesión con timers que pueden correr a la vez y packs que copian alimentos a la despensa. Login, cuerpo y diario van a JnobAccount (JWT, X-Jnob-Product: COOK). Cook solo cocina. El cliente web ya recorre el flujo: entrar, recetario, cocinar, anotar macros.',
    'API en puerto 8083, schema PostgreSQL cook en la misma instancia JNOB. Resource server JWT (clave pública de Account, emisor AppFit). user_id del claim, sin FK a account.users ni JOIN SQL a Fit. Caffeine para entitlements; Redis solo rate-limit (prefijo jnobcook:). Cliente Vite con proxy /account y /cook. Tests de unidad e integración con Testcontainers. Siguiente: Google en el cliente y Android Compose.'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Java 21', 0),
    ('Spring Boot 4.1', 1),
    ('PostgreSQL', 2),
    ('JWT resource server', 3),
    ('Redis', 4),
    ('Caffeine', 5),
    ('Flyway', 6),
    ('React / Vite', 7),
    ('TypeScript', 8),
    ('Docker', 9),
    ('Testcontainers', 10)
) AS t(tech, pos)
WHERE projects.slug = 'jnob-cook';

INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Dominio', 'Schema cook aislado', 0),
    ('Identidad', 'Solo JnobAccount', 1),
    ('Ejecución', 'Grafo + timers paralelos', 2),
    ('Cliente', 'Web Vite (Android después)', 3)
) AS m(label, value, pos)
WHERE projects.slug = 'jnob-cook';

INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Cero HTTP a Fit: el cliente habla con Account (login, diario) y con Cook (alimentos, recetas, sesión, packs).', 0),
    ('Receta como grafo: readySteps permite timers en paralelo; las porciones escalan y las especias no.', 1),
    ('Packs YAML: instalar copia alimentos a la biblioteca; el catálogo oficial no se duplica. Reinstalar es idempotente.', 2),
    ('Snapshot de macros hacia Account con source_id texto (UUID de Cook), sin FK entre schemas.', 3),
    ('Mismo corte de infra que Fit: Docker, Redis de rate-limit, Caffeine de app y Postgres compartido.', 4)
) AS h(highlight, pos)
WHERE projects.slug = 'jnob-cook';

-- ════════════════════════════════════════════════════════════════════════════
-- JNOB ACCOUNT — microservicio de cuenta (Fit ↔ Cook)
-- ════════════════════════════════════════════════════════════════════════════
INSERT INTO projects (
    slug, title, tagline, summary, description, role, status, featured, sort_order, published,
    project_year, repo_url, demo_url, cover_image,
    case_problem, case_solution, case_architecture
)
VALUES (
    'jnob-account',
    'JNOB Account',
    'Microservicio de identidad que conecta Fit y Cook sin mezclar dominios.',
    'Cuenta compartida del ecosistema JNOB: login, JWT, Google, perfil, medidas, diario de ingesta y suscripción por producto. No guarda rutinas ni recetas. Cook ya lo consume; Fit cambia de puerta cuando el corte esté comprobado.',
    'API Spring Boot 4.1 / Java 21, schema account en el mismo PostgreSQL. Módulos auth, body, nutrition y billing. Entitlements opacos (limits_json) por FIT, COOK y BODY. Dual door: Fit sigue con public.users hasta un corte explícito.',
    'Desarrollador backend (autor único)',
    'WIP',
    TRUE,
    3,
    TRUE,
    2026,
    NULL,
    NULL,
    NULL,
    'Fit y Cook necesitan la misma persona (login, peso, macros, plan) sin compartir tablas de gym ni de cocina. Un monolito con todo acoplaría motores que deben evolucionar aparte.',
    'Extraje la cuenta a un proceso propio. Account emite JWT (emisor AppFit), gestiona cuerpo e hidratación, guarda el diario como snapshot y entrega límites por producto. No interpreta max_routines ni max_recipes: eso lo hace cada motor. El diario apunta a Cook con un UUID de texto, sin foreign key.',
    'Schema account (Flyway) en la instancia Postgres de JNOB. Puerto local 8081. Redis para blacklist JWT en prod; memoria en dev. SMTP Resend si hay mail. Cook valida el mismo PEM. Sin JOIN SQL account↔cook ni account↔fit. Corte futuro: migrar usuarios de Fit y apagar su /api/auth; hasta entonces no se borra nada.'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Java 21', 0),
    ('Spring Boot 4.1', 1),
    ('PostgreSQL', 2),
    ('Flyway', 3),
    ('Spring Security / JWT', 4),
    ('OAuth2 Google', 5),
    ('Redis', 6),
    ('Docker', 7)
) AS t(tech, pos)
WHERE projects.slug = 'jnob-account';

INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Rol', 'Puente Fit ↔ Cook', 0),
    ('Productos', 'FIT / COOK / BODY', 1),
    ('Schemas', 'account (sin FKs cruzadas)', 2),
    ('Estado', 'API lista, no en prod', 3)
) AS m(label, value, pos)
WHERE projects.slug = 'jnob-account';

INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Una cuenta, varios productos: suscripción por (user_id, product) y limits_json que cada motor interpreta.', 0),
    ('Diario nutricional por snapshot: si Cook cambia un alimento, el historial del día no se rompe.', 1),
    ('Mismos códigos de error de auth que Fit (AUTH_*, EMAIL_*) para no reescribir clientes.', 2),
    ('Dual door deliberado: no se apaga el auth de Fit hasta que Cook haya demostrado el contrato.', 3),
    ('Cuerpo y metas viven aquí; ni Fit ni Cook duplican peso, hidratación ni kcal objetivo.', 4)
) AS h(highlight, pos)
WHERE projects.slug = 'jnob-account';

-- ════════════════════════════════════════════════════════════════════════════
-- HOMELAB — infraestructura propia (también en experiencia)
-- ════════════════════════════════════════════════════════════════════════════
INSERT INTO projects (
    slug, title, tagline, summary, description, role, status, featured, sort_order, published,
    project_year, repo_url, demo_url, cover_image,
    case_problem, case_solution, case_architecture
)
VALUES (
    'homelab',
    'Homelab Proxmox',
    'Nodo 24/7 self-hosted: LXC, túneles Cloudflare y servicios propios sin puertos abiertos.',
    'Laboratorio de infraestructura en un HP ProDesk: Proxmox VE, contenedores LXC por servicio, Cloudflare Tunnel + Access, monitorización y self-hosting (nube, fotos, música, contraseñas, tareas).',
    'Diseño, inventario, red, DNS, exposición segura y operación continua. Dominio propio con subdominios por servicio. Documentación viva del nodo (inventario, mapa de IPs, bitácora).',
    'Administrador de sistemas / DevOps (propietario)',
    'LIVE',
    TRUE,
    5,
    TRUE,
    2026,
    NULL,
    NULL,
    NULL,
    'Necesitaba un entorno propio para desplegar proyectos, observar sistemas y hospedar datos personales sin abrir puertos en el router ni mezclarlo con el trabajo.',
    'Monté un nodo Proxmox 24/7 con un LXC por servicio, IPs fijas, Cloudflare Tunnel (cero inbound) y Access en los paneles de admin. Pi-hole en LAN, Grafana/Prometheus/Portainer para ops, Nextcloud, Immich, Navidrome, Vaultwarden y Vikunja. El portfolio también corre aquí.',
    'Host Proxmox VE (nodo único). Bridge LAN, LXC: DNS, apps Docker, monitor, fotos, música, nube, vault y tareas. Exposición solo por Tunnel hacia Cloudflare; Proxmox y paneles sensibles no se publican en crudo. Observabilidad Grafana + Prometheus. Documentación en el propio nodo.'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Proxmox VE', 0),
    ('LXC', 1),
    ('Docker', 2),
    ('Cloudflare Tunnel', 3),
    ('Grafana / Prometheus', 4),
    ('Pi-hole', 5),
    ('Nextcloud', 6),
    ('Vaultwarden', 7),
    ('Immich', 8),
    ('Navidrome', 9)
) AS t(tech, pos)
WHERE projects.slug = 'homelab';

INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Hipervisor', 'Proxmox VE 9', 0),
    ('LXC en marcha', '8 contenedores', 1),
    ('Exposición', 'Tunnel, sin puertos abiertos', 2),
    ('Uptime', 'Nodo 24/7', 3)
) AS m(label, value, pos)
WHERE projects.slug = 'homelab';

INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Un LXC por servicio con IP fija: fallo o rebuild aislado, sin monolito de Docker en el host.', 0),
    ('Cero puertos abiertos en el router: Cloudflare Tunnel de salida y Access en Grafana, Portainer y Cockpit.', 1),
    ('Stack ops real: Grafana, Prometheus, Portainer y Cockpit para el nodo, no solo para una app.', 2),
    ('Self-hosting útil: nube, fotos, música, gestor de contraseñas y tareas, más el propio portfolio.', 3),
    ('Inventario y bitácora documentados: el laboratorio se opera como un sistema, no como un experimento suelto.', 4)
) AS h(highlight, pos)
WHERE projects.slug = 'homelab';
